import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/legal';
import { contact, plans } from '@/content/site';

export const metadata: Metadata = { title: 'Terms of Service', description: 'The terms for using BoardAndGo with your AI agent.' };

const sections: LegalSection[] = [
  {
    title: 'The service',
    body: (
      <p>
        BoardAndGo is a Model Context Protocol (MCP) server that gives AI assistants flight status, live aircraft positions, airport boards, route options, airport weather, departure timing and disruption news. You use it by connecting it to an assistant such as ChatGPT, Claude, Gemini or Grok.
      </p>
    ),
  },
  {
    title: 'Accounts',
    body: <p>You need an account and a paid plan to use BoardAndGo. Keep your sign-in secure; you are responsible for activity under your account, including requests your assistant makes on your behalf.</p>,
  },
  {
    title: 'Plans and billing',
    body: (
      <>
        <ul>
          {plans.map((p) => (
            <li key={p.name}>
              {p.name}: ${p.price} per month
            </li>
          ))}
        </ul>
        <p>Plans are billed monthly in advance and renew automatically until cancelled. You can cancel at any time and keep access until the end of the paid period. We will give at least 30 days&apos; notice of price changes.</p>
      </>
    ),
  },
  {
    title: 'Fair use',
    body: (
      <ul>
        <li>Each plan has request limits. We may slow or pause requests that exceed them.</li>
        <li>Do not resell, scrape or redistribute BoardAndGo data as a competing service.</li>
        <li>Do not attempt to break, overload or get around the service&apos;s security or limits.</li>
        <li>Use the service in line with applicable laws.</li>
      </ul>
    ),
  },
  {
    title: 'Accuracy of information',
    body: (
      <>
        <p>
          BoardAndGo passes on data from airlines, airports, flight data providers, ADS-B receivers and weather services. We mark information that no source reported, but we cannot guarantee that third-party data is complete, accurate or current.
        </p>
        <p>
          <strong>Always confirm critical details, such as gates, departure times and cancellations, with your airline or airport.</strong> BoardAndGo is not a substitute for official airline communications.
        </p>
      </>
    ),
  },
  {
    title: 'AI assistants',
    body: <p>Your assistant is provided by a third party. We are not responsible for how it interprets, summarises or acts on BoardAndGo&apos;s answers.</p>,
  },
  {
    title: 'Limitation of liability',
    body: (
      <p>
        To the extent the law allows, BoardAndGo is not liable for missed flights or connections, travel costs, or indirect or consequential losses arising from use of the service or reliance on its data. Our total liability is limited to the amount you paid us in the three months before the claim.
      </p>
    ),
  },
  {
    title: 'Changes to the service',
    body: <p>We may add, change or remove tools and data sources. We will give reasonable notice of changes that materially reduce what your plan includes.</p>,
  },
  {
    title: 'Ending your use',
    body: <p>You can stop using BoardAndGo at any time by cancelling your plan and disconnecting it from your assistant. We may suspend accounts that break these terms.</p>,
  },
  {
    title: 'Contact',
    body: (
      <p>
        Questions about these terms: <a href={`mailto:${contact.legal}`}>{contact.legal}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="10 December 2026"
      intro={<p>These terms apply when you or your AI assistant use BoardAndGo. By connecting BoardAndGo to an assistant, you agree to them.</p>}
      sections={sections}
    />
  );
}
