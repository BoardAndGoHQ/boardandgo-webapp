import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { contact } from '@/content/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'BoardAndGo builds flight intelligence for AI agents.',
};

const beliefs = [
  { title: 'Travel help is moving into assistants', text: 'People already ask ChatGPT and Claude about their trips. Those assistants need live, trustworthy flight data to answer well. BoardAndGo is that data layer.' },
  { title: 'Accuracy over confidence', text: 'An agent that guesses a gate is worse than one that says it does not know. We pass on exactly what airlines, airports and receivers report, and label the gaps.' },
  { title: 'Meet travellers where they are', text: 'Today that is ChatGPT, Claude, Gemini and Grok. Next it is WhatsApp and Telegram, so the same answers reach you in the apps you already use.' },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-16 md:pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-5 text-center space-y-5">
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary leading-tight">
            Flight intelligence
            <span className="gradient-text block mt-1">for the agent era</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            BoardAndGo started as a flight-tracking app. We rebuilt it as infrastructure: one connector that lets any AI assistant answer flight questions with live data.
          </p>
        </div>
      </section>
      <section className="pb-16">
        <div className="max-w-5xl mx-auto px-5 grid md:grid-cols-3 gap-5">
          {beliefs.map((b) => (
            <div key={b.title} className="glass-card rounded-2xl p-6">
              <h2 className="font-semibold text-text-primary mb-2">{b.title}</h2>
              <p className="text-sm text-text-secondary">{b.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-5">
          <div className="glass-card rounded-3xl p-8 md:p-10 text-center space-y-4">
            <h2 className="text-2xl font-bold text-text-primary">Get in touch</h2>
            <p className="text-text-secondary">Partnerships, integrations, press or support.</p>
            <a href={`mailto:${contact.general}`} className="inline-block text-lg font-semibold text-accent-copper hover:underline">
              {contact.general}
            </a>
            <div>
              <Link href="/#connect" className="inline-flex items-center gap-2 mt-2 bg-accent-copper text-white px-7 py-3 rounded-full font-semibold text-sm hover:bg-accent-copper/90 transition-colors">
                Add BoardAndGo to your agent
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
