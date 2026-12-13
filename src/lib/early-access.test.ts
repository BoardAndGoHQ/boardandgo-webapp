import { describe, expect, it, vi } from 'vitest';
import { earlyAccess } from '@/content/site';
import {
  assessEarlyAccess,
  buildEarlyAccessMailto,
  buildEarlyAccessPayload,
  earlyAccessHref,
  postEarlyAccess,
  readAttribution,
  validateEarlyAccess,
  type EarlyAccessFormValues,
  type EarlyAccessPayload,
} from '@/lib/early-access';

const submittedAt = '2026-04-02T15:04:00.000Z';

function values(overrides: Partial<EarlyAccessFormValues> = {}): EarlyAccessFormValues {
  return {
    email: 'Ada@Example.com',
    platforms: ['Grok', 'ChatGPT', 'ChatGPT'],
    flyFrequency: 'a few times a year',
    wouldPay: 'maybe',
    question: '  Will this work in a custom GPT?  ',
    consent: true,
    honeypot: '',
    ...overrides,
  };
}

function payload(overrides: Partial<EarlyAccessPayload> = {}): EarlyAccessPayload {
  return {
    email: 'ada@example.com',
    platforms: ['ChatGPT', 'Grok'],
    flyFrequency: 'a few times a year',
    wouldPay: 'maybe',
    question: 'Will this work in a custom GPT?',
    consent: true,
    ref: 'launch-email',
    utmSource: 'newsletter',
    utmMedium: 'email',
    utmCampaign: 'early-access-24h',
    referrer: 'https://www.google.com/',
    submittedAt,
    ...overrides,
  };
}

describe('validateEarlyAccess', () => {
  it('accepts a complete answer and normalizes the email and comment', () => {
    const result = validateEarlyAccess(values());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value).toEqual({
      email: 'ada@example.com',
      platforms: ['ChatGPT', 'Grok'],
      flyFrequency: 'a few times a year',
      wouldPay: 'maybe',
      question: 'Will this work in a custom GPT?',
      consent: true,
    });
  });

  it('requires an email, a real address, one platform, both choices, and consent', () => {
    const result = validateEarlyAccess(
      values({
        email: ' ',
        platforms: [],
        flyFrequency: '',
        wouldPay: '',
        consent: false,
      }),
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.email).toBe(earlyAccess.emailRequired);
    expect(result.errors.platforms).toBe(earlyAccess.platformsRequired);
    expect(result.errors.flyFrequency).toBe(earlyAccess.flyRequired);
    expect(result.errors.wouldPay).toBe(earlyAccess.payRequired);
    expect(result.errors.consent).toBe(earlyAccess.consentRequired);
  });

  it('rejects an email that is not an address', () => {
    for (const email of ['not-an-email', 'ada@', 'ada@boardandgo', 'ada@boardandgo.c']) {
      const result = validateEarlyAccess(values({ email }));
      expect(result.ok).toBe(false);
      if (result.ok) continue;
      expect(result.errors.email).toBe(earlyAccess.emailInvalid);
    }
  });

  it('rejects a comment over 2,000 characters', () => {
    const result = validateEarlyAccess(values({ question: 'a'.repeat(2001) }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.question).toBe(earlyAccess.questionTooLong);
  });

  it('drops platform names that are not in the list', () => {
    const result = validateEarlyAccess(values({ platforms: ['chatgpt', 'Other'] }));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.platforms).toEqual(['Other']);
  });
});

describe('payload building', () => {
  it('includes campaign params from the URL, the referrer, and the submit time', () => {
    const validated = validateEarlyAccess(values());
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;

    const attribution = readAttribution(
      '?ref=launch-email&utm_source=newsletter&utm_medium=email&utm_campaign=early-access-24h&gclid=ignore-me',
      '  https://www.google.com/  ',
    );
    const body = buildEarlyAccessPayload(validated.value, attribution, submittedAt);

    expect(body).toEqual(payload());
    expect(Object.keys(body).sort()).toEqual(
      [
        'consent',
        'email',
        'flyFrequency',
        'platforms',
        'question',
        'ref',
        'referrer',
        'submittedAt',
        'utmCampaign',
        'utmMedium',
        'utmSource',
        'wouldPay',
      ].sort(),
    );
    expect(body).not.toHaveProperty('honeypot');
    expect(body).not.toHaveProperty('gclid');
  });

  it('uses empty strings when the URL has no campaign params', () => {
    expect(readAttribution('', '')).toEqual({
      ref: '',
      utmSource: '',
      utmMedium: '',
      utmCampaign: '',
      referrer: '',
    });
  });

  it('keeps only campaign params on the early-access link', () => {
    expect(earlyAccessHref('?utm_source=newsletter&utm_medium=email&utm_campaign=day1&ref=hn&page=2')).toBe(
      '/early-access?ref=hn&utm_source=newsletter&utm_medium=email&utm_campaign=day1',
    );
    expect(earlyAccessHref('')).toBe('/early-access');
  });

  it('stamps the current time when the caller does not pass one', () => {
    const before = Date.now();
    const result = assessEarlyAccess({
      values: values(),
      search: '',
      referrer: '',
      endpoint: 'https://signup.example/early-access',
    });
    expect(result.status).toBe('send');
    if (result.status !== 'send') return;
    const stamped = Date.parse(result.payload.submittedAt);
    expect(stamped).toBeGreaterThanOrEqual(before);
    expect(stamped).toBeLessThanOrEqual(Date.now());
  });
});

