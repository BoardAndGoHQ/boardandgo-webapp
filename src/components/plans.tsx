import Link from 'next/link';
import { Check } from 'lucide-react';
import { plans } from '@/content/site';

export function Plans() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {plans.map((plan, i) => {
        const popular = i === 1;
        return (
          <div key={plan.name} className={`rounded-3xl p-8 flex flex-col border ${popular ? 'bg-text-primary text-white border-text-primary' : 'bg-white border-border-subtle'}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              {popular && <span className="text-xs font-medium rounded-full px-2.5 py-1 bg-white/15">Most popular</span>}
            </div>
            <p className={`text-sm mt-1 ${popular ? 'text-white/60' : 'text-text-muted'}`}>{plan.description}</p>
            <p className="mt-8 flex items-baseline gap-1">
              <span className="text-5xl font-semibold tracking-tight">${plan.price}</span>
              <span className={`text-sm ${popular ? 'text-white/60' : 'text-text-muted'}`}>/month</span>
            </p>
            <ul className="mt-8 space-y-3 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <Check className={`w-4 h-4 mt-0.5 shrink-0 ${popular ? 'text-[#F0A06E]' : 'text-accent-copper'}`} />
                  <span className={popular ? 'text-white/85' : 'text-text-secondary'}>{f}</span>
                </li>
              ))}
            </ul>
            <Link href="/#connect" className={`mt-10 h-11 rounded-full inline-flex items-center justify-center text-sm font-medium transition-colors ${popular ? 'bg-white text-text-primary hover:bg-white/90' : 'bg-text-primary text-white hover:bg-black'}`}>
              Get {plan.name}
            </Link>
          </div>
        );
      })}
    </div>
  );
}
