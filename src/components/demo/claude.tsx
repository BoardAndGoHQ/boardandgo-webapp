/* eslint-disable @next/next/no-img-element */
import { ArrowLeft, ArrowUp, Check, ChevronRight, MessageSquare, Paperclip, Plus, Search, SquarePen, Camera, Telescope, Plug } from 'lucide-react';
import { Caret, Cursor, Spinner, fade, on, typed, type Key } from './engine';
import { BrowserFrame } from './frame';
import { AuthPopup, BagIcon, FlightCard, QUESTION, ANSWER, stream } from './shared';

const BG = '#FAF9F5';
const INK = '#141413';
const MUTED = '#87867F';
const LINE = '#E8E6DC';
const CLAY = '#D97757';

const keys: Key[] = [
  [0, 760, 520],
  [900, 344, 352],
  [1500, 344, 352],
  [1900, 420, 498],
  [2100, 420, 498],
  [2400, 700, 506],
  [2900, 700, 506],
  [3200, 992, 106],
  [3500, 992, 106],
  [3700, 640, 172],
  [4900, 640, 172],
  [5100, 450, 294],
  [5500, 450, 294],
  [6000, 958, 562],
  [6500, 958, 562],
  [7000, 640, 370],
  [7500, 640, 370],
  [7900, 640, 445],
  [8500, 640, 445],
  [9800, 672, 300],
  [10200, 672, 300],
  [11700, 1000, 352],
  [12300, 1000, 352],
  [13200, 1150, 640],
];
const clicks = [1300, 2500, 3300, 3600, 5300, 6200, 7300, 8100, 9900, 11900];

const menu = [
  { icon: Paperclip, label: 'Add files or photos' },
  { icon: Camera, label: 'Take a screenshot' },
  { icon: Plug, label: 'Connectors', more: true },
  { icon: Telescope, label: 'Research' },
];

function Rail() {
  return (
    <aside className="absolute left-0 top-0 bottom-0 w-16 flex flex-col items-center gap-5 pt-4" style={{ background: '#F5F4EE', borderRight: `1px solid ${LINE}` }}>
      <img src="/logos/claude.svg" alt="" className="w-7 h-7" />
      <SquarePen className="w-5 h-5 mt-2" style={{ color: INK }} />
      <MessageSquare className="w-5 h-5" style={{ color: MUTED }} />
      <span className="mt-auto mb-4 w-8 h-8 rounded-full text-[13px] font-semibold flex items-center justify-center text-white" style={{ background: '#5A5952' }}>
        J
      </span>
    </aside>
  );
}

function Composer({ t, y, children, sendActive }: { t: number; y: number; children: React.ReactNode; sendActive: boolean }) {
  return (
    <div className="absolute left-[312px] w-[720px] h-[120px] rounded-[20px] bg-white px-4 pt-4 pb-3 flex flex-col" style={{ top: y, border: `1px solid ${LINE}`, boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
      <div className="flex-1 text-[16px] px-1" style={{ color: INK }}>
        {children}
      </div>
      <div className="flex items-center justify-between">
        <span className="w-8 h-8 rounded-lg border flex items-center justify-center" style={{ borderColor: LINE, background: on(t, 1300, 2700) ? '#F0EEE6' : '#fff' }}>
          <Plus className="w-4 h-4" style={{ color: INK }} />
        </span>
        <span className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: sendActive ? CLAY : '#EBC4B5', transform: `scale(${on(t, 11900, 12050) ? 0.9 : 1})` }}>
          <ArrowUp className="w-4 h-4 text-white" />
        </span>
      </div>
    </div>
  );
}

