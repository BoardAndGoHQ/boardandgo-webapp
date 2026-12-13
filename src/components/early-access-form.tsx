'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type RefObject } from 'react';
import { earlyAccess, earlyAccessPlatforms, flyFrequencyOptions, wouldPayOptions } from '@/content/site';
import {
  EARLY_ACCESS_QUESTION_MAX,
  assessEarlyAccess,
  postEarlyAccess,
  type EarlyAccessErrors,
  type EarlyAccessField,
  type EarlyAccessFormValues,
} from '@/lib/early-access';

type EarlyAccessFormProps = {
  /** Pass a string in tests. Omit to read NEXT_PUBLIC_EARLY_ACCESS_ENDPOINT. */
  endpoint?: string;
  /** Pass in tests. Omit to read window.location.search when the visitor submits. */
  search?: string;
  /** Pass in tests. Omit to read document.referrer when the visitor submits. */
  referrer?: string;
  now?: () => Date;
  fetchImpl?: typeof fetch;
};

type FormStatus =
  | { kind: 'editing' }
  | { kind: 'submitting' }
  | { kind: 'success' }
  | { kind: 'fallback'; mailto: string }
  | { kind: 'error' };

const controlClass =
  'h-4 w-4 shrink-0 accent-[#B4501A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary';

function describedBy(ids: (string | undefined)[]): string | undefined {
  const value = ids.filter(Boolean).join(' ');
  return value || undefined;
}

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-accent-copper">
      {message}
    </p>
  );
}

function firstInvalidField(errors: EarlyAccessErrors): EarlyAccessField | null {
  const order: EarlyAccessField[] = ['email', 'platforms', 'flyFrequency', 'wouldPay', 'question', 'consent'];
  return order.find((field) => errors[field]) ?? null;
}

