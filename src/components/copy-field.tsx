'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyField({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-stretch rounded-xl border border-border-subtle bg-white/70 overflow-hidden">
      <code aria-label={label} className="flex-1 min-w-0 px-4 py-3 text-sm font-mono text-text-primary truncate select-all">
        {value}
      </code>
      <button
        type="button"
        onClick={copy}
        className="shrink-0 inline-flex items-center gap-1.5 px-4 text-sm font-semibold text-white bg-accent-copper hover:bg-accent-copper/90 transition-colors"
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  );
}
