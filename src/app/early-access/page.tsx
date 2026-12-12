import type { Metadata } from 'next';
import { EarlyAccessForm } from '@/components/early-access-form';
import { earlyAccess } from '@/content/site';

export const metadata: Metadata = {
  title: earlyAccess.metaTitle,
  description: earlyAccess.metaDescription,
  alternates: { canonical: earlyAccess.path },
  openGraph: {
    title: `${earlyAccess.metaTitle} | BoardAndGo`,
    description: earlyAccess.metaDescription,
    url: earlyAccess.path,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${earlyAccess.metaTitle} | BoardAndGo`,
    description: earlyAccess.metaDescription,
  },
};

export default function EarlyAccessPage() {
  return (
    <section className="pt-16 md:pt-24 pb-20">
      <div className="max-w-xl mx-auto px-5">
        <h1 className="text-5xl md:text-6xl font-semibold leading-[1.05] text-text-primary">
          Get <span className="gradient-text">{earlyAccess.headingAccent}</span>
        </h1>
        <p className="mt-6 text-lg text-text-secondary">{earlyAccess.lede}</p>
        <div className="mt-10">
          <EarlyAccessForm />
        </div>
      </div>
    </section>
  );
}
