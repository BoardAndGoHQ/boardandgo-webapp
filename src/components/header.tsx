'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const active = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center group" aria-label="BoardAndGo home">
          <Image src="/logo.png" alt="" width={70} height={70} priority className="w-16 h-auto transition-transform duration-300 group-hover:scale-110" />
          <span className="-ml-2 text-text-primary font-semibold text-base tracking-tight">BoardAndGo</span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex items-center bg-white/50 border border-black/5 rounded-full px-1 py-1 backdrop-blur-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active(l.href) ? 'page' : undefined}
              className={`px-4 py-1.5 text-[13px] font-medium rounded-full transition-all duration-200 ${
                active(l.href) ? 'text-white bg-accent-copper shadow-sm shadow-accent-copper/25' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#connect"
            className="hidden sm:inline-flex items-center bg-accent-copper text-white px-5 py-2 rounded-full text-[13px] font-semibold hover:bg-accent-copper/90 transition-colors"
          >
            Add to your agent
          </Link>
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-text-primary"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="md:hidden glass-nav border-t border-border-subtle px-4 pb-4 pt-2 space-y-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${active(l.href) ? 'text-accent-copper bg-accent-copper/10' : 'text-text-secondary'}`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/#connect" onClick={() => setOpen(false)} className="block text-center mt-2 bg-accent-copper text-white px-5 py-2.5 rounded-full text-sm font-semibold">
            Add to your agent
          </Link>
        </nav>
      )}
    </header>
  );
}
