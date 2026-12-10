import Link from 'next/link';
import { ArrowRight, ShieldCheck, Radio, Clock } from 'lucide-react';
import { LogoStrip } from '@/components/logo-strip';
import { Connect } from '@/components/connect';
import { Plans } from '@/components/plans';
import { PlatformDemo } from '@/components/platform-demo';
import { tools } from '@/content/site';

const proof = [
  { icon: ShieldCheck, title: 'Nothing invented', text: 'No published gate means "unknown", never a guess.' },
  { icon: Radio, title: 'Live, with sources', text: 'Every answer says where it came from and how fresh it is.' },
  { icon: Clock, title: 'Times kept straight', text: 'Scheduled, estimated and actual never blur together.' },
];

export default function HomePage() {
  const highlights = tools.slice(0, 6);
  return (
    <>
      <section className="relative pt-12 md:pt-20 pb-14 overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-1.5 text-xs font-semibold text-accent-copper">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-copper animate-pulse" />
              Flight data for AI assistants
            </span>
            <h1 className="text-[2.6rem] sm:text-6xl font-bold leading-[1.02] tracking-tight text-text-primary">
              Live flight data
              <span className="gradient-text block">for your AI agent</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-md mx-auto lg:mx-0">
              Add BoardAndGo to ChatGPT, Claude, Gemini or Grok. Ask about any flight and get the real gate, delay and leave-by time.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link href="#connect" className="inline-flex items-center justify-center gap-2 bg-accent-copper text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-accent-copper/90 transition-colors glow-primary">
                Add to your agent
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/pricing" className="inline-flex items-center justify-center gap-2 bg-white/70 border border-border-subtle text-text-primary px-7 py-3.5 rounded-full font-semibold text-sm hover:border-accent-copper/40 transition-colors">
                From $1 a month
              </Link>
            </div>
          </div>
          <PlatformDemo />
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-6xl mx-auto px-5">
          <LogoStrip />
        </div>
      </section>

      <section className="my-10 md:my-16 bg-[#12151C] text-white">
        <div className="max-w-6xl mx-auto px-5 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E0763A] mb-3">Nine tools</p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight max-w-xl">Everything a traveller asks about.</h2>
            </div>
            <Link href="/features" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E0763A] hover:underline">
              See all nine
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {highlights.map((t) => (
              <div key={t.name} className="bg-[#12151C] p-6 hover:bg-[#181C25] transition-colors">
                <p className="font-mono text-xs text-[#E0763A] mb-3">{t.name}</p>
                <h3 className="font-semibold text-lg mb-1.5">{t.title}</h3>
                <p className="text-sm text-white/60">{t.summary}</p>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {proof.map((p) => (
              <div key={p.title} className="flex gap-3">
                <p.icon className="w-5 h-5 text-[#E0763A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">{p.title}</h3>
                  <p className="text-sm text-white/60">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Connect />

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-text-primary">Simple pricing</h2>
            <p className="text-text-secondary mt-3">No free tier. Cancel any time.</p>
          </div>
          <Plans />
        </div>
      </section>
    </>
  );
}
