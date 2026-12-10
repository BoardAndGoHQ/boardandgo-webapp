import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/legal';
import { contact } from '@/content/site';

export const metadata: Metadata = { title: 'Privacy Policy', description: 'How BoardAndGo handles data when your AI agent uses it.' };

const sections: LegalSection[] = [
  {
    title: 'What we collect',
    body: (
      <>
        <p>BoardAndGo is used through AI assistants. We collect only what is needed to run the service:</p>
        <ul>
          <li><strong>Account details:</strong> the email address and name you sign in with, and your plan.</li>
          <li><strong>Requests from your agent:</strong> the tool called and its inputs, such as a flight number, airport code, date or travel time.</li>
          <li><strong>Usage and technical data:</strong> timestamps, request counts, error logs and IP address, used for rate limits, billing and security.</li>
          <li><strong>Payment details:</strong> handled by our payment processor. We do not store full card numbers.</li>
        </ul>
        <p>We do not receive your full conversation with your assistant. We see only the requests your assistant chooses to send to BoardAndGo.</p>
      </>
    ),
  },
  {
    title: 'How we use it',
    body: (
      <ul>
        <li>To answer your agent&apos;s requests with flight, airport and weather data.</li>
        <li>To manage your account, plan, limits and billing.</li>
        <li>To keep the service secure, prevent abuse and fix problems.</li>
        <li>To understand which tools are used so we can improve them.</li>
      </ul>
    ),
  },
  {
    title: 'Who we share it with',
    body: (
      <>
        <p>To answer a request we send its flight or airport details, never your account details, to our data providers: Exa (flight schedules, status and news search), AeroDataBox, AirLabs, adsb.fi, adsb.lol and the NOAA Aviation Weather Center.</p>
        <p>We also use infrastructure providers to host the service and a payment processor to take payments. They process data on our behalf.</p>
        <p>We do not sell your personal data.</p>
      </>
    ),
  },
  {
    title: 'Your AI assistant',
    body: (
      <p>
        Your assistant (for example ChatGPT, Claude, Gemini or Grok) is run by its own provider under its own privacy policy. What your assistant does with BoardAndGo&apos;s answers is governed by that provider&apos;s terms, not ours.
      </p>
    ),
  },
  {
    title: 'Retention',
    body: (
      <p>
        We keep account details while your account is open. Request logs are kept only as long as needed for billing, security and troubleshooting, then deleted or anonymised. Payment records are kept as long as the law requires.
      </p>
    ),
  },
  {
    title: 'Security',
    body: <p>All traffic to BoardAndGo is encrypted in transit. Access is through signed-in tokens, and access to production data is limited to people who need it.</p>,
  },
  {
    title: 'Your rights',
    body: (
      <>
        <p>You can ask to access, correct, export or delete your data, or object to how we use it. You can disconnect BoardAndGo from your assistant at any time in its connector settings.</p>
        <p>
          Email <a href={`mailto:${contact.privacy}`}>{contact.privacy}</a> and we will respond within 30 days.
        </p>
      </>
    ),
  },
  {
    title: 'International transfers',
    body: <p>Our providers run services in several countries. Where data leaves your country, we rely on appropriate safeguards required by applicable law.</p>,
  },
  {
    title: 'Children',
    body: <p>BoardAndGo is not intended for children under 13, and we do not knowingly collect their data.</p>,
  },
  {
    title: 'Changes and contact',
    body: (
      <p>
        We will post changes to this policy here and update the date above. Questions: <a href={`mailto:${contact.privacy}`}>{contact.privacy}</a>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="10 December 2026"
      intro={<p>This policy explains what BoardAndGo collects when your AI assistant uses our flight data service, and what we do with it.</p>}
      sections={sections}
    />
  );
}
