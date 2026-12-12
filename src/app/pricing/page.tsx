import type { Metadata } from 'next';
import { Plans } from '@/components/plans';
import { Connect } from '@/components/connect';
import { EarlyAccessPrompt } from '@/components/early-access-prompt';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'BoardAndGo plans for AI agents: Starter $1, Pro $5, Business $10 a month.',
};

const faqs = [
  { q: 'Which AI agents does BoardAndGo work with?', a: 'ChatGPT, Claude, Gemini and Grok, with WhatsApp and Telegram coming soon.' },
  { q: 'Can I switch plans?', a: 'Yes. Upgrade or downgrade at any time; the change takes effect immediately.' },
  { q: 'Can I cancel?', a: 'Yes, at any time. Your plan runs to the end of the period you paid for.' },
  { q: 'Is BoardAndGo a booking service?', a: 'No. BoardAndGo provides flight information to your agent. Always confirm critical details such as gates and departure times with your airline.' },
];

export default function PricingPage() {
  return (
    <>
      <section className="pt-16 md:pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-5 text-center space-y-5">
          <h1 className="text-5xl md:text-6xl font-semibold text-text-primary leading-[1.05]">
            Pricing
            <span className="gradient-text block">from $1 a month</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">Every plan includes live flight status and tracking. Pick more tools and higher limits as your agent does more.</p>
        </div>
      </section>
      <section className="pb-8">
        <div className="max-w-6xl mx-auto px-5">
          <Plans />
          <EarlyAccessPrompt />
        </div>
      </section>
      <Connect />
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-5">
          <h2 className="text-2xl md:text-3xl font-semibold text-text-primary text-center mb-8">Questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="glass-card rounded-xl p-5 group">
                <summary className="font-semibold text-text-primary text-sm cursor-pointer list-none flex justify-between items-center gap-4">
                  {f.q}
                  <span aria-hidden="true" className="text-text-muted transition-transform group-open:rotate-45 text-lg leading-none">+</span>
                </summary>
                <p className="text-sm text-text-secondary mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
