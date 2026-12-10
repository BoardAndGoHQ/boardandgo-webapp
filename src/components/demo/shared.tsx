/* eslint-disable @next/next/no-img-element */
import { Check, Lock, Plane } from 'lucide-react';
import { fade, on } from './engine';

export const BAG_LOGO = '/logo.png';

export function BagIcon({ size = 40, rounded = 10, bg = '#FFFFFF' }: { size?: number; rounded?: number; bg?: string }) {
  return (
    <span className="inline-flex items-center justify-center shrink-0 overflow-hidden" style={{ width: size, height: size, borderRadius: rounded, background: bg, boxShadow: '0 0 0 1px rgba(0,0,0,0.08)' }}>
      <img src={BAG_LOGO} alt="" style={{ width: size * 0.92, height: 'auto' }} />
    </span>
  );
}

/** BoardAndGo's own sign-in window, shown over the assistant during the connect step. */
export function AuthPopup({ t, start, planAt, allowAt, end, assistant }: { t: number; start: number; planAt: number; allowAt: number; end: number; assistant: string }) {
  if (!on(t, start, end)) return null;
  const o = fade(t, start, end);
  const plan = t >= planAt ? 1 : -1;
  const allowPressed = on(t, allowAt, allowAt + 160);
  const done = t >= allowAt + 260;
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center" style={{ background: `rgba(0,0,0,${0.32 * o})` }}>
      <div className="w-[440px] rounded-[14px] overflow-hidden bg-white text-[#111110] shadow-[0_30px_80px_rgba(0,0,0,0.35)]" style={{ opacity: o, transform: `translateY(${(1 - o) * 14}px)` }}>
        <div className="h-9 flex items-center gap-2 px-3 bg-[#F1F1EF] border-b border-black/5 text-[12px] text-[#6B6A65]">
          <span className="flex gap-1.5">
            <i className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <i className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <i className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          </span>
          <span className="mx-auto flex items-center gap-1.5 bg-white rounded-md px-3 py-0.5 border border-black/5">
            <Lock className="w-3 h-3" /> auth.boardandgo.com
          </span>
          <span className="w-10" />
        </div>
        <div className="p-7">
          {!done ? (
            <>
              <div className="flex items-center gap-3 mb-5">
                <BagIcon size={44} />
                <div>
                  <p className="text-[17px] font-semibold leading-tight">Sign in to BoardAndGo</p>
                  <p className="text-[13px] text-[#6B6A65]">{assistant} wants to look up flights for you</p>
                </div>
              </div>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#8A8780] mb-2">Choose a plan</p>
              <div className="grid grid-cols-3 gap-2 mb-5">
                {[
                  ['Starter', '$1'],
                  ['Pro', '$5'],
                  ['Business', '$10'],
                ].map(([n, p], i) => {
                  const sel = plan === 1 && i === 1;
                  return (
                    <div key={n} className="rounded-xl border p-3 text-center transition-colors" style={{ borderColor: sel ? '#B4501A' : 'rgba(0,0,0,0.1)', background: sel ? 'rgba(180,80,26,0.07)' : '#fff' }}>
                      <p className="text-[12px] text-[#6B6A65]">{n}</p>
                      <p className="text-[18px] font-semibold" style={{ color: sel ? '#B4501A' : '#111110' }}>
                        {p}
                        <span className="text-[11px] font-normal text-[#8A8780]">/mo</span>
                      </p>
                    </div>
                  );
                })}
              </div>
              <div className="rounded-full text-center text-white text-[14px] font-semibold py-3" style={{ background: '#B4501A', transform: `scale(${allowPressed ? 0.97 : 1})` }}>
                Allow access
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center py-6">
              <span className="w-12 h-12 rounded-full bg-[#16A34A] text-white flex items-center justify-center mb-3">
                <Check className="w-6 h-6" />
              </span>
              <p className="text-[16px] font-semibold">You&apos;re connected</p>
              <p className="text-[13px] text-[#6B6A65]">Returning to {assistant}…</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** The flight answer card, themed per assistant. */
export function FlightCard({ t, start, bg, border, text, muted }: { t: number; start: number; bg: string; border: string; text: string; muted: string }) {
  const o = fade(t, start);
  return (
    <div className="rounded-2xl border p-4 w-[440px]" style={{ background: bg, borderColor: border, color: text, opacity: o, transform: `translateY(${(1 - o) * 8}px)` }}>
      <div className="flex items-center justify-between mb-3">
        <span className="flex items-center gap-2 text-[13px] font-semibold">
          <BagIcon size={22} rounded={6} /> BA117 · British Airways
        </span>
        <span className="text-[12px] font-semibold rounded-full px-2.5 py-0.5 bg-[#16A34A]/15 text-[#16A34A]">On time</span>
      </div>
      <div className="flex items-center gap-4">
        <div>
          <p className="text-[26px] font-semibold leading-none">08:20</p>
          <p className="text-[12px] mt-1" style={{ color: muted }}>London LHR · T5</p>
        </div>
        <div className="flex-1 flex items-center gap-2" style={{ color: muted }}>
          <span className="flex-1 border-t border-dashed" style={{ borderColor: border }} />
          <Plane className="w-4 h-4" />
          <span className="flex-1 border-t border-dashed" style={{ borderColor: border }} />
        </div>
        <div className="text-right">
          <p className="text-[26px] font-semibold leading-none">11:20</p>
          <p className="text-[12px] mt-1" style={{ color: muted }}>New York JFK · T8</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 mt-4 text-[12px]">
        {[
          ['Gate', 'B43'],
          ['Boarding', '07:35'],
          ['Leave by', '05:05'],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg px-2.5 py-2" style={{ background: 'rgba(127,127,127,0.08)' }}>
            <p style={{ color: muted }}>{k}</p>
            <p className="text-[14px] font-semibold">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export const QUESTION = 'Is BA117 to New York on time? I’m 45 min from Heathrow.';
export const ANSWER = 'Yes, BA117 is on time. It leaves Terminal 5 at 08:20 from gate B43. With a 45-minute drive, leave by 05:05.';

/** Reveal text word by word, like a streamed reply. */
export function stream(text: string, t: number, start: number, dur: number) {
  const words = text.split(' ');
  const n = Math.round(Math.min(1, Math.max(0, (t - start) / dur)) * words.length);
  return words.slice(0, n).join(' ');
}
