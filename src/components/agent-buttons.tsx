import { ArrowUpRight } from 'lucide-react';
import { agentPlatforms, type AgentPlatform } from '@/data/agents';

const badgeColors: Record<AgentPlatform['id'], string> = {
  chatgpt: 'bg-emerald-500/10 text-emerald-700',
  claude: 'bg-orange-500/10 text-orange-700',
  gemini: 'bg-sky-500/10 text-sky-700',
  grok: 'bg-neutral-900/10 text-neutral-900',
};

function AgentButton({ platform }: { platform: AgentPlatform }) {
  const live = Boolean(platform.href);
  const base = 'glass-card rounded-2xl p-5 flex items-center gap-4 transition-all duration-300';

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-lg font-bold ${badgeColors[platform.id]}`}
      >
        {platform.name.charAt(0)}
      </span>
      <span className="flex-1 min-w-0 text-left">
        <span className="block font-semibold text-text-primary">{platform.cta}</span>
        <span className="block text-sm text-text-muted">
          {live ? `${platform.vendor} ${platform.name}` : 'Coming soon'}
        </span>
      </span>
      {live && <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent-copper transition-colors" />}
    </>
  );

  if (!live) {
    return (
      <div className={`${base} opacity-60 cursor-not-allowed`} aria-disabled="true">
        {content}
      </div>
    );
  }

  return (
    <a
      href={platform.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} group hover:ring-2 hover:ring-accent-copper/40 hover:scale-[1.02]`}
    >
      {content}
    </a>
  );
}

export default function AgentButtons() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {agentPlatforms.map((p) => (
        <AgentButton key={p.id} platform={p} />
      ))}
    </div>
  );
}
