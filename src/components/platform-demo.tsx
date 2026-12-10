'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { SCENES, type PlatformId } from './demo/scenes';
import { DURATION, H, W } from './demo/frame';

const TABS: { id: PlatformId; name: string; logo: string }[] = [
  { id: 'chatgpt', name: 'ChatGPT', logo: '/logos/openai.svg' },
  { id: 'claude', name: 'Claude', logo: '/logos/claude.svg' },
  { id: 'gemini', name: 'Gemini', logo: '/logos/gemini.svg' },
  { id: 'grok', name: 'Grok', logo: '/logos/grok.svg' },
];

const motionQuery = '(prefers-reduced-motion: reduce)';
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(motionQuery);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

export function PlatformDemo() {
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(motionQuery).matches, () => false);
  const [idx, setIdx] = useState(0);
  const [t, setT] = useState(0);
  const [scale, setScale] = useState(0.7);
  const box = useRef<HTMLDivElement>(null);
  const visible = useRef(true);
  const startRef = useRef(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    let last = 0;
    startRef.current = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible.current) {
        startRef.current += now - (last || now);
        last = now;
        return;
      }
      if (now - last < 33) return;
      last = now;
      const elapsed = now - startRef.current;
      if (elapsed >= DURATION) {
        setIdx((i) => (i + 1) % TABS.length);
        return;
      }
      setT(elapsed);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [idx, reduced]);

  const Scene = SCENES[TABS[idx].id];
  const shownT = reduced ? DURATION - 1 : t;

  return (
    <div className="w-full">
      <div role="tablist" aria-label="Choose an assistant" className="flex flex-wrap justify-center gap-2 mb-6">
        {TABS.map((tab, i) => {
          const active = i === idx;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active}
              onClick={() => {
                setT(0);
                setIdx(i);
              }}
              className={`relative overflow-hidden flex items-center gap-2 rounded-full px-4 h-10 text-sm font-medium border transition-colors ${
                active ? 'bg-white border-black/15 text-text-primary shadow-sm' : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              <Image src={tab.logo} alt="" width={18} height={18} />
              {tab.name}
              {active && !reduced && <span className="absolute left-0 bottom-0 h-[2px] bg-accent-copper" style={{ width: `${(shownT / DURATION) * 100}%` }} />}
            </button>
          );
        })}
      </div>
      <div ref={box} className="w-full rounded-[18px] overflow-hidden border border-black/10 shadow-[0_30px_80px_-20px_rgba(17,17,16,0.35)] bg-white" style={{ height: H * scale }}>
        <div style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'top left' }} aria-label={`How to add BoardAndGo in ${TABS[idx].name}`} role="img">
          <Scene t={shownT} />
        </div>
      </div>
    </div>
  );
}