export function EarlyAccessForm({ endpoint: endpointProp, search: searchProp, referrer: referrerProp, now, fetchImpl }: EarlyAccessFormProps) {
  const baseId = useId();
  const emailId = `${baseId}-email`;
  const emailErrorId = `${baseId}-email-error`;
  const platformsHintId = `${baseId}-platforms-hint`;
  const platformsErrorId = `${baseId}-platforms-error`;
  const flyErrorId = `${baseId}-fly-error`;
  const payErrorId = `${baseId}-pay-error`;
  const questionId = `${baseId}-question`;
  const questionHintId = `${baseId}-question-hint`;
  const questionErrorId = `${baseId}-question-error`;
  const consentId = `${baseId}-consent`;
  const consentErrorId = `${baseId}-consent-error`;
  const honeypotId = `${baseId}-website`;

  const emailRef = useRef<HTMLInputElement>(null);
  const platformRef = useRef<HTMLInputElement>(null);
  const flyRef = useRef<HTMLInputElement>(null);
  const payRef = useRef<HTMLInputElement>(null);
  const questionRef = useRef<HTMLTextAreaElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const pendingFocus = useRef<EarlyAccessField | null>(null);
  const lock = useRef(false);

  const [email, setEmail] = useState('');
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [flyFrequency, setFlyFrequency] = useState('');
  const [wouldPay, setWouldPay] = useState('');
  const [question, setQuestion] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<EarlyAccessErrors>({});
  const [status, setStatus] = useState<FormStatus>({ kind: 'editing' });

  // Focus after the error text is in the document, so assistive tech reads it.
  useEffect(() => {
    const field = pendingFocus.current;
    if (!field) return;
    pendingFocus.current = null;
    fieldElement(field, { emailRef, platformRef, flyRef, payRef, questionRef, consentRef })?.focus();
  }, [errors]);

  function clearError(field: EarlyAccessField) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;

    const values: EarlyAccessFormValues = {
      email,
      platforms,
      flyFrequency,
      wouldPay,
      question,
      consent,
      honeypot,
    };
    const configured = endpointProp !== undefined ? endpointProp : (process.env.NEXT_PUBLIC_EARLY_ACCESS_ENDPOINT ?? earlyAccess.endpoint);
    const assessment = assessEarlyAccess({
      values,
      search: searchProp ?? window.location.search,
      referrer: referrerProp ?? document.referrer,
      endpoint: configured,
      now: now?.(),
    });

    if (assessment.status === 'invalid') {
      setErrors(assessment.errors);
      setStatus({ kind: 'editing' });
      pendingFocus.current = firstInvalidField(assessment.errors);
      return;
    }

    if (assessment.status === 'success') {
      setErrors({});
      setStatus({ kind: 'success' });
      return;
    }

    if (assessment.status === 'fallback') {
      setErrors({});
      setStatus({ kind: 'fallback', mailto: assessment.mailto });
      return;
    }

    lock.current = true;
    setErrors({});
    setStatus({ kind: 'submitting' });
    try {
      const result = await postEarlyAccess(assessment.endpoint, assessment.payload, fetchImpl);
      setStatus(result.status === 'success' ? { kind: 'success' } : { kind: 'error' });
    } finally {
      lock.current = false;
    }
  }

  if (status.kind === 'success') {
    return (
      <div className="rounded-3xl bg-white border border-border-subtle p-8 sm:p-10" role="status">
        <h2 className="text-3xl font-semibold text-text-primary">{earlyAccess.successTitle}</h2>
        <p className="mt-3 text-text-secondary">{earlyAccess.successBody}</p>
      </div>
    );
  }

  if (status.kind === 'fallback') {
    return (
      <div className="rounded-3xl bg-white border border-border-subtle p-8 sm:p-10" role="status">
        <h2 className="text-3xl font-semibold text-text-primary">{earlyAccess.fallbackTitle}</h2>
        <p className="mt-3 text-text-secondary">{earlyAccess.fallbackBody}</p>
        <a
          href={status.mailto}
          className="mt-6 inline-flex items-center justify-center bg-text-primary text-white px-6 h-12 rounded-full font-medium hover:bg-black transition-colors"
        >
          Email {earlyAccess.fallbackEmail}
        </a>
        <button
          type="button"
          className="mt-4 block text-sm font-medium text-text-secondary underline underline-offset-4 hover:text-text-primary"
          onClick={() => setStatus({ kind: 'editing' })}
        >
          {earlyAccess.editAnswers}
        </button>
      </div>
    );
  }

  const submitting = status.kind === 'submitting';
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Early access signup" aria-busy={submitting} className="relative rounded-3xl bg-white border border-border-subtle p-6 sm:p-8 space-y-6">
      {hasErrors ? (
        <div role="alert" className="rounded-2xl bg-bg-secondary px-4 py-3 text-sm text-text-primary">
          {earlyAccess.invalidSummary}
        </div>
      ) : null}

      <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={honeypotId}>{earlyAccess.honeypotLabel}</label>
        <input
          id={honeypotId}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor={emailId} className="block text-sm font-semibold text-text-primary">
          {earlyAccess.emailLabel}
        </label>
        <input
          ref={emailRef}
          id={emailId}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          aria-required="true"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy([errors.email ? emailErrorId : undefined])}
          placeholder={earlyAccess.emailPlaceholder}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            clearError('email');
          }}
          className={`mt-2 w-full h-12 px-4 rounded-xl bg-bg-primary text-base text-text-primary outline-none border scroll-mt-24 focus:border-text-primary ${errors.email ? 'border-accent-copper' : 'border-border-subtle'}`}
        />
        <FieldError id={emailErrorId} message={errors.email} />
      </div>

      <fieldset aria-invalid={errors.platforms ? true : undefined} aria-describedby={describedBy([platformsHintId, errors.platforms ? platformsErrorId : undefined])}>
        <legend className="text-sm font-semibold text-text-primary">{earlyAccess.platformsLegend}</legend>
        <p id={platformsHintId} className="mt-1 text-sm text-text-secondary">
          {earlyAccess.platformsHint}
        </p>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {earlyAccessPlatforms.map((platform, index) => {
            const selected = platforms.includes(platform);
            return (
              <label key={platform} className={`flex items-center gap-3 min-h-11 rounded-xl border px-3 cursor-pointer ${selected ? 'border-text-primary' : 'border-border-subtle'}`}>
                <input
                  ref={index === 0 ? platformRef : undefined}
                  type="checkbox"
                  name="platforms"
                  value={platform}
                  checked={selected}
                  onChange={() => {
                    setPlatforms((current) => (current.includes(platform) ? current.filter((item) => item !== platform) : [...current, platform]));
                    clearError('platforms');
                  }}
                  className={`${controlClass} scroll-mt-24`}
                />
                <span className="text-sm text-text-primary">{platform}</span>
              </label>
            );
          })}
        </div>
        <FieldError id={platformsErrorId} message={errors.platforms} />
      </fieldset>

      <fieldset aria-invalid={errors.flyFrequency ? true : undefined} aria-describedby={describedBy([errors.flyFrequency ? flyErrorId : undefined])}>
        <legend className="text-sm font-semibold text-text-primary">{earlyAccess.flyLegend}</legend>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {flyFrequencyOptions.map((option, index) => {
            const selected = flyFrequency === option.value;
            return (
              <label key={option.value} className={`flex items-center gap-3 min-h-11 rounded-xl border px-3 cursor-pointer ${selected ? 'border-text-primary' : 'border-border-subtle'}`}>
                <input
                  ref={index === 0 ? flyRef : undefined}
                  type="radio"
                  name="flyFrequency"
                  value={option.value}
                  checked={selected}
                  required
                  onChange={() => {
                    setFlyFrequency(option.value);
                    clearError('flyFrequency');
                  }}
                  className={`${controlClass} scroll-mt-24`}
                />
                <span className="text-sm text-text-primary">{option.label}</span>
              </label>
            );
          })}
        </div>
        <FieldError id={flyErrorId} message={errors.flyFrequency} />
      </fieldset>

      <fieldset aria-invalid={errors.wouldPay ? true : undefined} aria-describedby={describedBy([errors.wouldPay ? payErrorId : undefined])}>
        <legend className="text-sm font-semibold text-text-primary">{earlyAccess.payLegend}</legend>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
          {wouldPayOptions.map((option, index) => {
            const selected = wouldPay === option.value;
            return (
              <label key={option.value} className={`flex items-center gap-3 min-h-11 rounded-xl border px-3 cursor-pointer ${selected ? 'border-text-primary' : 'border-border-subtle'}`}>
                <input
                  ref={index === 0 ? payRef : undefined}
                  type="radio"
                  name="wouldPay"
                  value={option.value}
                  checked={selected}
                  required
                  onChange={() => {
                    setWouldPay(option.value);
                    clearError('wouldPay');
                  }}
                  className={`${controlClass} scroll-mt-24`}
                />
                <span className="text-sm text-text-primary">{option.label}</span>
              </label>
            );
          })}
        </div>
        <FieldError id={payErrorId} message={errors.wouldPay} />
      </fieldset>

      <div>
        <label htmlFor={questionId} className="block text-sm font-semibold text-text-primary">
          {earlyAccess.questionLabel}
        </label>
        <p id={questionHintId} className="mt-1 text-sm text-text-secondary">
          {earlyAccess.questionHint}
        </p>
        <textarea
          ref={questionRef}
          id={questionId}
          name="question"
          rows={4}
          maxLength={EARLY_ACCESS_QUESTION_MAX}
          value={question}
          aria-invalid={errors.question ? true : undefined}
          aria-describedby={describedBy([questionHintId, errors.question ? questionErrorId : undefined])}
          onChange={(event) => {
            setQuestion(event.target.value);
            clearError('question');
          }}
          className={`mt-2 w-full px-4 py-3 rounded-xl bg-bg-primary text-base text-text-primary outline-none border scroll-mt-24 focus:border-text-primary ${errors.question ? 'border-accent-copper' : 'border-border-subtle'}`}
        />
        <FieldError id={questionErrorId} message={errors.question} />
      </div>

      <div>
        <label htmlFor={consentId} className="flex items-start gap-3 min-h-11 cursor-pointer">
          <input
            ref={consentRef}
            id={consentId}
            name="consent"
            type="checkbox"
            checked={consent}
            required
            aria-required="true"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describedBy([errors.consent ? consentErrorId : undefined])}
            onChange={(event) => {
              setConsent(event.target.checked);
              clearError('consent');
            }}
            className={`${controlClass} mt-0.5 scroll-mt-24`}
          />
          <span className="text-sm text-text-primary">{earlyAccess.consentLabel}</span>
        </label>
        <FieldError id={consentErrorId} message={errors.consent} />
      </div>

      {status.kind === 'error' ? (
        <p role="alert" className="text-sm text-accent-copper">
          {earlyAccess.errorMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center bg-text-primary text-white px-6 h-12 rounded-full font-medium hover:bg-black transition-colors disabled:opacity-60"
      >
        {submitting ? earlyAccess.sending : earlyAccess.submit}
      </button>
    </form>
  );
}

function fieldElement(
  field: EarlyAccessField,
  refs: {
    emailRef: RefObject<HTMLInputElement | null>;
    platformRef: RefObject<HTMLInputElement | null>;
    flyRef: RefObject<HTMLInputElement | null>;
    payRef: RefObject<HTMLInputElement | null>;
    questionRef: RefObject<HTMLTextAreaElement | null>;
    consentRef: RefObject<HTMLInputElement | null>;
  },
): HTMLElement | null {
  switch (field) {
    case 'email':
      return refs.emailRef.current;
    case 'platforms':
      return refs.platformRef.current;
    case 'flyFrequency':
      return refs.flyRef.current;
    case 'wouldPay':
      return refs.payRef.current;
    case 'question':
      return refs.questionRef.current;
    case 'consent':
      return refs.consentRef.current;
    default:
      return null;
  }
}
