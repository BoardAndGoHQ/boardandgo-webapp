import { Lock } from 'lucide-react';

export const W = 1280;
export const H = 720;
export const DURATION = 17000;

/** Browser window chrome around each assistant. */
export function BrowserFrame({ url, dark, children }: { url: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden" style={{ width: W, height: H, background: dark ? '#0E0E0E' : '#FFFFFF', fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
      <div className="h-10 flex items-center gap-3 px-4 border-b" style={{ background: dark ? '#1A1A1A' : '#EDEDEB', borderColor: dark ? '#262626' : '#DCDCD8' }}>
        <span className="flex gap-2">
          <i className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <i className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
          <i className="w-3 h-3 rounded-full bg-[#28C840]" />
        </span>
        <span className="mx-auto flex items-center gap-2 rounded-lg px-4 h-6 w-[420px] text-[12px]" style={{ background: dark ? '#262626' : '#FFFFFF', color: dark ? '#A3A3A3' : '#6B6A65' }}>
          <Lock className="w-3 h-3" />
          {url}
        </span>
        <span className="w-14" />
      </div>
      <div className="absolute left-0 right-0 bottom-0" style={{ top: 40 }}>
        {children}
      </div>
    </div>
  );
}
