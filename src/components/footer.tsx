import Link from 'next/link';
import Image from 'next/image';
import { contact } from '@/content/site';

const links = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/legal/terms', label: 'Terms' },
  { href: '/legal/privacy', label: 'Privacy' },
  { href: `mailto:${contact.general}`, label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-border-subtle mt-24">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-1">
          <Image src="/logo.png" alt="" width={32} height={32} className="w-8 h-auto" />
          <span className="font-semibold text-text-primary">BoardAndGo</span>
        </Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="text-sm text-text-secondary hover:text-text-primary">
              {l.label}
            </Link>
          ))}
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-text-secondary hover:text-text-primary">
            LinkedIn
          </a>
        </nav>
      </div>
      <p className="max-w-6xl mx-auto px-5 pb-10 text-xs text-text-muted">
        © {new Date().getFullYear()} BoardAndGo. ChatGPT, Claude, Gemini, Grok, WhatsApp and Telegram are trademarks of their respective owners.
      </p>
    </footer>
  );
}