export function ClaudeScene({ t }: { t: number }) {
  const chat = t >= 9700;
  const sent = t >= 12000;
  const modal = on(t, 2700, 9700);
  const browsing = t >= 3300;
  const query = typed('BoardAndGo', t, 3800, 900);
  const detail = t >= 5400;
  const connected = t >= 9000;
  const q = typed(QUESTION, t, 10100, 1500);

  return (
    <BrowserFrame url={modal ? 'claude.ai/customize/connectors' : 'claude.ai/new'}>
      <div className="absolute inset-0" style={{ background: BG }}>
        <Rail />

        {!sent && (
          <>
            <p className="absolute left-16 right-0 top-[176px] text-center text-[40px]" style={{ color: INK, fontFamily: 'var(--font-book), Georgia, serif' }}>
              <span style={{ color: CLAY }}>✻</span> Good evening, Jason
            </p>
            <Composer t={t} y={256} sendActive={chat && q.length > 0}>
              {chat && t >= 9900 ? (
                <>
                  {q}
                  <Caret t={t} color={INK} />
                </>
              ) : (
                <span style={{ color: MUTED }}>How can I help you today?</span>
              )}
            </Composer>
          </>
        )}

        {on(t, 1350, 2700) && (
          <div className="absolute left-[330px] top-[392px] w-[260px] rounded-xl bg-white py-1.5 border shadow-[0_10px_30px_rgba(0,0,0,0.1)]" style={{ borderColor: LINE, opacity: fade(t, 1350, 2700, 120) }}>
            {menu.map(({ icon: Icon, label, more }) => (
              <div key={label} className="h-10 mx-1.5 px-2.5 rounded-lg flex items-center gap-2.5 text-[14px]" style={{ color: INK, background: more && t >= 1900 ? '#F0EEE6' : 'transparent' }}>
                <Icon className="w-4 h-4" style={{ color: MUTED }} />
                <span className="flex-1">{label}</span>
                {more && <ChevronRight className="w-4 h-4" style={{ color: MUTED }} />}
              </div>
            ))}
          </div>
        )}
        {on(t, 2000, 2700) && (
          <div className="absolute left-[596px] top-[478px] w-[240px] rounded-xl bg-white py-1.5 border shadow-[0_10px_30px_rgba(0,0,0,0.1)]" style={{ borderColor: LINE, opacity: fade(t, 2000, 2700, 120) }}>
            <div className="h-10 mx-1.5 px-2.5 rounded-lg flex items-center text-[14px]" style={{ color: INK, background: t >= 2400 ? '#F0EEE6' : 'transparent' }}>
              Manage connectors
            </div>
          </div>
        )}

        {sent && (
          <div className="absolute left-[312px] w-[720px] top-[28px] space-y-5" style={{ color: INK }}>
            <div className="flex justify-end">
              <p className="max-w-[560px] rounded-2xl px-4 py-3 text-[15px]" style={{ background: '#F0EEE6' }}>
                {QUESTION}
              </p>
            </div>
            {t >= 12400 && (
              <div className="rounded-xl border px-3.5 py-2.5 flex items-center gap-2.5 text-[14px] w-[360px]" style={{ borderColor: LINE, background: '#fff', opacity: fade(t, 12400) }}>
                <BagIcon size={22} rounded={6} />
                <span className="flex-1">
                  <span className="font-medium">BoardAndGo</span> <span style={{ color: MUTED }}>· Get flight status</span>
                </span>
                {t < 13400 ? <Spinner t={t} color={MUTED} /> : <Check className="w-4 h-4 text-[#16A34A]" />}
              </div>
            )}
            {t >= 13500 && (
              <div className="space-y-4 text-[16px] leading-relaxed" style={{ fontFamily: 'var(--font-book), Georgia, serif', fontSize: 17 }}>
                <p>{stream(ANSWER, t, 13500, 1300)}</p>
                <div style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
                  <FlightCard t={t} start={14900} bg="#FFFFFF" border={LINE} text={INK} muted={MUTED} />
                </div>
              </div>
            )}
          </div>
        )}
        {sent && (
          <Composer t={t} y={548} sendActive={false}>
            <span style={{ color: MUTED }}>Reply to Claude…</span>
          </Composer>
        )}

        {modal && (
          <div className="absolute inset-0 z-30" style={{ background: `rgba(20,20,19,${0.3 * fade(t, 2700, 9700)})` }}>
            <div className="absolute left-[240px] top-[70px] w-[800px] h-[540px] rounded-2xl bg-white overflow-hidden" style={{ opacity: fade(t, 2700, 9700), border: `1px solid ${LINE}`, boxShadow: '0 30px 80px rgba(0,0,0,0.2)' }}>
              <div className="h-[72px] px-8 flex items-center justify-between border-b" style={{ borderColor: LINE }}>
                <span className="text-[20px] font-semibold" style={{ color: INK }}>
                  Connectors
                </span>
                <span className="w-8 h-8 rounded-lg border flex items-center justify-center" style={{ borderColor: LINE, background: on(t, 3300, 3500) ? '#F0EEE6' : '#fff' }}>
                  <Plus className="w-4 h-4" style={{ color: INK }} />
                </span>
              </div>
              {!browsing && (
                <div className="flex flex-col items-center justify-center h-[460px] text-center" style={{ color: MUTED }}>
                  <Plug className="w-8 h-8 mb-3" />
                  <p className="text-[15px]">No connectors yet</p>
                  <p className="text-[13px]">Browse the directory to add one.</p>
                </div>
              )}
              {browsing && !detail && (
                <div className="px-8 pt-6" style={{ opacity: fade(t, 3300) }}>
                  <div className="h-11 rounded-xl border px-4 flex items-center gap-2" style={{ borderColor: t >= 3600 ? INK : LINE }}>
                    <Search className="w-4 h-4" style={{ color: MUTED }} />
                    <span className="text-[15px]" style={{ color: query ? INK : MUTED }}>
                      {query || 'Search connectors'}
                      {on(t, 3600, 5000) && <Caret t={t} color={INK} />}
                    </span>
                  </div>
                  <div className="flex gap-2 mt-4 text-[13px]">
                    {['All', 'Travel', 'Productivity', 'Data', 'Design'].map((c, i) => (
                      <span key={c} className="rounded-full px-3 py-1 border" style={{ borderColor: LINE, background: i === 0 ? INK : '#fff', color: i === 0 ? '#fff' : INK }}>
                        {c}
                      </span>
                    ))}
                  </div>
                  {t < 4800 ? (
                    <div className="grid grid-cols-2 gap-3 mt-5" style={{ opacity: query ? 0.35 : 1 }}>
                      {['Calendar', 'Docs', 'Tickets', 'Design files'].map((n) => (
                        <div key={n} className="rounded-xl border p-4 flex items-center gap-3" style={{ borderColor: LINE }}>
                          <span className="w-10 h-10 rounded-lg" style={{ background: '#F0EEE6' }} />
                          <span className="text-[14px] font-medium" style={{ color: INK }}>
                            {n}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-5 w-[368px] rounded-xl border p-4 flex items-center gap-3" style={{ borderColor: on(t, 5100, 5400) ? INK : LINE, opacity: fade(t, 4800) }}>
                      <BagIcon size={44} />
                      <span>
                        <span className="block text-[15px] font-semibold" style={{ color: INK }}>
                          BoardAndGo
                        </span>
                        <span className="block text-[13px]" style={{ color: MUTED }}>
                          Live flight status and gates
                        </span>
                      </span>
                    </div>
                  )}
                </div>
              )}
              {detail && (
                <div className="px-8 pt-6 h-[468px] relative" style={{ opacity: fade(t, 5400) }}>
                  <ArrowLeft className="w-5 h-5 mb-4" style={{ color: MUTED }} />
                  <div className="flex items-center gap-4">
                    <BagIcon size={56} rounded={14} />
                    <div>
                      <p className="text-[22px] font-semibold" style={{ color: INK }}>
                        BoardAndGo
                      </p>
                      <p className="text-[14px]" style={{ color: MUTED }}>
                        Travel · Interactive
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-[15px] leading-relaxed max-w-[620px]" style={{ color: INK }}>
                    Ask Claude about any flight. BoardAndGo returns the live status, terminal, gate, delay and baggage belt, plus when to leave for the airport.
                  </p>
                  <ul className="mt-4 space-y-1.5 text-[14px]" style={{ color: MUTED }}>
                    <li>• Read flight status and live positions</li>
                    <li>• Read airport departure and arrival boards</li>
                  </ul>
                  <span
                    className="absolute right-8 bottom-6 rounded-lg px-5 py-2.5 text-[14px] font-semibold flex items-center gap-1.5"
                    style={{ background: connected ? '#E9F5EC' : INK, color: connected ? '#16A34A' : '#fff', transform: `scale(${on(t, 6200, 6350) ? 0.95 : 1})` }}
                  >
                    {connected ? (
                      <>
                        <Check className="w-4 h-4" /> Connected
                      </>
                    ) : (
                      'Connect'
                    )}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        <AuthPopup t={t} assistant="Claude" start={6300} planAt={7300} allowAt={8100} end={9000} />
        <Cursor keys={keys} clicks={clicks} t={t} />
      </div>
    </BrowserFrame>
  );
}
