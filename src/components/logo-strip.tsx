import Image from 'next/image';
import { platforms, comingSoon } from '@/content/site';

export function LogoStrip() {
  return (
    <div className="flex flex-col items-center gap-5">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">Works with</p>
      <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
        {platforms.map((p) => (
          <li key={p.id} className="flex items-center gap-2.5">
            <Image src={p.logo} alt="" width={28} height={28} className="w-7 h-7" />
            <span className="text-lg font-semibold text-text-primary">{p.name}</span>
          </li>
        ))}
        {comingSoon.map((c) => (
          <li key={c.id} className="flex items-center gap-2.5 opacity-70">
            <Image src={c.logo} alt="" width={28} height={28} className="w-7 h-7" />
            <span className="text-lg font-semibold text-text-primary">{c.name}</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-accent-copper bg-accent-copper/10 rounded-full px-2 py-0.5">Soon</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
