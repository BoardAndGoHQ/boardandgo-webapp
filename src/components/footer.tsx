import Link from 'next/link';
import Image from 'next/image';
import { contact } from '@/content/site';

const columns = [
  { title: 'Product', links: [{ href: '/features', label: 'Features' }, { href: '/pricing', label: 'Pricing' }, { href: '/#connect', label: 'Add to your agent' }] },
  { title: 'Company', links: [{ href: '/about', label: 'About' }, { href: `mailto:${contact.general}`, label: 'Contact' }] },
  { title: 'Legal', links: [{ href: '/legal/terms', label: 'Terms of Service' }, { href: '/legal/privacy', label: 'Privacy Policy' }] },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border-subtle mt-8">
      <div className="max-w-6xl mx-auto px-5 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1 space-y-3">
          <Link href="/" className="flex items-center">
            <Image src="/logo.png" alt="" width={56} height={56} className="w-12 h-auto" />
            <span className="-ml-1 font-semibold text-text-primary">BoardAndGo</span>
          </Link>
          <p className="text-sm text-text-muted max-w-xs">Live flight data for AI agents.</p>
          <a href={`mailto:${contact.general}`} className="block text-sm text-text-secondary hover:text-accent-copper">
            {contact.general}
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="block text-sm text-text-secondary hover:text-accent-copper">
            LinkedIn
          </a>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-accent-copper mb-3">{c.title}</h2>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-text-secondary hover:text-text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border-subtle">
        <p className="max-w-6xl mx-auto px-5 py-5 text-xs text-text-muted">
          © {new Date().getFullYear()} BoardAndGo. ChatGPT, Claude, Gemini, Grok, WhatsApp and Telegram are trademarks of their respective owners.
        </p>
      </div>
    </footer>
  );
}
