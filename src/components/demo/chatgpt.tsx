/* eslint-disable @next/next/no-img-element */
import { ArrowUp, Check, LayoutGrid, Mic, Plus, Search, SquarePen } from 'lucide-react';
import { Caret, Cursor, fade, on, typed, type Key } from './engine';
import { BrowserFrame } from './frame';
import { AuthPopup, BagIcon, FlightCard, QUESTION, ANSWER, stream } from './shared';

const INK = '#0D0D0D';
const MUTED = '#8F8F8F';
const LINE = '#E5E5E5';

const keys: Key[] = [
  [0, 700, 520],
  [900, 92, 154],
  [1500, 92, 154],
  [1800, 650, 158],
  [3300, 650, 158],
  [3700, 520, 246],
  [4200, 520, 246],
  [4800, 820, 449],
  [6200, 820, 449],
  [6900, 640, 370],
  [7300, 640, 370],
  [7800, 640, 445],
  [8400, 640, 445],
  [9900, 700, 548],
  [10300, 700, 548],
  [10500, 430, 498],
  [11000, 430, 498],
  [12500, 1176, 586],
  [13200, 1176, 586],
  [14000, 1210, 650],
];
const clicks = [1300, 2000, 4000, 5000, 5800, 7100, 8000, 10100, 10800, 12800];

const popular = ['Notes', 'Maps', 'Recipes', 'Music', 'Tasks', 'Weather'];

function Sidebar({ t }: { t: number }) {
  const pluginsActive = on(t, 1300, 9800);
  return (
    <aside className="absolute left-0 top-0 bottom-0 w-[260px] px-3 py-3" style={{ background: '#F9F9F9', borderRight: `1px solid ${LINE}` }}>
      <div className="flex items-center justify-between px-2 h-10 mb-3">
        <img src="/logos/openai.svg" alt="" className="w-6 h-6" />
        <SquarePen className="w-5 h-5" style={{ color: MUTED }} />
      </div>
      {[
        { icon: SquarePen, label: 'New chat', y: 0 },
        { icon: Search, label: 'Search chats', y: 1 },
        { icon: LayoutGrid, label: 'Plugins', y: 2 },
      ].map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-3 px-2.5 h-9 rounded-lg text-[14px]" style={{ background: label === 'Plugins' && pluginsActive ? '#ECECEC' : 'transparent', color: INK }}>
          <Icon className="w-[18px] h-[18px]" />
          {label}
        </div>
      ))}
      <p className="px-2.5 mt-6 mb-2 text-[12px]" style={{ color: MUTED }}>
        Chats
      </p>
      {['Weekend in Lisbon', 'Packing list', 'Hotel near JFK', 'Visa questions'].map((c) => (
        <div key={c} className="px-2.5 h-9 flex items-center text-[14px] rounded-lg" style={{ color: INK }}>
          {c}
        </div>
      ))}
    </aside>
  );
}

function Composer({ t, children, y }: { t: number; children: React.ReactNode; y: number }) {
  return (
    <div className="absolute left-[330px] w-[880px] rounded-[28px] bg-white px-4 py-3" style={{ top: y, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: `1px solid ${LINE}` }}>
      <div className="min-h-[28px] px-1 text-[16px] flex items-center flex-wrap" style={{ color: INK }}>
        {children}
      </div>
      <div className="flex items-center justify-between mt-2">
        <Plus className="w-5 h-5" style={{ color: INK }} />
        <span className="flex items-center gap-3">
          <Mic className="w-5 h-5" style={{ color: MUTED }} />
          <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: t >= 12000 ? INK : '#D9D9D9', transform: `scale(${on(t, 12800, 12950) ? 0.9 : 1})` }}>
            <ArrowUp className="w-5 h-5 text-white" />
          </span>
        </span>
      </div>
    </div>
  );
}

