'use client';

import Image from 'next/image';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { Check, Search, Settings, Plus, Plane, Lock } from 'lucide-react';

// Stylised, animated walkthrough of adding BoardAndGo in each assistant.
// Not a screen capture: colours and layout only hint at each product.

type Theme = {
  id: 'chatgpt' | 'claude' | 'gemini' | 'grok';
  name: string;
  logo: string;
  menu: string;
  bg: string;
  panel: string;
  surface: string;
  border: string;
  text: string;
  muted: string;
  button: string;
  buttonText: string;
  userBubble: string;
  userText: string;
};

const THEMES: Theme[] = [
  { id: 'chatgpt', name: 'ChatGPT', logo: '/logos/openai.svg', menu: 'Apps', bg: '#FFFFFF', panel: '#F9F9F9', surface: '#F4F4F4', border: '#E5E5E5', text: '#0D0D0D', muted: '#8F8F8F', button: '#0D0D0D', buttonText: '#FFFFFF', userBubble: '#F4F4F4', userText: '#0D0D0D' },
  { id: 'claude', name: 'Claude', logo: '/logos/claude.svg', menu: 'Connectors', bg: '#FAF9F5', panel: '#F0EEE6', surface: '#FFFFFF', border: '#E5E1D6', text: '#3D3929', muted: '#8C8778', button: '#C96442', buttonText: '#FFFFFF', userBubble: '#F0EEE6', userText: '#3D3929' },
  { id: 'gemini', name: 'Gemini', logo: '/logos/gemini.svg', menu: 'Apps', bg: '#FFFFFF', panel: '#F0F4F9', surface: '#F0F4F9', border: '#DDE3EA', text: '#1F1F1F', muted: '#747775', button: '#0B57D0', buttonText: '#FFFFFF', userBubble: '#E9EEF6', userText: '#1F1F1F' },
  { id: 'grok', name: 'Grok', logo: '/logos/grok.svg', menu: 'Connectors', bg: '#0A0A0A', panel: '#141414', surface: '#1C1C1C', border: '#2A2A2A', text: '#F5F5F5', muted: '#8A8A8A', button: '#F5F5F5', buttonText: '#0A0A0A', userBubble: '#1F1F1F', userText: '#F5F5F5' },
];

// step: duration in ms
const STEPS = [900, 1500, 1100, 900, 1600, 900, 1300, 900, 3200];
// 0 settings  1 typing search  2 result  3 click connect  4 sign-in  5 connected
// 6 user asks  7 tool runs  8 answer

const QUERY = 'BoardAndGo';
const QUESTION = 'Is BA117 to New York on time?';

const motionQuery = '(prefers-reduced-motion: reduce)';
function subscribe(cb: () => void) {
  const m = window.matchMedia(motionQuery);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
}
function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(motionQuery).matches, () => false);
}

function Typed({ text, active, done, ms }: { text: string; active: boolean; done: boolean; ms: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    const per = Math.max(30, ms / (text.length + 2));
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= text.length) clearInterval(t);
    }, per);
    return () => clearInterval(t);
  }, [active, text, ms]);
  const shown = done ? text : active ? text.slice(0, n) : '';
  return <>{shown}</>;
}

