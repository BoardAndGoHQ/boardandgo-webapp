import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { platforms, comingSoon } from '@/content/site';

export function Connect() {
  return (
    <section id="connect" className="scroll-mt-20 py-24">
      <div className="max-w-6xl mx-auto px-5">
        <div className="max-w-2xl mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold text-text-primary">
            Add it to your <span className="gradient-text">AI agent</span>
          </h2>
          <p className="text-lg text-text-secondary mt-4">Install the BoardAndGo app, sign in, pick a plan. That&apos;s it.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {platforms.map((p) => {
            const live = Boolean(p.href);
            const inner = (
              <>
                <span className="w-14 h-14 rounded-2xl bg-bg-secondary flex items-center justify-center">
                  <Image src={p.logo} alt="" width={30} height={30} />
                </span>
                <span className="mt-10 block text-xl font-semibold text-text-primary">{p.name}</span>
                <span className="mt-1 flex items-center justify-between text-sm">
                  <span className="text-text-muted">{p.vendor}</span>
                  {live ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-accent-copper">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden />
                      Add now <ArrowUpRight className="w-4 h-4" />
                    </span>
                  ) : p.howTo ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden />
                      Live
                    </span>
                  ) : (
                    <span className="text-text-muted">Coming soon</span>
                  )}
                </span>
                {!live && p.howTo ? <span className="mt-3 block text-sm text-text-secondary">{p.howTo}</span> : null}
              </>
            );
            const card = 'rounded-3xl bg-white border border-border-subtle p-6 hover:border-text-primary/30 transition-colors';
            if (live && p.href.startsWith('/')) {
              return (
                <Link key={p.id} href={p.href} className={card}>
                  {inner}
                </Link>
              );
            }
            return live ? (
              <a key={p.id} href={p.href} target="_blank" rel="noopener noreferrer" className={card}>
                {inner}
              </a>
            ) : (
              <div key={p.id} className="rounded-3xl bg-white border border-border-subtle p-6">
                {inner}
              </div>
            );
          })}
        </div>
        <p className="mt-8 flex flex-wrap items-center gap-3 text-sm text-text-secondary">
          Next up:
          {comingSoon.map((c) => (
            <span key={c.id} className="inline-flex items-center gap-1.5 text-text-primary font-medium">
              <Image src={c.logo} alt="" width={16} height={16} />
              {c.name}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
