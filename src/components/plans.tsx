import Link from 'next/link';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { plans } from '@/content/site';

export function Plans() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {plans.map((plan, i) => {
        const popular = i === 1;
        return (
          <div key={plan.name} className={`relative glass-card rounded-2xl p-7 md:p-8 flex flex-col ${popular ? 'ring-2 ring-accent-copper shadow-lg' : ''}`}>
            {popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 bg-accent-copper text-white text-xs font-semibold px-4 py-1 rounded-full shadow-md">
                <Sparkles className="w-3 h-3" />
                Most popular
              </span>
            )}
            <div className="text-center mb-7">
              <h3 className="text-xl font-bold text-text-primary">{plan.name}</h3>
              <p className="text-text-muted text-sm mt-1 mb-5">{plan.description}</p>
              <p className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-bold text-text-primary">${plan.price}</span>
                <span className="text-text-muted text-sm">/ month</span>
              </p>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <span className="w-5 h-5 rounded-full bg-accent-copper/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-accent-copper" />
                  </span>
                  <span className="text-text-secondary">{f}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/#connect"
              className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-colors ${
                popular ? 'bg-accent-copper hover:bg-accent-copper/90 text-white' : 'bg-white/70 border border-border-subtle text-text-primary hover:border-accent-copper/40'
              }`}
            >
              Get started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        );
      })}
    </div>
  );
}
