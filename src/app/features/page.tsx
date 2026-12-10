import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { tools, sources, type Tool } from '@/content/site';

export const metadata: Metadata = {
  title: 'Features',
  description: 'What your AI assistant can do with BoardAndGo: flight status, live tracking, airport boards, route options, weather, leave-by times and disruption news.',
};

const groups: { title: string; names: Tool['name'][] }[] = [
  { title: 'Before you fly', names: ['flight_status', 'should_i_leave_now', 'flight_options', 'airport_weather'] },
  { title: 'At the airport', names: ['airport_board'] },
  { title: 'In the air', names: ['track_flight', 'watch_flight', 'aircraft_near'] },
  { title: 'When plans change', names: ['flight_news'] },
];

export default function FeaturesPage() {
  const byName = new Map(tools.map((t) => [t.name, t]));
  return (
    <>
      <section className="pt-16 md:pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-5 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-semibold leading-[1.05] text-text-primary">
            Everything about your flight, <span className="gradient-text">in one question.</span>
          </h1>
          <p className="mt-6 text-lg text-text-secondary">Your assistant picks the right lookup on its own. You just ask.</p>
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.title} className="py-10">
          <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-[240px_1fr] gap-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-copper pt-1">{g.title}</h2>
            <div className="divide-y divide-border-subtle border-t border-border-subtle">
              {g.names.map((n) => {
                const t = byName.get(n)!;
                return (
                  <article key={n} className="py-6 grid sm:grid-cols-[1fr_auto] gap-2 sm:gap-8">
                    <div>
                      <h3 className="text-xl font-semibold text-text-primary">{t.title}</h3>
                      <p className="mt-1 text-text-primary">{t.summary}</p>
                      <p className="mt-1 text-text-secondary">{t.detail}</p>
                    </div>
                    <span className="text-sm text-text-muted whitespace-nowrap">{t.plan === 'Business' ? 'Business' : `${t.plan} and up`}</span>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-[240px_1fr] gap-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-copper pt-1">Where the data comes from</h2>
          <dl className="divide-y divide-border-subtle border-t border-border-subtle">
            {sources.map((s) => (
              <div key={s.name} className="py-5 grid sm:grid-cols-[240px_1fr] gap-1">
                <dt className="font-medium text-text-primary">{s.name}</dt>
                <dd className="text-text-secondary">{s.from}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5">
          <Link href="/#connect" className="inline-flex items-center gap-2 bg-text-primary text-white px-6 h-12 rounded-full font-medium hover:bg-black transition-colors">
            Add to your assistant <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
