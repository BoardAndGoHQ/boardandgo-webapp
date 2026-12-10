'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-200 ${scrolled || open ? 'bg-bg-primary/85 backdrop-blur-md border-b border-border-subtle' : 'border-b border-transparent'}`}>
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1" aria-label="BoardAndGo home">
          <Image src="/logo.png" alt="" width={40} height={40} priority className="w-9 h-auto" />
          <span className="font-semibold text-[17px] tracking-tight text-text-primary">BoardAndGo</span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? 'page' : undefined} className={`text-sm transition-colors ${pathname.startsWith(l.href) ? 'text-text-primary font-medium' : 'text-text-secondary hover:text-text-primary'}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#connect" className="hidden sm:inline-flex items-center bg-text-primary text-white px-4 h-9 rounded-full text-sm font-medium hover:bg-black transition-colors">
            Add to your assistant
          </Link>
          <button type="button" className="md:hidden p-2 -mr-2 text-text-primary" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="md:hidden px-5 pb-5 space-y-1">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2.5 text-base text-text-primary">
              {l.label}
            </Link>
          ))}
          <Link href="/#connect" onClick={() => setOpen(false)} className="block text-center mt-3 bg-text-primary text-white h-11 leading-[44px] rounded-full text-sm font-medium">
            Add to your assistant
          </Link>
        </nav>
      )}
    </header>
  );
}
