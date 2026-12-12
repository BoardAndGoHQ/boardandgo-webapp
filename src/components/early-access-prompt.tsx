import { ArrowRight } from 'lucide-react';
import { EarlyAccessLink } from '@/components/early-access-link';
import { earlyAccess } from '@/content/site';

export function EarlyAccessPrompt() {
  return (
    <div className="mt-12 text-center">
      <p className="text-lg text-text-secondary">{earlyAccess.pricingBody}</p>
      <EarlyAccessLink className="mt-6 inline-flex items-center justify-center gap-2 bg-text-primary text-white px-6 h-12 rounded-full font-medium hover:bg-black transition-colors">
        {earlyAccess.cta} <ArrowRight className="w-4 h-4" />
      </EarlyAccessLink>
    </div>
  );
}
