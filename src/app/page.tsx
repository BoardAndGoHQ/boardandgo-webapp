import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Connect } from '@/components/connect';
import { EarlyAccessLink } from '@/components/early-access-link';
import { EarlyAccessPrompt } from '@/components/early-access-prompt';
import { Plans } from '@/components/plans';
import { PlatformDemo } from '@/components/platform-demo';
import { earlyAccess, platforms } from '@/content/site';

const examples = [
  { q: 'Is BA117 on time?', a: 'On time. Terminal 5, gate B43, departs 08:20.' },
  { q: 'When should I leave for the airport?', a: 'Leave by 05:05. That covers your drive, bag drop and security for an international flight.' },
  { q: 'What’s landing at JFK in the next hour?', a: '14 arrivals. Next is Delta 403 from Los Angeles at 10:42, Terminal 4.' },
  { q: 'Why is my flight delayed?', a: 'Fog at San Francisco. A ground delay is holding departures about 45 minutes.' },
];

const trust = [
  { title: 'Nothing made up', text: 'If an airline hasn’t published a gate, your AI agent says so. It never guesses.' },
  { title: 'Live, with sources', text: 'Every answer comes from airline, airport and radar data, with how fresh it is.' },
  { title: 'Times kept straight', text: 'Scheduled, estimated and actual times are never mixed up.' },
];

export default function HomePage() {
  return (
    <>
      <section className="pt-16 md:pt-24 pb-10">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-white pl-2 pr-4 h-9 text-sm text-text-secondary">
            <span className="flex -space-x-1.5">
              {platforms.map((p) => (
                <span key={p.id} className="w-6 h-6 rounded-full bg-white border border-border-subtle flex items-center justify-center">
                  <Image src={p.logo} alt="" width={14} height={14} />
                </span>
              ))}
            </span>
            Works in ChatGPT, Claude, Gemini and Grok
          </p>
          <h1 className="mt-8 text-5xl sm:text-6xl md:text-7xl font-semibold leading-[1.02] text-text-primary">
            Live flight answers,
            <br />
            <span className="gradient-text">right in your AI agent.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
            Ask about any flight and get the real gate, delay and the time you should leave. No apps to check, no tabs to juggle.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
            <EarlyAccessLink className="inline-flex items-center justify-center gap-2 bg-text-primary text-white px-6 h-12 rounded-full font-medium hover:bg-black transition-colors">
              {earlyAccess.cta} <ArrowRight className="w-4 h-4" />
            </EarlyAccessLink>
            <Link href="#connect" className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full font-medium text-text-primary border border-border-subtle bg-white hover:border-text-primary/30 transition-colors">
              Add to your AI agent <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/pricing" className="inline-flex items-center justify-center px-6 h-12 rounded-full font-medium text-text-primary border border-border-subtle bg-white hover:border-text-primary/30 transition-colors">
              Plans from $1
            </Link>
          </div>
          <p className="mt-4 text-sm text-text-secondary">{earlyAccess.heroNote}</p>
        </div>
      </section>

      <section className="pb-12">
        <div className="max-w-5xl mx-auto px-5">
          <PlatformDemo />
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-6xl mx-auto px-5">
          <div className="max-w-2xl mb-12">
            <h2 className="text-4xl md:text-5xl font-semibold text-text-primary">
              Just <span className="gradient-text">ask</span>
            </h2>
            <p className="text-lg text-text-secondary mt-4">Talk to your AI agent the way you would to a friend who works at the airport.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {examples.map((e) => (
              <div key={e.q} className="rounded-3xl bg-white border border-border-subtle p-6 space-y-4">
                <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-bg-secondary px-4 py-2.5 text-text-primary">{e.q}</p>
                <div className="flex gap-3 items-start">
                  <Image src="/logo.png" alt="" width={28} height={28} className="w-7 h-auto mt-0.5" />
                  <p className="text-text-primary leading-relaxed">{e.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Connect />

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-3 gap-10">
          {trust.map((t) => (
            <div key={t.title} className="border-t border-text-primary pt-5">
              <h3 className="text-lg font-semibold text-text-primary">{t.title}</h3>
              <p className="mt-2 text-text-secondary">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-6xl mx-auto px-5">
          <div className="max-w-2xl mb-12">
            <h2 className="text-4xl md:text-5xl font-semibold text-text-primary">
              Simple <span className="gradient-text">pricing</span>
            </h2>
            <p className="text-lg text-text-secondary mt-4">Cancel any time.</p>
          </div>
          <Plans />
          <EarlyAccessPrompt />
        </div>
      </section>
    </>
  );
}
