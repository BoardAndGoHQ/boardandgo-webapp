'use client';

import { useState, useRef } from 'react';
import { Check, ArrowRight, HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import AgentButtons from '@/components/agent-buttons';
import { plans, type Plan } from '@/data/agents';

/* ── Pricing Card ── */
const PricingCard = ({
  plan,
  isPopular,
  index,
}: {
  plan: Plan;
  isPopular: boolean;
  index: number;
}) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      className={`relative glass-card rounded-2xl p-7 md:p-8 overflow-visible group hover:scale-[1.02] transition-all duration-300 animate-fade-up ${
        isPopular ? 'ring-2 ring-accent-copper shadow-lg' : ''
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* Cursor glow */}
      <div
        className="absolute pointer-events-none bg-accent-copper opacity-0 group-hover:opacity-15 blur-[100px] w-50 h-50 -translate-x-1/2 -translate-y-1/2 transition-opacity rounded-full"
        style={{ left: pos.x, top: pos.y, transition: hovering ? 'none' : 'opacity 300ms' }}
      />

      {isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
          <span className="inline-flex items-center gap-1.5 bg-accent-copper text-white text-xs font-semibold px-4 py-1 rounded-full shadow-md">
            <Sparkles className="w-3 h-3" />
            Most Popular
          </span>
        </div>
      )}

      <div className="relative z-10 mt-2">
        {/* Header */}
        <div className="text-center mb-8">
          <h3 className="text-xl font-bold text-text-primary mb-1">{plan.name}</h3>
          <p className="text-text-muted text-sm mb-5">{plan.description}</p>
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold text-text-primary">${plan.price}</span>
            <span className="text-text-muted text-sm">/ month</span>
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-3.5 mb-8">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm">
              <div className="w-5 h-5 rounded-full bg-accent-copper/10 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3 text-accent-copper" />
              </div>
              <span className="text-text-secondary">{f}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#connect"
          className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all hover:scale-105 ${
            isPopular
              ? 'bg-accent-copper hover:bg-accent-copper/90 text-white glow-primary'
              : 'glass border border-border-subtle text-text-primary hover:border-accent-copper/30'
          }`}
        >
          Get Started
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

const faqs = [
  { q: 'Which assistants does BoardAndGo work with?', a: 'ChatGPT, Claude, Gemini and Grok. BoardAndGo connects as an MCP server, so your assistant can call it directly when you ask about a flight.' },
  { q: 'Is there a free plan?', a: 'No. Plans start at $1 a month.' },
  { q: 'Can I switch plans anytime?', a: 'Yes, you can upgrade or downgrade at any time. Changes take effect immediately.' },
  { q: 'Where does the data come from?', a: 'Schedules, gates and delays come from airline and airport sources, live positions from ADS-B receivers, and weather from NOAA. If a source has not reported something, your agent is told it is unknown rather than given a guess.' },
];

/* ── FAQ Item ── */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass-card rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-accent-copper/3 transition-colors"
      >
        <span className="font-semibold text-text-primary text-sm pr-4">{q}</span>
        <ChevronDown className={`w-4 h-4 text-text-muted transition-transform duration-300 shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div
        className="grid transition-all duration-300"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm text-text-secondary">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const heroRef = useScrollReveal<HTMLDivElement>();
  const faqRef = useScrollReveal<HTMLDivElement>();

  return (
    <div className="flex flex-col">
      {/* ═══ Hero ═══ */}
      <section className="relative pt-20 md:pt-28 pb-16 overflow-hidden">
        <div className="absolute top-20 left-1/3 w-100 h-100 rounded-full bg-accent-copper/5 blur-3xl pointer-events-none animate-drift" />

        <div ref={heroRef} className="scroll-reveal max-w-6xl mx-auto px-5 text-center space-y-6">
          <div className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-1.5 text-xs font-medium text-accent-copper">
            <Sparkles className="w-3.5 h-3.5" />
            Built for AI agents
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary leading-tight">
            Flight Data
            <span className="gradient-text block mt-2">For Your AI Agent</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Plug BoardAndGo into the assistant you already use. Every plan includes live flight tracking and status.
          </p>
        </div>
      </section>

      {/* ═══ Cards ═══ */}
      <section className="py-12 md:py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <PricingCard key={plan.name} plan={plan} isPopular={i === 1} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Connect ═══ */}
      <section id="connect" className="py-12 md:py-20 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-5">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary">Add BoardAndGo to your agent</h2>
            <p className="text-text-secondary mt-3">Pick your assistant, sign in, and choose a plan.</p>
          </div>
          <AgentButtons />
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="py-16 md:py-24 bg-bg-secondary/50">
        <div ref={faqRef} className="scroll-reveal max-w-3xl mx-auto px-5">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-accent-copper/10 text-accent-copper mb-4">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} {...faq} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
