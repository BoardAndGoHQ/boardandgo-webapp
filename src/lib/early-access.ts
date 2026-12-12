// Browser-side early-access signup. This module never talks to a database.
// The page POSTs JSON to NEXT_PUBLIC_EARLY_ACCESS_ENDPOINT, when that URL is set.

import {
  contact,
  earlyAccess,
  earlyAccessPlatforms,
  flyFrequencyOptions,
  wouldPayOptions,
  type EarlyAccessPlatform,
  type FlyFrequency,
  type WouldPay,
} from '@/content/site';

export const EARLY_ACCESS_QUESTION_MAX = 2000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TRACKED_PARAMS = ['ref', 'utm_source', 'utm_medium', 'utm_campaign'] as const;

const flyFrequencyValues: readonly string[] = flyFrequencyOptions.map((option) => option.value);
const wouldPayValues: readonly string[] = wouldPayOptions.map((option) => option.value);

export type EarlyAccessPayload = {
  email: string;
  platforms: EarlyAccessPlatform[];
  flyFrequency: FlyFrequency;
  wouldPay: WouldPay;
  question: string;
  consent: boolean;
  ref: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  referrer: string;
  submittedAt: string;
};

export type EarlyAccessFormValues = {
  email: string;
  platforms: readonly string[];
  flyFrequency: string;
  wouldPay: string;
  question: string;
  consent: boolean;
  honeypot: string;
};

export type EarlyAccessField = 'email' | 'platforms' | 'flyFrequency' | 'wouldPay' | 'question' | 'consent';
export type EarlyAccessErrors = Partial<Record<EarlyAccessField, string>>;

export type ValidEarlyAccessAnswers = {
  email: string;
  platforms: EarlyAccessPlatform[];
  flyFrequency: FlyFrequency;
  wouldPay: WouldPay;
  question: string;
  consent: true;
};

export type EarlyAccessAttribution = Pick<EarlyAccessPayload, 'ref' | 'utmSource' | 'utmMedium' | 'utmCampaign' | 'referrer'>;

export type EarlyAccessAssessment =
  | { status: 'success' }
  | { status: 'invalid'; errors: EarlyAccessErrors }
  | { status: 'fallback'; mailto: string }
  | { status: 'send'; endpoint: string; payload: EarlyAccessPayload };

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && EMAIL_PATTERN.test(email);
}

export function isFlyFrequency(value: string): value is FlyFrequency {
  return flyFrequencyValues.includes(value);
}

export function isWouldPay(value: string): value is WouldPay {
  return wouldPayValues.includes(value);
}

export function canonicalPlatforms(selected: readonly string[]): EarlyAccessPlatform[] {
  const picked = new Set(selected);
  return earlyAccessPlatforms.filter((platform) => picked.has(platform));
}

export function validateEarlyAccess(
  values: EarlyAccessFormValues,
): { ok: true; value: ValidEarlyAccessAnswers } | { ok: false; errors: EarlyAccessErrors } {
  const errors: EarlyAccessErrors = {};
  const email = values.email.trim().toLowerCase();

  if (!email) errors.email = earlyAccess.emailRequired;
  else if (!isValidEmail(email)) errors.email = earlyAccess.emailInvalid;

  const platforms = canonicalPlatforms(values.platforms);
  if (platforms.length === 0) errors.platforms = earlyAccess.platformsRequired;

  if (!isFlyFrequency(values.flyFrequency)) errors.flyFrequency = earlyAccess.flyRequired;
  if (!isWouldPay(values.wouldPay)) errors.wouldPay = earlyAccess.payRequired;

  const question = values.question.trim();
  if (question.length > EARLY_ACCESS_QUESTION_MAX) errors.question = earlyAccess.questionTooLong;

  if (values.consent !== true) errors.consent = earlyAccess.consentRequired;

  if (isFlyFrequency(values.flyFrequency) && isWouldPay(values.wouldPay) && Object.keys(errors).length === 0) {
    return {
      ok: true,
      value: {
        email,
        platforms,
        flyFrequency: values.flyFrequency,
        wouldPay: values.wouldPay,
        question,
        consent: true,
      },
    };
  }

  return { ok: false, errors };
}