export function ChatGPTScene({ t }: { t: number }) {
  const home = t < 1400;
  const dir = on(t, 1400, 9900);
  const chat = t >= 9900;
  const query = typed('BoardAndGo', t, 2200, 1000);
  const modal = on(t, 4100, 9900);
  const installed = t >= 5200;
  const connected = t >= 9000;
  const sent = t >= 12900;
  const mention = t >= 10800;
  const q = typed(QUESTION, t, 11000, 1400);

  return (
    <BrowserFrame url={dir ? 'chatgpt.com/plugins' : 'chatgpt.com'}>
      <Sidebar t={t} />
      <div className="absolute left-[260px] right-0 top-0 bottom-0">
        {home && (
          <>
            <p className="absolute w-full text-center top-[210px] text-[28px] font-medium" style={{ color: INK }}>
              What can I help with?
            </p>
            <div className="absolute left-0 right-0">
              <div className="relative" style={{ left: -260 }}>
                <Composer t={t} y={270}>
                  <span style={{ color: MUTED }}>Ask anything</span>
                </Composer>
              </div>
            </div>
          </>
        )}

        {dir && (
          <div className="absolute inset-0 px-10 pt-8" style={{ opacity: fade(t, 1400) }}>
            <h2 className="text-[26px] font-semibold" style={{ color: INK }}>
              Plugins
            </h2>
            <div className="flex gap-6 mt-4 text-[14px] border-b" style={{ borderColor: LINE }}>
              {['Public', 'Your workspace', 'Personal', 'Installed'].map((tab, i) => (
                <span key={tab} className="pb-2.5" style={{ color: i === 0 ? INK : MUTED, borderBottom: i === 0 ? `2px solid ${INK}` : '2px solid transparent' }}>
                  {tab}
                </span>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 h-11 rounded-xl px-4 w-[700px]" style={{ background: '#F4F4F4', color: INK }}>
              <Search className="w-4 h-4" style={{ color: MUTED }} />
              {query ? (
                <span className="text-[15px]">
                  {query}
                  {on(t, 2000, 3600) && <Caret t={t} color={INK} />}
                </span>
              ) : (
                <span className="text-[15px]" style={{ color: MUTED }}>
                  Search plugins
                  {on(t, 2000, 2200) && <Caret t={t} color={INK} />}
                </span>
              )}
            </div>
            {t < 3300 ? (
              <>
                <p className="mt-7 mb-3 text-[15px] font-semibold" style={{ color: INK }}>
                  Popular
                </p>
                <div className="grid grid-cols-3 gap-3 w-[940px]" style={{ opacity: query ? 0.4 : 1 }}>
                  {popular.map((n) => (
                    <div key={n} className="flex items-center gap-3 rounded-2xl p-3.5 border" style={{ borderColor: LINE }}>
                      <span className="w-11 h-11 rounded-xl" style={{ background: '#EFEFEF' }} />
                      <span>
                        <span className="block text-[14px] font-semibold" style={{ color: INK }}>
                          {n}
                        </span>
                        <span className="block text-[12px]" style={{ color: MUTED }}>
                          Plugin
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="mt-7 flex items-center gap-3 rounded-2xl p-3.5 border w-[440px]" style={{ borderColor: LINE, opacity: fade(t, 3300), background: on(t, 3700, 4200) ? '#F7F7F7' : '#fff' }}>
                <BagIcon size={48} rounded={12} />
                <span>
                  <span className="flex items-center gap-1.5 text-[15px] font-semibold" style={{ color: INK }}>
                    BoardAndGo
                  </span>
                  <span className="block text-[13px]" style={{ color: MUTED }}>
                    Live flight status, gates and delays
                  </span>
                </span>
              </div>
            )}
          </div>
        )}

        {chat && (
          <div className="absolute inset-0" style={{ opacity: fade(t, 9900) }}>
            {sent && (
              <div className="absolute left-[150px] w-[700px] top-[30px] space-y-5">
                <div className="flex justify-end">
                  <p className="max-w-[520px] rounded-3xl px-5 py-3 text-[15px]" style={{ background: '#F4F4F4', color: INK }}>
                    <span className="font-semibold text-[#2563EB]">@BoardAndGo</span> {QUESTION}
                  </p>
                </div>
                {on(t, 13100, 14000) && (
                  <p className="flex items-center gap-2 text-[14px]" style={{ color: MUTED }}>
                    <BagIcon size={20} rounded={6} /> Using BoardAndGo…
                  </p>
                )}
                {t >= 14000 && (
                  <div className="space-y-4 text-[15px] leading-relaxed" style={{ color: INK }}>
                    <p className="flex items-center gap-2 text-[13px]" style={{ color: MUTED }}>
                      <BagIcon size={20} rounded={6} /> BoardAndGo
                    </p>
                    <p>{stream(ANSWER, t, 14000, 1300)}</p>
                    <FlightCard t={t} start={15300} bg="#FFFFFF" border={LINE} text={INK} muted={MUTED} />
                  </div>
                )}
              </div>
            )}
            <div className="relative" style={{ left: -260 }}>
              <Composer t={t} y={sent ? 560 : 520}>
                {sent ? (
                  <span style={{ color: MUTED }}>Ask anything</span>
                ) : mention ? (
                  <>
                    <span className="rounded-md px-1.5 mr-1 font-semibold text-[#2563EB]" style={{ background: '#EAF1FF' }}>
                      @BoardAndGo
                    </span>
                    {q}
                    <Caret t={t} color={INK} />
                  </>
                ) : t >= 10300 ? (
                  <>
                    @<Caret t={t} color={INK} />
                  </>
                ) : (
                  <span style={{ color: MUTED }}>Ask anything</span>
                )}
              </Composer>
            </div>
            {on(t, 10400, 10900) && (
              <div className="absolute left-[80px] top-[440px] w-[320px] rounded-2xl bg-white p-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)] border" style={{ borderColor: LINE, opacity: fade(t, 10400, 10900, 120) }}>
                <p className="px-2 py-1 text-[12px]" style={{ color: MUTED }}>
                  Plugins
                </p>
                <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg" style={{ background: '#F4F4F4' }}>
                  <BagIcon size={26} rounded={7} />
                  <span className="text-[14px] font-medium" style={{ color: INK }}>
                    BoardAndGo
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {modal && (
        <div className="absolute inset-0 z-30 flex items-center justify-center" style={{ background: `rgba(0,0,0,${0.35 * fade(t, 4100, 9900)})` }}>
          <div className="w-[560px] rounded-3xl bg-white p-8" style={{ opacity: fade(t, 4100, 9900), boxShadow: '0 24px 70px rgba(0,0,0,0.25)' }}>
            <div className="flex items-center gap-4">
              <BagIcon size={64} rounded={16} />
              <div>
                <p className="text-[22px] font-semibold" style={{ color: INK }}>
                  BoardAndGo
                </p>
                <p className="text-[14px]" style={{ color: MUTED }}>
                  Travel · by BoardAndGo
                </p>
              </div>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed" style={{ color: INK }}>
              Live flight status, gates, delays, airport boards and a leave-by time for any flight.
            </p>
            <div className="mt-4 rounded-xl border p-3 text-[13px]" style={{ borderColor: LINE, color: MUTED }}>
              Included apps: <span style={{ color: INK }}>BoardAndGo</span>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <span className="rounded-full px-5 py-2.5 text-[14px] font-medium border" style={{ borderColor: LINE, color: INK }}>
                Not now
              </span>
              <span
                className="rounded-full px-5 py-2.5 text-[14px] font-semibold flex items-center gap-1.5"
                style={{ background: connected ? '#ECECEC' : INK, color: connected ? INK : '#fff', transform: `scale(${on(t, 5000, 5150) || on(t, 5800, 5950) ? 0.95 : 1})` }}
              >
                {connected ? (
                  <>
                    <Check className="w-4 h-4" /> Connected
                  </>
                ) : installed ? (
                  'Connect'
                ) : (
                  'Install plugin'
                )}
              </span>
            </div>
          </div>
        </div>
      )}

      <AuthPopup t={t} assistant="ChatGPT" start={6000} planAt={7100} allowAt={8000} end={9000} />
      <Cursor keys={keys} clicks={clicks} t={t} />
    </BrowserFrame>
  );
}