describe('assessEarlyAccess', () => {
  it('shows success and does not prepare a request when the honeypot is filled', () => {
    const result = assessEarlyAccess({
      values: values({ email: 'not-an-email', honeypot: ' https://spam.example ' }),
      search: '?utm_source=spam',
      referrer: 'https://spam.example/',
      endpoint: 'https://signup.example/early-access',
      now: new Date(submittedAt),
    });
    expect(result).toEqual({ status: 'success' });
  });

  it('builds a mailto fallback when the endpoint is missing or blank', () => {
    for (const endpoint of [undefined, null, '', '   ']) {
      const result = assessEarlyAccess({
        values: values(),
        search: '?ref=launch-email&utm_source=newsletter&utm_medium=email&utm_campaign=early-access-24h',
        referrer: 'https://www.google.com/',
        endpoint,
        now: new Date(submittedAt),
      });
      expect(result.status).toBe('fallback');
      if (result.status !== 'fallback') continue;
      const href = decodeURIComponent(result.mailto);
      expect(href.startsWith('mailto:contact.boardandgo@gmail.com?subject=BoardAndGo early access&body=')).toBe(true);
      expect(href).toContain('Email: ada@example.com');
      expect(href).toContain('AI platforms: ChatGPT, Grok');
      expect(href).toContain('How often I fly: a few times a year');
      expect(href).toContain('Would I pay $1/month: maybe');
      expect(href).toContain('Question: Will this work in a custom GPT?');
      expect(href).toContain('UTM source: newsletter');
      expect(href).toContain('UTM campaign: early-access-24h');
      expect(href).toContain('Referrer: https://www.google.com/');
      expect(href).toContain(`Submitted at: ${submittedAt}`);
    }
  });

  it('prepares a POST when the endpoint is set', () => {
    const result = assessEarlyAccess({
      values: values(),
      search: '?utm_source=newsletter',
      referrer: '',
      endpoint: '  https://signup.example/early-access  ',
      now: new Date(submittedAt),
    });
    expect(result.status).toBe('send');
    if (result.status !== 'send') return;
    expect(result.endpoint).toBe('https://signup.example/early-access');
    expect(result.payload.utmSource).toBe('newsletter');
    expect(result.payload.submittedAt).toBe(submittedAt);
  });
});

describe('postEarlyAccess', () => {
  it('treats every 2xx as success and ignores the body', async () => {
    for (const status of [200, 201, 204]) {
      const fetchImpl = vi.fn<typeof fetch>(async () => new Response(status === 204 ? null : '{"ok":true}', { status }));
      const body = payload();
      await expect(postEarlyAccess('https://signup.example/early-access', body, fetchImpl)).resolves.toEqual({ status: 'success' });
      expect(fetchImpl).toHaveBeenCalledWith('https://signup.example/early-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    }
  });

  it('returns an error on a non-2xx response or a network failure', async () => {
    const rejected = vi.fn<typeof fetch>(async () => new Response('no', { status: 400 }));
    await expect(postEarlyAccess('https://signup.example/early-access', payload(), rejected)).resolves.toEqual({ status: 'error' });

    const offline = vi.fn<typeof fetch>(async () => {
      throw new Error('offline');
    });
    await expect(postEarlyAccess('https://signup.example/early-access', payload(), offline)).resolves.toEqual({ status: 'error' });
  });
});

describe('buildEarlyAccessMailto', () => {
  it('shortens a very long comment so the link stays usable', () => {
    const href = decodeURIComponent(buildEarlyAccessMailto(payload({ question: 'q'.repeat(800) })));
    expect(href).toContain(`${'q'.repeat(500)}…`);
    expect(href).not.toContain('q'.repeat(501));
  });
});
