/* eslint-disable @next/next/no-img-element */
import { ArrowLeft, Check, History, Menu, Mic, Plus, Search, Settings, SlidersHorizontal, SquarePen, ArrowUp } from 'lucide-react';
import { Caret, Cursor, Spinner, fade, on, typed, type Key } from './engine';
import { BrowserFrame } from './frame';
import { AuthPopup, BagIcon, FlightCard, QUESTION, ANSWER, stream } from './shared';

const INK = '#1F1F1F';
const MUTED = '#5E5E5E';
const LINE = '#E3E3E3';
const BLUE = '#0B57D0';
const GRAD = 'linear-gradient(74deg, #4285F4 0%, #9B72CB 35%, #D96570 70%)';

const keys: Key[] = [
  [0, 700, 520],
  [900, 36, 640],
  [1500, 36, 640],
  [1800, 160, 528],
  [2300, 160, 528],
  [2600, 712, 172],
  [3900, 712, 172],
  [4300, 1016, 252],
  [4900, 1016, 252],
  [5500, 640, 370],
  [6000, 640, 370],
  [6500, 640, 445],
  [7000, 640, 445],
  [9700, 676, 312],
  [10200, 676, 312],
  [10400, 470, 424],
  [10800, 470, 424],
  [12100, 1016, 356],
  [12700, 1016, 356],
  [13500, 1160, 640],
];
const clicks = [1300, 2000, 2700, 4600, 5800, 6700, 9900, 10600, 12500];

const apps = ['Workspace', 'YouTube', 'Maps', 'Flights'];

function Rail({ t }: { t: number }) {
  return (
    <aside className="absolute left-0 top-0 bottom-0 w-[72px] flex flex-col items-center gap-6 pt-5" style={{ background: '#F0F4F9' }}>
      <Menu className="w-5 h-5" style={{ color: MUTED }} />
      <SquarePen className="w-5 h-5" style={{ color: MUTED }} />
      <History className="w-5 h-5" style={{ color: MUTED }} />
      <span className="mt-auto mb-[22px] w-10 h-10 rounded-full flex items-center justify-center" style={{ background: on(t, 1300, 2300) ? '#DDE3EA' : 'transparent' }}>
        <Settings className="w-5 h-5" style={{ color: MUTED }} />
      </span>
    </aside>
  );
}