function Cursor({ x, y, pressed, color }: { x: number; y: number; pressed: boolean; color: string }) {
  return (
    <div
      className="absolute z-20 pointer-events-none transition-all duration-700 ease-in-out"
      style={{ left: `${x}%`, top: `${y}%` }}
      aria-hidden
    >
      <svg width="18" height="18" viewBox="0 0 24 24" style={{ transform: pressed ? 'scale(0.85)' : 'scale(1)', transition: 'transform 150ms' }}>
        <path d="M4 2l16 10-7 1.5L9.5 21z" fill={color} stroke={color === '#FFFFFF' ? '#000' : '#fff'} strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function Window({ t, step, reduced }: { t: Theme; step: number; reduced: boolean }) {
  const view = step <= 3 ? 'directory' : step <= 5 ? 'auth' : 'chat';
  const cursor: Record<number, [number, number, boolean]> = {
    0: [12, 46, false],
    1: [55, 22, false],
    2: [80, 46, false],
    3: [80, 46, true],
    4: [62, 80, false],
    5: [62, 80, true],
    6: [70, 88, false],
    7: [70, 88, false],
    8: [92, 92, false],
  };
  const [cx, cy, pressed] = cursor[step];
  const dark = t.id === 'grok';

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/10" style={{ background: t.bg, color: t.text }}>
      {/* title bar */}
      <div className="flex items-center gap-2 px-4 h-9 border-b" style={{ borderColor: t.border, background: t.panel }}>
        <span className="flex gap-1.5">
          <i className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <i className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <i className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </span>
        <span className="mx-auto flex items-center gap-1.5 text-[11px] font-medium" style={{ color: t.muted }}>
          <Image src={t.logo} alt="" width={12} height={12} className={dark ? 'invert' : ''} />
          {t.name}
        </span>
        <span className="w-10" />
      </div>

      <div className="relative h-[340px] sm:h-[360px] flex text-[13px]">
        {/* sidebar */}
        <aside className="hidden sm:flex w-36 shrink-0 flex-col gap-1 p-3 border-r" style={{ borderColor: t.border, background: t.panel }}>
          <span className="flex items-center gap-2 px-2 py-1.5 text-xs font-semibold" style={{ color: t.muted }}>
            <Settings className="w-3.5 h-3.5" /> Settings
          </span>
          {['General', t.menu, 'Account'].map((item) => {
            const on = item === t.menu && view === 'directory';
            return (
              <span
                key={item}
                className="px-2 py-1.5 rounded-lg text-xs transition-colors"
                style={{ background: on ? t.surface : 'transparent', fontWeight: on ? 600 : 400, boxShadow: on && !dark ? '0 0 0 1px ' + t.border : undefined }}
              >
                {item}
              </span>
            );
          })}
        </aside>

        <div className="relative flex-1 min-w-0">
          {/* Directory */}
          <div className={`absolute inset-0 p-5 transition-all duration-500 ${view === 'directory' ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
            <p className="font-semibold text-base mb-3">{t.menu}</p>
            <div className="flex items-center gap-2 rounded-xl px-3 h-10 border" style={{ borderColor: step >= 1 ? t.button : t.border, background: t.surface }}>
              <Search className="w-4 h-4" style={{ color: t.muted }} />
              <span className="truncate">
                <Typed text={QUERY} active={step === 1} done={step > 1 || reduced} ms={STEPS[1]} />
                {step === 1 && <span className="inline-block w-px h-4 align-middle ml-px animate-pulse" style={{ background: t.text }} />}
              </span>
              {step < 1 && !reduced && <span style={{ color: t.muted }}>Search {t.menu.toLowerCase()}</span>}
            </div>
            <div
              className={`mt-4 flex items-center gap-3 rounded-xl p-3 border transition-all duration-500 ${step >= 2 || reduced ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
              style={{ borderColor: t.border, background: dark ? t.surface : '#FFFFFF' }}
            >
              <span className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0">
                <Image src="/logo.png" alt="" width={26} height={26} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">BoardAndGo</span>
                <span className="block text-xs truncate" style={{ color: t.muted }}>Live flight status, gates and delays</span>
              </span>
              <span
                className="shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-transform"
                style={{ background: t.button, color: t.buttonText, transform: step === 3 ? 'scale(0.94)' : 'scale(1)' }}
              >
                Connect
              </span>
            </div>
          </div>

          {/* Sign in */}
          <div className={`absolute inset-0 flex items-center justify-center p-5 transition-all duration-500 ${view === 'auth' ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} style={{ background: dark ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.18)' }}>
            <div className={`w-full max-w-[270px] rounded-2xl bg-white text-[#1A1D26] p-5 shadow-xl transition-all duration-500 ${view === 'auth' ? 'scale-100' : 'scale-95'}`}>
              {step < 5 ? (
                <>
                  <div className="flex items-center gap-2 mb-3">
                    <Image src="/logo.png" alt="" width={22} height={22} />
                    <span className="font-semibold">Sign in to BoardAndGo</span>
                  </div>
                  <p className="text-xs text-[#4B5563] mb-3 flex items-center gap-1.5">
                    <Lock className="w-3 h-3" /> {t.name} will be able to look up flights for you.
                  </p>
                  <div className="flex gap-1.5 mb-4 text-[11px] font-semibold">
                    {['$1', '$5', '$10'].map((p) => (
                      <span key={p} className={`flex-1 text-center rounded-lg py-1.5 border ${p === '$5' ? 'border-[#A0430A] bg-[#A0430A]/10 text-[#A0430A]' : 'border-black/10 text-[#4B5563]'}`}>
                        {p}/mo
                      </span>
                    ))}
                  </div>
                  <span className="block text-center rounded-full bg-[#A0430A] text-white text-xs font-semibold py-2">Allow</span>
                </>
              ) : (
                <div className="flex flex-col items-center text-center py-3">
                  <span className="w-10 h-10 rounded-full bg-[#16A34A] text-white flex items-center justify-center mb-2">
                    <Check className="w-5 h-5" />
                  </span>
                  <span className="font-semibold">BoardAndGo connected</span>
                </div>
              )}
            </div>
          </div>

          {/* Chat */}
          <div className={`absolute inset-0 flex flex-col p-4 transition-all duration-500 ${view === 'chat' ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className="flex-1 space-y-3 overflow-hidden">
              <p className={`ml-auto w-fit max-w-[85%] rounded-2xl px-3.5 py-2 transition-all duration-300 ${step >= 7 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`} style={{ background: t.userBubble, color: t.userText }}>
                {QUESTION}
              </p>
              <div className={`flex items-center gap-2 text-xs transition-opacity duration-300 ${step >= 7 ? 'opacity-100' : 'opacity-0'}`} style={{ color: t.muted }}>
                <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1" style={{ borderColor: t.border }}>
                  <Image src="/logo.png" alt="" width={12} height={12} />
                  BoardAndGo
                  {step === 7 ? <span className="w-3 h-3 rounded-full border-2 border-current border-t-transparent animate-spin" /> : <Check className="w-3 h-3" />}
                </span>
              </div>
              <div className={`max-w-[92%] space-y-2 leading-relaxed transition-all duration-500 ${step >= 8 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
                <p>
                  <strong>BA117 is on time.</strong> Departs Heathrow Terminal 5 at <strong>08:20</strong>, gate <strong>B43</strong>.
                </p>
                <div className="flex items-center gap-2 rounded-xl border p-2.5 text-xs" style={{ borderColor: t.border, background: t.surface }}>
                  <Plane className="w-4 h-4 shrink-0" style={{ color: '#A0430A' }} />
                  <span className="flex-1">LHR 08:20 → JFK 11:20</span>
                  <span className="rounded-full bg-[#16A34A]/15 text-[#16A34A] px-2 py-0.5 font-semibold">On time</span>
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-2xl border px-3 h-10" style={{ borderColor: t.border, background: t.surface }}>
              <Plus className="w-4 h-4" style={{ color: t.muted }} />
              <span className="flex-1 truncate" style={{ color: step === 6 ? t.text : t.muted }}>
                {step === 6 ? <Typed text={QUESTION} active done={false} ms={STEPS[6]} /> : 'Ask anything'}
              </span>
            </div>
          </div>
        </div>

        {!reduced && <Cursor x={cx} y={cy} pressed={pressed} color={dark ? '#FFFFFF' : '#111111'} />}
      </div>
    </div>
  );
}

export function PlatformDemo() {
  const reduced = useReducedMotion();
  const [platform, setPlatform] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => {
      if (step < STEPS.length - 1) setStep(step + 1);
      else {
        setStep(0);
        setPlatform((platform + 1) % THEMES.length);
      }
    }, STEPS[step]);
    return () => clearTimeout(t);
  }, [step, platform, reduced]);

  const theme = THEMES[platform];
  const shownStep = reduced ? STEPS.length - 1 : step;

  return (
    <div className="w-full max-w-xl mx-auto">
      <div role="tablist" aria-label="Choose an assistant" className="flex justify-center gap-1.5 mb-4">
        {THEMES.map((t, i) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={i === platform}
            onClick={() => {
              setPlatform(i);
              setStep(0);
            }}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${i === platform ? 'bg-white shadow-md text-text-primary' : 'text-text-muted hover:text-text-primary'}`}
          >
            <Image src={t.logo} alt="" width={14} height={14} />
            {t.name}
          </button>
        ))}
      </div>
      <Window key={theme.id} t={theme} step={shownStep} reduced={reduced} />
      <div className="mt-3 h-1 rounded-full bg-black/5 overflow-hidden" aria-hidden>
        <div
          className="h-full bg-accent-copper transition-all duration-500"
          style={{ width: `${((shownStep + 1) / STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
