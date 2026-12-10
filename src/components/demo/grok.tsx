/* eslint-disable @next/next/no-img-element */
import { ArrowLeft, ArrowUp, Check, Clock, FolderClosed, MessageCircle, Paperclip, Plug, Plus, Search, X } from 'lucide-react';
import { Caret, Cursor, Spinner, fade, on, typed, type Key } from './engine';
import { BrowserFrame } from './frame';
import { AuthPopup, BagIcon, FlightCard, QUESTION, ANSWER, stream } from './shared';

const BG = '#0E0E0E';
const SIDE = '#141414';
const SURF = '#1C1C1C';
const INK = '#F4F4F4';
const MUTED = '#8C8C8C';
const LINE = '#2A2A2A';

const keys: Key[] = [
  [0, 760, 520],
  [900, 90, 180],
  [1500, 90, 180],
  [2000, 1160, 52],
  [2500, 1160, 52],
  [2700, 640, 182],
  [3900, 640, 182],
  [4100, 640, 254],
  [4500, 640, 254],
  [4800, 880, 532],
  [5300, 880, 532],
  [5800, 640, 370],
  [6400, 640, 370],
  [6800, 640, 445],
  [7400, 640, 445],
  [9500, 760, 310],
  [9900, 760, 310],
  [11300, 1112, 310],
  [11900, 1112, 310],
  [12800, 1200, 640],
];
const clicks = [1300, 2300, 2800, 4300, 5000, 6200, 7100, 9700, 11700];

const nav = [
  { icon: Search, label: 'Search' },
  { icon: MessageCircle, label: 'Chat' },
  { icon: Plug, label: 'Connectors' },
  { icon: FolderClosed, label: 'Projects' },
  { icon: Clock, label: 'History' },
];

function Sidebar({ t }: { t: number }) {
  const conn = on(t, 1300, 9400);
  return (
    <aside className="absolute left-0 top-0 bottom-0 w-[240px] px-3 pt-4" style={{ background: SIDE, borderRight: `1px solid ${LINE}` }}>
      <div className="flex items-center gap-2 px-2 h-10 mb-6">
        <img src="/logos/grok.svg" alt="" className="w-6 h-6 invert" />
        <span className="text-[18px] font-semibold" style={{ color: INK }}>
          Grok
        </span>
      </div>
      {nav.map(({ icon: Icon, label }) => (
        <div key={label} className="h-10 px-3 rounded-full flex items-center gap-3 text-[14px]" style={{ color: label === 'Connectors' && conn ? INK : '#C8C8C8', background: label === 'Connectors' && conn ? SURF : 'transparent' }}>
          <Icon className="w-[18px] h-[18px]" />
          {label}
        </div>
      ))}
    </aside>
  );
}

function Composer({ t, y, children, active }: { t: number; y: number; children: React.ReactNode; active: boolean }) {
  return (
    <div className="absolute left-[380px] w-[760px] h-[60px] rounded-full px-5 flex items-center gap-3" style={{ top: y, background: SURF, border: `1px solid ${LINE}` }}>
      <Paperclip className="w-5 h-5 shrink-0" style={{ color: MUTED }} />
      <div className="flex-1 text-[16px] truncate" style={{ color: INK }}>
        {children}
      </div>
      <span className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: active ? INK : '#3A3A3A', transform: `scale(${on(t, 11700, 11850) ? 0.9 : 1})` }}>
        <ArrowUp className="w-5 h-5" style={{ color: active ? BG : MUTED }} />
      </span>
    </div>
  );
}

