import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { tools, sources } from '@/content/site';
import { LogoStrip } from '@/components/logo-strip';

export const metadata: Metadata = {
  title: 'Features',
  description: 'The nine BoardAndGo tools your AI agent can call: flight status, live tracking, boards, route options, weather, departure timing and disruption news.',
};

const principles = [
  { title: 'Nothing invented', text: 'A field nobody reported comes back as unknown. Your agent never presents a guess as a fact.' },
  { title: 'Sources on every answer', text: 'Each field records which provider reported it, and live positions carry their age in seconds.' },
  { title: 'Built for agents', text: 'Compact, structured responses with clear errors, so assistants call the right tool and read only what they need.' },
  { title: 'Standard MCP', text: 'One Model Context Protocol server with sign-in. Works wherever your assistant supports MCP connectors.' },
];

export default function FeaturesPage() {
  return (
    <>
      <section className="pt-16 md:pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-5 text-center space-y-5">
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary leading-tight">
            Nine tools,
            <span className="gradient-text block mt-1">one connector</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Everything your agent needs to answer a traveller: where the plane is, when it leaves, which gate, what the weather is doing, and whether to head out now.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-5xl mx-auto px-5 space-y-4">
          {tools.map((t) => (
            <article key={t.name} className="glass-card rounded-2xl p-6 md:p-7 grid md:grid-cols-[220px_1fr_auto] gap-3 md:gap-6 items-start">
              <div>
                <h2 className="font-semibold text-text-primary">{t.title}</h2>
                <p className="font-mono text-xs text-accent-copper mt-1">{t.name}</p>
              </div>
              <div className="text-sm space-y-1.5">
                <p className="text-text-primary">{t.summary}</p>
                <p className="text-text-secondary">{t.detail}</p>
              </div>
              <span className="justify-self-start md:justify-self-end text-[11px] font-semibold uppercase tracking-wider text-accent-copper bg-accent-copper/10 rounded-full px-2.5 py-1">
                {t.plan}
                {t.plan !== 'Business' ? '+' : ''}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 bg-bg-secondary/40">
        <div className="max-w-5xl mx-auto px-5">
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary text-center mb-10">How BoardAndGo answers</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {principles.map((p) => (
              <div key={p.title} className="glass-card rounded-2xl p-6">
                <h3 className="font-semibold text-text-primary mb-1.5">{p.title}</h3>
                <p className="text-sm text-text-secondary">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-5">
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary text-center mb-8">Where the data comes from</h2>
          <dl className="glass-card rounded-2xl divide-y divide-border-subtle">
            {sources.map((s) => (
              <div key={s.name} className="grid sm:grid-cols-[220px_1fr] gap-1 sm:gap-6 p-5">
                <dt className="font-semibold text-text-primary text-sm">{s.name}</dt>
                <dd className="text-sm text-text-secondary">{s.from}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5 space-y-10 text-center">
          <LogoStrip />
          <Link href="/#connect" className="inline-flex items-center gap-2 bg-accent-copper text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-accent-copper/90 transition-colors">
            Add to your agent
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
