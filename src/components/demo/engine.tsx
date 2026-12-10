// Tiny timeline helpers: every scene is a pure function of time t (ms),
// so the same component can play live on the site or be rendered frame by frame.

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
export const prog = (t: number, start: number, dur: number) => clamp((t - start) / dur);
export const on = (t: number, a: number, b = Infinity) => t >= a && t < b;
export const fade = (t: number, a: number, b = Infinity, d = 220) => Math.min(prog(t, a, d), b === Infinity ? 1 : 1 - prog(t, b - d, d));
export const typed = (text: string, t: number, start: number, dur: number) => text.slice(0, Math.round(prog(t, start, dur) * text.length));

export type Key = [t: number, x: number, y: number];

export function cursorAt(keys: Key[], t: number): [number, number] {
  if (t <= keys[0][0]) return [keys[0][1], keys[0][2]];
  for (let i = 0; i < keys.length - 1; i++) {
    const [ta, xa, ya] = keys[i];
    const [tb, xb, yb] = keys[i + 1];
    if (t < tb) {
      const p = ease(clamp((t - ta) / (tb - ta)));
      return [xa + (xb - xa) * p, ya + (yb - ya) * p];
    }
  }
  const last = keys[keys.length - 1];
  return [last[1], last[2]];
}

export function Cursor({ keys, clicks, t, dark }: { keys: Key[]; clicks: number[]; t: number; dark?: boolean }) {
  const [x, y] = cursorAt(keys, t);
  const click = clicks.find((c) => t >= c && t < c + 380);
  const pressed = click !== undefined && t < click + 140;
  const ring = click !== undefined ? prog(t, click, 380) : 0;
  return (
    <div className="absolute z-50 pointer-events-none" style={{ left: x, top: y }} aria-hidden>
      {click !== undefined && (
        <span
          className="absolute rounded-full"
          style={{
            left: -18,
            top: -18,
            width: 36,
            height: 36,
            border: `2px solid ${dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.35)'}`,
            transform: `scale(${0.4 + ring})`,
            opacity: 1 - ring,
          }}
        />
      )}
      <svg width="22" height="22" viewBox="0 0 24 24" style={{ transform: `scale(${pressed ? 0.85 : 1})`, transformOrigin: '4px 2px', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.35))' }}>
        <path d="M4 2l15.5 9.6-6.9 1.4-3.6 6.9z" fill={dark ? '#FFFFFF' : '#111111'} stroke={dark ? '#111111' : '#FFFFFF'} strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function Caret({ t, color }: { t: number; color: string }) {
  return <span className="inline-block w-[2px] h-[1.1em] align-[-0.15em] ml-[1px]" style={{ background: color, opacity: Math.floor(t / 450) % 2 ? 0 : 1 }} />;
}

export function Spinner({ t, color, size = 16 }: { t: number; color: string; size?: number }) {
  return (
    <span
      className="inline-block rounded-full shrink-0"
      style={{ width: size, height: size, border: `2px solid ${color}`, borderTopColor: 'transparent', transform: `rotate(${(t * 0.6) % 360}deg)` }}
    />
  );
}
