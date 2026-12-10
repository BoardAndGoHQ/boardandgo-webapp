import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Plug, KeyRound, MessageSquare, ShieldCheck } from 'lucide-react';
import { LogoStrip } from '@/components/logo-strip';
import { Connect } from '@/components/connect';
import { Plans } from '@/components/plans';
import { tools } from '@/content/site';

const steps = [
  { icon: Plug, title: 'Connect', text: 'Paste the BoardAndGo URL into ChatGPT or Claude as a connector.' },
  { icon: KeyRound, title: 'Sign in', text: 'Approve access and choose a plan from $1 a month.' },
  { icon: MessageSquare, title: 'Ask', text: '"Is my flight on time?" Your agent calls BoardAndGo and answers with live data.' },
];

function ExampleChat() {
  return (
    <div className="glass-card rounded-3xl p-5 md:p-6 shadow-lg max-w-md w-full mx-auto" aria-label="Example conversation">
      <div className="flex items-center justify-between mb-4">
        <span className="flex items-center gap-2 text-xs font-medium text-text-muted">
          <Image src="/logos/claude.svg" alt="" width={16} height={16} />
          Example in Claude
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-accent-copper bg-accent-copper/10 rounded-full px-2 py-0.5">BoardAndGo</span>
      </div>
      <div className="space-y-3 text-sm">
        <p className="ml-auto max-w-[85%] bg-accent-copper text-white rounded-2xl rounded-br-md px-4 py-2.5">
          Is BA117 to New York on time? I&apos;m 45 minutes from Heathrow.
        </p>
        <div className="flex items-center gap-2 text-xs text-text-muted pl-1">
          <span className="font-mono bg-white/70 border border-border-subtle rounded-md px-2 py-0.5">flight_status</span>
          <span className="font-mono bg-white/70 border border-border-subtle rounded-md px-2 py-0.5">should_i_leave_now</span>
        </div>
        <div className="max-w-[90%] bg-white/80 border border-border-subtle rounded-2xl rounded-bl-md px-4 py-3 text-text-primary space-y-2">
          <p>
            BA117 is <strong>on time</strong>: departs Terminal 5 at <strong>08:20</strong> from gate <strong>B43</strong>, landing JFK at 11:20 local.
          </p>
          <p>
            For an international flight with your 45-minute drive, <strong>leave by 05:05</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const highlights = tools.slice(0, 6);
  return (
    <>
      <section className="relative pt-14 md:pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-1.5 text-xs font-medium text-accent-copper">
              MCP server for AI assistants
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] text-text-primary">
              Live flight data
              <span className="gradient-text block mt-1">for your AI agent</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-xl mx-auto lg:mx-0">
              BoardAndGo gives ChatGPT, Claude, Gemini and Grok real-time flight status, gates, delays, live positions, airport boards and weather. Your agent asks; BoardAndGo answers with what the airline and airport actually reported.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link href="#connect" className="inline-flex items-center justify-center gap-2 bg-accent-copper text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-accent-copper/90 transition-colors glow-primary">
                Add to your agent
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/pricing" className="inline-flex items-center justify-center gap-2 bg-white/70 border border-border-subtle text-text-primary px-7 py-3.5 rounded-full font-semibold text-sm hover:border-accent-copper/40 transition-colors">
                See pricing from $1
              </Link>
            </div>
          </div>
          <ExampleChat />
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-6xl mx-auto px-5">
          <LogoStrip />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary">What your agent can do</h2>
            <p className="text-text-secondary mt-3">Nine tools your assistant calls on its own when you ask about a flight.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {highlights.map((t) => (
              <div key={t.name} className="glass-card rounded-2xl p-6">
                <p className="font-mono text-xs text-accent-copper mb-2">{t.name}</p>
                <h3 className="font-semibold text-text-primary mb-1.5">{t.title}</h3>
                <p className="text-sm text-text-secondary">{t.summary}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/features" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-copper hover:underline">
              See all nine tools
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary text-center mb-12">Three steps</h2>
          <ol className="grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 rounded-xl bg-accent-copper/10 text-accent-copper flex items-center justify-center">
                    <s.icon className="w-5 h-5" />
                  </span>
                  <span className="text-sm font-semibold text-text-muted">Step {i + 1}</span>
                </div>
                <h3 className="font-semibold text-text-primary mb-1">{s.title}</h3>
                <p className="text-sm text-text-secondary">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-5">
          <div className="glass-card rounded-3xl p-8 md:p-10 flex flex-col md:flex-row gap-6 items-start">
            <span className="w-12 h-12 shrink-0 rounded-2xl bg-accent-copper/10 text-accent-copper flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </span>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-2">No guessing</h2>
              <p className="text-text-secondary">
                If an airline hasn&apos;t published a gate, your agent is told it&apos;s unknown, not handed a plausible one. Scheduled, estimated and actual times are kept separate, and every answer says where it came from and how fresh it is.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Connect />

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary">Simple pricing</h2>
            <p className="text-text-secondary mt-3">No free tier, no surprises. Cancel any time.</p>
          </div>
          <Plans />
        </div>
      </section>
    </>
  );
}