function searchParamsFrom(search: string): URLSearchParams {
  const query = search.startsWith('?') ? search.slice(1) : search;
  return new URLSearchParams(query);
}

export function readAttribution(search: string, referrer: string): EarlyAccessAttribution {
  const params = searchParamsFrom(search);
  return {
    ref: params.get('ref') ?? '',
    utmSource: params.get('utm_source') ?? '',
    utmMedium: params.get('utm_medium') ?? '',
    utmCampaign: params.get('utm_campaign') ?? '',
    referrer: referrer.trim(),
  };
}

/** Keep campaign params when a visitor moves from the homepage to the form. */
export function earlyAccessHref(search: string): string {
  const incoming = searchParamsFrom(search);
  const kept = new URLSearchParams();
  for (const key of TRACKED_PARAMS) {
    const value = incoming.get(key);
    if (value) kept.set(key, value);
  }
  const query = kept.toString();
  return query ? `${earlyAccess.path}?${query}` : earlyAccess.path;
}

export function buildEarlyAccessPayload(
  answers: ValidEarlyAccessAnswers,
  attribution: EarlyAccessAttribution,
  submittedAt: string,
): EarlyAccessPayload {
  return {
    email: answers.email,
    platforms: answers.platforms,
    flyFrequency: answers.flyFrequency,
    wouldPay: answers.wouldPay,
    question: answers.question,
    consent: answers.consent,
    ref: attribution.ref,
    utmSource: attribution.utmSource,
    utmMedium: attribution.utmMedium,
    utmCampaign: attribution.utmCampaign,
    referrer: attribution.referrer,
    submittedAt,
  };
}

export function buildEarlyAccessMailto(payload: EarlyAccessPayload): string {
  const platforms = payload.platforms.join(', ');
  const question = payload.question.length > 500 ? `${payload.question.slice(0, 500)}…` : payload.question;
  const body = [
    'Please add me to the BoardAndGo early-access list.',
    '',
    `Email: ${payload.email}`,
    `AI platforms: ${platforms}`,
    `How often I fly: ${payload.flyFrequency}`,
    `Would I pay $1/month: ${payload.wouldPay}`,
    `Question: ${question || '(none)'}`,
    'Consent to be contacted: yes',
    `Ref: ${payload.ref}`,
    `UTM source: ${payload.utmSource}`,
    `UTM medium: ${payload.utmMedium}`,
    `UTM campaign: ${payload.utmCampaign}`,
    `Referrer: ${payload.referrer}`,
    `Submitted at: ${payload.submittedAt}`,
  ].join('\n');

  return `mailto:${contact.general}?subject=${encodeURIComponent('BoardAndGo early access')}&body=${encodeURIComponent(body)}`;
}

export function assessEarlyAccess(input: {
  values: EarlyAccessFormValues;
  search: string;
  referrer: string;
  endpoint: string | undefined | null;
  now?: Date;
}): EarlyAccessAssessment {
  // A filled honeypot is a bot. Show the same success state and do not send.
  if (input.values.honeypot.trim() !== '') return { status: 'success' };

  const validated = validateEarlyAccess(input.values);
  if (!validated.ok) return { status: 'invalid', errors: validated.errors };

  const payload = buildEarlyAccessPayload(
    validated.value,
    readAttribution(input.search, input.referrer),
    (input.now ?? new Date()).toISOString(),
  );
  const endpoint = input.endpoint?.trim() ?? '';
  if (!endpoint) return { status: 'fallback', mailto: buildEarlyAccessMailto(payload) };
  return { status: 'send', endpoint, payload };
}

export async function postEarlyAccess(
  endpoint: string,
  payload: EarlyAccessPayload,
  fetchImpl: typeof fetch = fetch,
): Promise<{ status: 'success' } | { status: 'error' }> {
  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    // Any 2xx counts. The body is intentionally ignored (including empty 204s).
    if (response.ok) return { status: 'success' };
    return { status: 'error' };
  } catch {
    return { status: 'error' };
  }
}
