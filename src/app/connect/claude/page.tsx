import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CopyButton } from '@/components/copy-button';
import { claudeConnect } from '@/content/site';

export const metadata: Metadata = {
  title: 'Add BoardAndGo to Claude',
  description: 'BoardAndGo is in the Claude plugin directory. Add it, connect, and ask Claude about any flight.',
  alternates: { canonical: claudeConnect.path },
  openGraph: {
    title: 'Add BoardAndGo to Claude | BoardAndGo',
    description: 'Live gates, delays and leave-by times, right in Claude.',
    url: claudeConnect.path,
  },
};

export default function ConnectClaudePage() {
  return (
    <section className="pt-16 md:pt-24 pb-24">
      <div className="max-w-2xl mx-auto px-5">
        <span className="w-16 h-16 rounded-2xl bg-white border border-border-subtle flex items-center justify-center">
          <Image src="/logos/claude.svg" alt="" width={34} height={34} />
        </span>
        <h1 className="mt-8 text-5xl md:text-6xl font-semibold leading-[1.05] text-text-primary">
          Add BoardAndGo to <span className="gradient-text">Claude</span>
        </h1>
        <p className="mt-6 text-lg text-text-secondary">
          BoardAndGo is in Claude&apos;s plugin directory. It takes about a minute.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={claudeConnect.openUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-text-primary text-white text-base font-medium hover:bg-black transition-colors"
          >
            Open Claude <ArrowUpRight className="w-4 h-4" />
          </a>
          <CopyButton text="BoardAndGo" label="Copy “BoardAndGo”" />
        </div>

        <ol className="mt-14 space-y-4">
          {claudeConnect.steps.map((step, i) => (
            <li key={step.title} className="flex gap-5 rounded-3xl bg-white border border-border-subtle p-6">
              <span className="shrink-0 w-9 h-9 rounded-full bg-bg-secondary flex items-center justify-center text-sm font-semibold text-text-primary">
                {i + 1}
              </span>
              <span>
                <span className="block text-lg font-semibold text-text-primary">{step.title}</span>
                <span className="mt-1 block text-text-secondary">{step.body}</span>
              </span>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-sm text-text-muted">
          Using ChatGPT, Gemini or Grok? Those are coming soon. <Link href="/early-access" className="underline underline-offset-4 hover:text-text-primary">Get early access</Link>.
        </p>
      </div>
    </section>
  );
}
