import type { ComponentProps } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { UserEvent } from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { EarlyAccessForm } from '@/components/early-access-form';
import { earlyAccess } from '@/content/site';

const endpoint = 'https://signup.example/early-access';
const submittedAt = '2026-04-02T15:04:00.000Z';

function renderForm(props: Partial<ComponentProps<typeof EarlyAccessForm>> = {}) {
  const fetchImpl = props.fetchImpl ?? vi.fn<typeof fetch>(async () => new Response(null, { status: 204 }));
  const view = render(
    <EarlyAccessForm
      endpoint={endpoint}
      search="?ref=launch-email&utm_source=newsletter&utm_medium=email&utm_campaign=early-access-24h&gclid=ignore-me"
      referrer="https://www.google.com/"
      now={() => new Date(submittedAt)}
      fetchImpl={fetchImpl}
      {...props}
    />,
  );
  return { ...view, fetchImpl };
}

async function fillValid(user: UserEvent) {
  await user.type(screen.getByLabelText('Email'), '  Ada@Example.com  ');
  await user.click(screen.getByRole('checkbox', { name: 'Grok' }));
  await user.click(screen.getByRole('checkbox', { name: 'ChatGPT' }));
  await user.click(screen.getByRole('radio', { name: 'Monthly' }));
  await user.click(screen.getByRole('radio', { name: 'Yes' }));
  await user.type(screen.getByLabelText('Question or comment'), '  Hello from the form  ');
  await user.click(screen.getByRole('checkbox', { name: 'I agree to be contacted about BoardAndGo early access.' }));
}

