import type { ReactNode } from 'react';

export type LegalSection = { title: string; body: ReactNode };

export function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: ReactNode; sections: LegalSection[] }) {
  return (
    <div className="max-w-3xl mx-auto px-5 pt-16 md:pt-24 pb-16">
      <h1 className="text-3xl md:text-5xl font-bold text-text-primary">{title}</h1>
      <p className="text-sm text-text-muted mt-3">Last updated {updated}</p>
      <div className="mt-8 text-text-secondary leading-relaxed space-y-4">{intro}</div>
      <div className="mt-10 space-y-8">
        {sections.map((s, i) => (
          <section key={s.title} className="glass-card rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-bold text-text-primary mb-3">
              {i + 1}. {s.title}
            </h2>
            <div className="text-sm text-text-secondary leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:text-accent-copper [&_a]:underline">
              {s.body}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