export function GrokScene({ t }: { t: number }) {
  const page = on(t, 1400, 9400);
  const modal = on(t, 2400, 8000);
  const query = typed('BoardAndGo', t, 3000, 800);
  const detail = t >= 4400;
  const connected = t >= 8000;
  const sent = t >= 11800;
  const q = typed(QUESTION, t, 9900, 1400);

  return (
    <BrowserFrame url={page ? 'grok.com/connectors' : 'grok.com'} dark>
      <div className="absolute inset-0" style={{ background: BG }}>
        <Sidebar t={t} />

        {!page && !sent && (
          <>
            <div className="absolute left-[240px] right-0 top-[150px] flex items-center justify-center gap-3">
              <img src="/logos/grok.svg" alt="" className="w-12 h-12 invert" />
              <span className="text-[48px] font-semibold" style={{ color: INK, letterSpacing: '-0.03em' }}>
                Grok
              </span>
            </div>
            <Composer t={t} y={280} active={t >= 9900}>
              {t >= 9700 ? (
                <>
                  {q}
                  <Caret t={t} color={INK} />
                </>
              ) : (
                <span style={{ color: MUTED }}>What do you want to know?</span>
              )}
            </Composer>
          </>
        )}

        {page && (
          <div className="absolute left-[240px] right-0 top-0 bottom-0 px-12 pt-8" style={{ opacity: fade(t, 1400, 9400) }}>
            <div className="flex items-center justify-between">
              <h2 className="text-[24px] font-semibold" style={{ color: INK }}>
                Connectors
              </h2>
              <span className="rounded-full px-4 h-9 flex items-center gap-1.5 text-[14px] font-semibold" style={{ background: INK, color: BG, transform: `scale(${on(t, 2300, 2450) ? 0.95 : 1})` }}>
                <Plus className="w-4 h-4" /> New Connector
              </span>
            </div>
            <p className="mt-2 text-[14px]" style={{ color: MUTED }}>
              Give Grok access to your apps and data.
            </p>
            {connected ? (
              <div className="mt-8 rounded-2xl border p-4 flex items-center gap-4" style={{ borderColor: LINE, background: SURF, opacity: fade(t, 8000) }}>
                <BagIcon size={44} />
                <span className="flex-1">
                  <span className="block text-[15px] font-semibold" style={{ color: INK }}>
                    BoardAndGo
                  </span>
                  <span className="flex items-center gap-1.5 text-[13px] text-[#4ADE80]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" /> Connected
                  </span>
                </span>
                <span className="rounded-full px-4 py-2 text-[13px] border" style={{ borderColor: LINE, color: INK }}>
                  Disconnect
                </span>
              </div>
            ) : (
              <div className="mt-8 rounded-2xl border border-dashed h-[160px] flex items-center justify-center text-[14px]" style={{ borderColor: LINE, color: MUTED }}>
                No connectors yet
              </div>
            )}
          </div>
        )}

        {modal && (
          <div className="absolute inset-0 z-30" style={{ background: `rgba(0,0,0,${0.6 * fade(t, 2400, 8000)})` }}>
            <div className="absolute left-[320px] top-[90px] w-[640px] h-[490px] rounded-3xl overflow-hidden" style={{ background: SIDE, border: `1px solid ${LINE}`, opacity: fade(t, 2400, 8000) }}>
              <div className="h-[60px] px-6 flex items-center justify-between">
                <span className="flex items-center gap-2 text-[17px] font-semibold" style={{ color: INK }}>
                  {detail && <ArrowLeft className="w-4 h-4" style={{ color: MUTED }} />}
                  New Connector
                </span>
                <X className="w-5 h-5" style={{ color: MUTED }} />
              </div>
              {!detail ? (
                <div className="px-6">
                  <div className="h-11 rounded-full px-4 flex items-center gap-2" style={{ background: SURF, border: `1px solid ${t >= 2800 ? '#555' : LINE}` }}>
                    <Search className="w-4 h-4" style={{ color: MUTED }} />
                    <span className="text-[15px]" style={{ color: query ? INK : MUTED }}>
                      {query || 'Search connectors'}
                      {on(t, 2800, 4300) && <Caret t={t} color={INK} />}
                    </span>
                  </div>
                  <div className="mt-3 space-y-1">
                    {t < 3900 ? (
                      ['Mail', 'Calendar', 'Drive', 'Notes', 'Custom'].map((n) => (
                        <div key={n} className="h-14 px-3 rounded-xl flex items-center gap-3" style={{ opacity: query ? 0.35 : 1 }}>
                          <span className="w-9 h-9 rounded-lg" style={{ background: SURF }} />
                          <span className="text-[15px]" style={{ color: INK }}>
                            {n}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="h-14 px-3 rounded-xl flex items-center gap-3" style={{ background: on(t, 4100, 4400) ? SURF : 'transparent', opacity: fade(t, 3900) }}>
                        <BagIcon size={36} rounded={9} />
                        <span>
                          <span className="block text-[15px] font-medium" style={{ color: INK }}>
                            BoardAndGo
                          </span>
                          <span className="block text-[12px]" style={{ color: MUTED }}>
                            Live flight status, gates and delays
                          </span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="px-6 relative h-[430px]" style={{ opacity: fade(t, 4400) }}>
                  <div className="flex items-center gap-4 mt-2">
                    <BagIcon size={56} rounded={14} />
                    <div>
                      <p className="text-[20px] font-semibold" style={{ color: INK }}>
                        BoardAndGo
                      </p>
                      <p className="text-[13px]" style={{ color: MUTED }}>
                        Travel
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-[15px] leading-relaxed" style={{ color: '#D4D4D4' }}>
                    Live flight status, terminals, gates, delays and baggage belts for any flight, plus when to leave for the airport.
                  </p>
                  <span className="absolute right-6 bottom-6 rounded-full px-6 h-10 flex items-center text-[14px] font-semibold" style={{ background: INK, color: BG, transform: `scale(${on(t, 5000, 5150) ? 0.95 : 1})` }}>
                    Connect
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {sent && (
          <div className="absolute left-[380px] w-[760px] top-[28px] space-y-5" style={{ color: INK }}>
            <div className="flex justify-end">
              <p className="max-w-[540px] rounded-3xl px-5 py-3 text-[15px]" style={{ background: '#262626' }}>
                {QUESTION}
              </p>
            </div>
            {t >= 12000 && (
              <p className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px]" style={{ background: SURF, color: MUTED }}>
                <BagIcon size={18} rounded={5} /> {t < 12900 ? 'Using BoardAndGo' : 'Used BoardAndGo'}
                {t < 12900 ? <Spinner t={t} color={MUTED} size={12} /> : <Check className="w-3.5 h-3.5 text-[#4ADE80]" />}
              </p>
            )}
            {t >= 13000 && (
              <div className="space-y-4 text-[16px] leading-relaxed">
                <p>{stream(ANSWER, t, 13000, 1300)}</p>
                <FlightCard t={t} start={14300} bg={SURF} border={LINE} text={INK} muted={MUTED} />
              </div>
            )}
          </div>
        )}
        {sent && (
          <Composer t={t} y={596} active={false}>
            <span style={{ color: MUTED }}>What do you want to know?</span>
          </Composer>
        )}

        <AuthPopup t={t} assistant="Grok" start={5200} planAt={6200} allowAt={7100} end={8000} />
        <Cursor keys={keys} clicks={clicks} t={t} dark />
      </div>
    </BrowserFrame>
  );
}