function Composer({ t, y, children, active }: { t: number; y: number; children: React.ReactNode; active: boolean }) {
  return (
    <div className="absolute left-[300px] w-[752px] rounded-[28px] bg-white px-5 pt-4 pb-3" style={{ top: y, border: `1px solid ${LINE}`, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
      <div className="min-h-[30px] text-[16px] flex items-center flex-wrap" style={{ color: INK }}>
        {children}
      </div>
      <div className="flex items-center justify-between mt-3">
        <span className="flex items-center gap-4 text-[14px]" style={{ color: MUTED }}>
          <Plus className="w-5 h-5" />
          <span className="flex items-center gap-1.5">
            <SlidersHorizontal className="w-4 h-4" /> Tools
          </span>
        </span>
        {active ? (
          <span className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#D3E3FD', transform: `scale(${on(t, 12500, 12650) ? 0.9 : 1})` }}>
            <ArrowUp className="w-5 h-5" style={{ color: BLUE }} />
          </span>
        ) : (
          <Mic className="w-5 h-5" style={{ color: MUTED }} />
        )}
      </div>
    </div>
  );
}

function Toggle({ onState }: { onState: boolean }) {
  return (
    <span className="w-11 h-6 rounded-full relative inline-block" style={{ background: onState ? BLUE : '#C4C7C5' }}>
      <span className="absolute top-1 w-4 h-4 rounded-full bg-white" style={{ left: onState ? 24 : 4 }} />
    </span>
  );
}

export function GeminiScene({ t }: { t: number }) {
  const settings = on(t, 2200, 9600);
  const chat = t >= 9600;
  const sent = t >= 12600;
  const query = typed('BoardAndGo', t, 2900, 900);
  const connected = t >= 7600;
  const mention = t >= 10600;
  const q = typed(QUESTION, t, 10800, 1300);

  return (
    <BrowserFrame url={settings ? 'gemini.google.com/apps' : 'gemini.google.com/app'}>
      <div className="absolute inset-0 bg-white">
        <Rail t={t} />

        {!settings && !sent && (
          <>
            <p className="absolute left-[72px] right-0 top-[176px] text-center text-[44px] font-medium" style={{ letterSpacing: '-0.02em' }}>
              <span style={{ background: GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Hello, Jason</span>
            </p>
            <Composer t={t} y={264} active={chat && t >= 10100}>
              {chat && t >= 10100 ? (
                mention ? (
                  <>
                    <span className="rounded-md px-1.5 mr-1 font-medium" style={{ background: '#D3E3FD', color: BLUE }}>
                      @BoardAndGo
                    </span>
                    {q}
                    <Caret t={t} color={INK} />
                  </>
                ) : (
                  <>
                    @<Caret t={t} color={INK} />
                  </>
                )
              ) : (
                <span style={{ color: MUTED }}>Ask Gemini</span>
              )}
            </Composer>
          </>
        )}

        {on(t, 10200, 10700) && (
          <div className="absolute left-[300px] top-[392px] w-[320px] rounded-2xl bg-white p-2 border shadow-[0_8px_24px_rgba(0,0,0,0.12)]" style={{ borderColor: LINE, opacity: fade(t, 10200, 10700, 120) }}>
            <div className="flex items-center gap-3 px-3 py-2 rounded-xl" style={{ background: t >= 10500 ? '#E9EEF6' : 'transparent' }}>
              <BagIcon size={28} rounded={8} />
              <span className="text-[14px] font-medium" style={{ color: INK }}>
                BoardAndGo
              </span>
            </div>
          </div>
        )}

        {on(t, 1350, 2250) && (
          <div className="absolute left-[60px] top-[420px] w-[260px] rounded-2xl bg-white py-2 border shadow-[0_8px_24px_rgba(0,0,0,0.12)]" style={{ borderColor: LINE, opacity: fade(t, 1350, 2250, 120) }}>
            {['Activity', 'Saved info', 'Connected Apps', 'Theme', 'Help'].map((m) => (
              <div key={m} className="h-10 px-5 flex items-center text-[14px]" style={{ color: INK, background: m === 'Connected Apps' && t >= 1800 ? '#E9EEF6' : 'transparent' }}>
                {m}
              </div>
            ))}
          </div>
        )}

        {settings && (
          <div className="absolute left-[352px] w-[720px] top-0 bottom-0 pt-8" style={{ opacity: fade(t, 2200, 9600) }}>
            <div className="flex items-center gap-3">
              <ArrowLeft className="w-5 h-5" style={{ color: MUTED }} />
              <h2 className="text-[24px]" style={{ color: INK }}>
                Connected Apps
              </h2>
            </div>
            <p className="mt-2 text-[14px]" style={{ color: MUTED }}>
              Let Gemini use your apps to get things done.
            </p>
            <div className="mt-5 h-11 rounded-full px-4 flex items-center gap-2" style={{ background: '#F0F4F9' }}>
              <Search className="w-4 h-4" style={{ color: MUTED }} />
              <span className="text-[15px]" style={{ color: query ? INK : MUTED }}>
                {query || 'Search apps'}
                {on(t, 2700, 4100) && <Caret t={t} color={INK} />}
              </span>
            </div>
            <div className="mt-4">
              {t < 3900
                ? apps.map((a) => (
                    <div key={a} className="h-16 flex items-center gap-4 border-b" style={{ borderColor: LINE, opacity: query ? 0.35 : 1 }}>
                      <span className="w-9 h-9 rounded-full" style={{ background: '#F0F4F9' }} />
                      <span className="flex-1 text-[15px]" style={{ color: INK }}>
                        {a}
                      </span>
                      <Toggle onState={a === 'Workspace'} />
                    </div>
                  ))
                : (
                  <div className="h-16 flex items-center gap-4 border-b" style={{ borderColor: LINE, opacity: fade(t, 3900) }}>
                    <BagIcon size={36} rounded={18} />
                    <span className="flex-1">
                      <span className="block text-[15px] font-medium" style={{ color: INK }}>
                        BoardAndGo
                      </span>
                      <span className="block text-[13px]" style={{ color: MUTED }}>
                        {connected ? 'Connected' : 'Live flight status, gates and delays'}
                      </span>
                    </span>
                    {connected ? (
                      <Toggle onState />
                    ) : (
                      <span className="rounded-full px-4 py-2 text-[14px] font-medium" style={{ background: BLUE, color: '#fff', transform: `scale(${on(t, 4600, 4750) ? 0.95 : 1})` }}>
                        Connect
                      </span>
                    )}
                  </div>
                )}
            </div>
          </div>
        )}

        {sent && (
          <div className="absolute left-[300px] w-[752px] top-[28px] space-y-5" style={{ color: INK }}>
            <div className="flex justify-end">
              <p className="max-w-[540px] rounded-[20px] rounded-tr-md px-4 py-3 text-[15px]" style={{ background: '#E9EEF6' }}>
                <span style={{ color: BLUE }}>@BoardAndGo</span> {QUESTION}
              </p>
            </div>
            <div className="flex gap-4">
              <img src="/logos/gemini.svg" alt="" className="w-7 h-7 mt-0.5" />
              <div className="space-y-4 text-[16px] leading-relaxed">
                <p className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[13px]" style={{ borderColor: LINE, color: MUTED }}>
                  <BagIcon size={18} rounded={5} /> BoardAndGo {t < 13600 ? <Spinner t={t} color={MUTED} size={12} /> : <Check className="w-3.5 h-3.5 text-[#16A34A]" />}
                </p>
                {t >= 13700 && <p>{stream(ANSWER, t, 13700, 1300)}</p>}
                {t >= 15000 && <FlightCard t={t} start={15000} bg="#FFFFFF" border={LINE} text={INK} muted={MUTED} />}
              </div>
            </div>
          </div>
        )}
        {sent && (
          <Composer t={t} y={556} active={false}>
            <span style={{ color: MUTED }}>Ask Gemini</span>
          </Composer>
        )}

        <AuthPopup t={t} assistant="Gemini" start={4800} planAt={5800} allowAt={6700} end={7600} />
        <Cursor keys={keys} clicks={clicks} t={t} />
      </div>
    </BrowserFrame>
  );
}
