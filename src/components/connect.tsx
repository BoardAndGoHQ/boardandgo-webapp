import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { platforms, comingSoon, type Platform } from '@/content/site';

function PlatformCard({ p }: { p: Platform }) {
  const live = Boolean(p.href);
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-5">
        <span className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shadow-sm">
          <Image src={p.logo} alt="" width={26} height={26} className="w-6.5 h-6.5" />
        </span>
        <div>
          <h3 className="font-semibold text-text-primary">{p.name}</h3>
          <p className="text-xs text-text-muted">{p.vendor}</p>
        </div>
      </div>
      <div className="flex-1" />
      {live ? (
        <a
          href={p.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-accent-copper text-white text-sm font-semibold py-2.5 hover:bg-accent-copper/90 transition-colors"
        >
          Add to {p.name}
          <ArrowUpRight className="w-4 h-4" />
        </a>
      ) : (
        <span className="inline-flex items-center justify-center rounded-full border border-border-subtle text-sm font-medium text-text-muted py-2.5">
          Coming soon
        </span>
      )}
    </div>
  );
}

export function Connect() {
  return (
    <section id="connect" className="py-16 md:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">Add BoardAndGo to your agent</h2>
          <p className="text-text-secondary mt-3">Install the official BoardAndGo app in your assistant, sign in, and pick a plan.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {platforms.map((p) => (
            <PlatformCard key={p.id} p={p} />
          ))}
        </div>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-text-secondary">
          <span>Coming to messaging:</span>
          <div className="flex gap-3">
            {comingSoon.map((c) => (
              <span key={c.id} className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-2">
                <Image src={c.logo} alt="" width={18} height={18} />
                <span className="font-medium text-text-primary">{c.name}</span>
                <span className="text-text-muted">soon</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