describe('EarlyAccessForm', () => {
  afterEach(() => {
    window.history.pushState({}, '', '/');
  });

  it('shows validation messages, focuses the email field, and does not send', async () => {
    const user = userEvent.setup();
    const { fetchImpl } = renderForm();

    await user.click(screen.getByRole('button', { name: 'Request early access' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Please fix the fields below.');
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument();
    expect(screen.getByText('Select at least one AI platform.')).toBeInTheDocument();
    expect(screen.getByText('Choose how often you fly.')).toBeInTheDocument();
    expect(screen.getByText('Choose yes, maybe, or no.')).toBeInTheDocument();
    expect(screen.getByText('Please agree to be contacted about early access.')).toBeInTheDocument();
    await waitFor(() => expect(screen.getByLabelText('Email')).toHaveFocus());
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('rejects an email that is not an address', async () => {
    const user = userEvent.setup();
    const { fetchImpl } = renderForm();

    await user.type(screen.getByLabelText('Email'), 'not-an-email');
    await user.click(screen.getByRole('button', { name: 'Request early access' }));

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('shows success and does not send when the honeypot is filled', async () => {
    const user = userEvent.setup();
    const { fetchImpl } = renderForm();

    await user.type(screen.getByRole('textbox', { name: 'Website', hidden: true }), 'https://spam.example');
    await user.click(screen.getByRole('button', { name: 'Request early access' }));

    expect(screen.getByRole('heading', { name: 'You are on the list' })).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('posts the JSON payload, including campaign params from the URL', async () => {
    const user = userEvent.setup();
    const { fetchImpl } = renderForm();

    await fillValid(user);
    await user.click(screen.getByRole('button', { name: 'Request early access' }));

    expect(screen.getByRole('heading', { name: 'You are on the list' })).toBeInTheDocument();
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = vi.mocked(fetchImpl).mock.calls[0];
    expect(url).toBe(endpoint);
    expect(init).toMatchObject({
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    expect(JSON.parse(String(init?.body))).toEqual({
      email: 'ada@example.com',
      platforms: ['ChatGPT', 'Grok'],
      flyFrequency: 'monthly',
      wouldPay: 'yes',
      question: 'Hello from the form',
      consent: true,
      ref: 'launch-email',
      utmSource: 'newsletter',
      utmMedium: 'email',
      utmCampaign: 'early-access-24h',
      referrer: 'https://www.google.com/',
      submittedAt,
    });
  });

  it('reads campaign params from the page URL when they are not passed in', async () => {
    window.history.pushState({}, '', '/early-access?ref=ads&utm_source=google&utm_medium=cpc&utm_campaign=day1');
    const user = userEvent.setup();
    const { fetchImpl } = renderForm({ search: undefined, referrer: 'https://ads.example/' });

    await fillValid(user);
    await user.click(screen.getByRole('button', { name: 'Request early access' }));

    const init = vi.mocked(fetchImpl).mock.calls[0][1];
    expect(JSON.parse(String(init?.body))).toMatchObject({
      ref: 'ads',
      utmSource: 'google',
      utmMedium: 'cpc',
      utmCampaign: 'day1',
      referrer: 'https://ads.example/',
    });
  });

  it('offers a prefilled mailto when the endpoint env var is set to an empty string', async () => {
    vi.stubEnv('NEXT_PUBLIC_EARLY_ACCESS_ENDPOINT', '');
    const user = userEvent.setup();
    const fetchImpl = vi.fn<typeof fetch>();
    renderForm({
      endpoint: undefined,
      fetchImpl,
      search: '?ref=launch-email&utm_source=newsletter&utm_medium=email&utm_campaign=early-access-24h',
      referrer: 'https://www.google.com/',
    });

    await fillValid(user);
    await user.click(screen.getByRole('button', { name: 'Request early access' }));

    const link = screen.getByRole('link', { name: 'Email contact.boardandgo@gmail.com' });
    const href = decodeURIComponent(link.getAttribute('href') ?? '');
    expect(href.startsWith('mailto:contact.boardandgo@gmail.com?')).toBe(true);
    expect(href).toContain('Email: ada@example.com');
    expect(href).toContain('UTM source: newsletter');
    expect(href).toContain('UTM medium: email');
    expect(href).toContain('UTM campaign: early-access-24h');
    expect(href).toContain('Referrer: https://www.google.com/');
    expect(href).toContain('Would I pay $1/month: yes');
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(screen.getByRole('heading', { name: 'Email us to join the list' })).toBeInTheDocument();
  });

  it('uses NEXT_PUBLIC_EARLY_ACCESS_ENDPOINT when no endpoint prop is passed', async () => {
    vi.stubEnv('NEXT_PUBLIC_EARLY_ACCESS_ENDPOINT', 'https://signup.example/from-env');
    const user = userEvent.setup();
    const { fetchImpl } = renderForm({ endpoint: undefined });

    await fillValid(user);
    await user.click(screen.getByRole('button', { name: 'Request early access' }));

    expect(fetchImpl).toHaveBeenCalledWith('https://signup.example/from-env', expect.objectContaining({ method: 'POST' }));
    expect(screen.getByRole('heading', { name: 'You are on the list' })).toBeInTheDocument();
  });

  it('posts to the built-in endpoint when the env var is not set', async () => {
    vi.stubEnv('NEXT_PUBLIC_EARLY_ACCESS_ENDPOINT', undefined);
    const user = userEvent.setup();
    const { fetchImpl } = renderForm({ endpoint: undefined });

    await fillValid(user);
    await user.click(screen.getByRole('button', { name: 'Request early access' }));

    expect(fetchImpl).toHaveBeenCalledWith(earlyAccess.endpoint, expect.objectContaining({ method: 'POST' }));
    expect(screen.getByRole('heading', { name: 'You are on the list' })).toBeInTheDocument();
  });

  it('shows a friendly error when the server rejects the signup or the network fails', async () => {
    const user = userEvent.setup();
    const rejected = vi.fn<typeof fetch>(async () => new Response('no', { status: 503 }));
    const { rerender } = renderForm({ fetchImpl: rejected });

    await fillValid(user);
    await user.click(screen.getByRole('button', { name: 'Request early access' }));

    expect(screen.getByRole('alert')).toHaveTextContent('We could not send that. Please try again, or email contact.boardandgo@gmail.com.');
    expect(screen.getByLabelText('Email')).toHaveValue('Ada@Example.com');

    const offline = vi.fn<typeof fetch>(async () => {
      throw new Error('offline');
    });
    rerender(
      <EarlyAccessForm
        endpoint={endpoint}
        search=""
        referrer=""
        now={() => new Date(submittedAt)}
        fetchImpl={offline}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Request early access' }));
    expect(screen.getByRole('alert')).toHaveTextContent('We could not send that. Please try again, or email contact.boardandgo@gmail.com.');
    expect(offline).toHaveBeenCalledTimes(1);
  });
});
