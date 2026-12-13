// BoardAndGo early-access signup endpoint (Cloudflare Worker).
// Stores signups in Neon Postgres over Neon's HTTP SQL API.
// Secrets (set on the Worker, never in this repo):
//   DATABASE_URL  connection string for the signup_writer role (SELECT, INSERT, UPDATE on signups only)
//   IP_SALT       random string used to hash client IPs for rate limiting

const ORIGINS = new Set(['https://www.boardandgo.com', 'https://boardandgo.com']);
const PLATFORMS = ['ChatGPT', 'Claude', 'Gemini', 'Grok', 'Other'];
const FLY = ['weekly', 'monthly', 'a few times a year', 'rarely'];
const PAY = ['yes', 'maybe', 'no'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY = 16 * 1024;
const PER_IP_PER_HOUR = 10;

function cors(origin) {
  const h = { 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' };
  if (origin && ORIGINS.has(origin)) h['Access-Control-Allow-Origin'] = origin;
  return h;
}

function reply(status, origin, body) {
  return new Response(body ? JSON.stringify(body) : null, {
    status,
    headers: { ...cors(origin), ...(body ? { 'Content-Type': 'application/json' } : {}) },
  });
}

function str(v, max) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export function validate(b) {
  if (!b || typeof b !== 'object' || Array.isArray(b)) return null;
  const email = str(b.email, 254).toLowerCase();
  if (!EMAIL.test(email)) return null;
  if (b.consent !== true) return null;
  if (!Array.isArray(b.platforms)) return null;
  const platforms = PLATFORMS.filter((p) => b.platforms.includes(p));
  if (platforms.length === 0) return null;
  if (!FLY.includes(b.flyFrequency) || !PAY.includes(b.wouldPay)) return null;
  if (typeof b.question === 'string' && b.question.trim().length > 2000) return null;
  const submitted = Date.parse(str(b.submittedAt, 40));
  return {
    email,
    platforms,
    flyFrequency: b.flyFrequency,
    wouldPay: b.wouldPay,
    question: str(b.question, 2000),
    ref: str(b.ref, 200),
    utmSource: str(b.utmSource, 200),
    utmMedium: str(b.utmMedium, 200),
    utmCampaign: str(b.utmCampaign, 200),
    referrer: str(b.referrer, 500),
    submittedAt: Number.isFinite(submitted) ? new Date(submitted).toISOString() : null,
  };
}

async function sql(env, query, params) {
  const host = new URL(env.DATABASE_URL).hostname;
  const res = await fetch(`https://api.${host.split('.').slice(1).join('.')}/sql`, {
    method: 'POST',
    headers: { 'Neon-Connection-String': env.DATABASE_URL, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, params }),
  });
  if (!res.ok) throw new Error(`neon ${res.status}`);
  return res.json();
}

async function hashIp(ip, salt) {
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

const worker = {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const url = new URL(request.url);
    if (url.pathname !== '/' && url.pathname !== '/early-access') return reply(404, origin);
    if (request.method === 'OPTIONS') return reply(204, origin);
    if (request.method !== 'POST') return reply(405, origin);
    if (origin && !ORIGINS.has(origin)) return reply(403, origin);
    if (!(request.headers.get('Content-Type') || '').includes('application/json')) return reply(415, origin);

    const raw = await request.text();
    if (raw.length > MAX_BODY) return reply(413, origin);
    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return reply(400, origin);
    }
    const s = validate(body);
    if (!s) return reply(400, origin);

    try {
      const ipHash = await hashIp(request.headers.get('CF-Connecting-IP') || '', env.IP_SALT || '');
      const recent = await sql(env, "SELECT count(*)::int AS n FROM signups WHERE ip_hash = $1 AND updated_at > now() - interval '1 hour'", [ipHash]);
      if ((recent.rows?.[0]?.n ?? 0) >= PER_IP_PER_HOUR) return reply(429, origin);

      await sql(
        env,
        `INSERT INTO signups (email, platforms, fly_frequency, would_pay, question, consent, ref, utm_source, utm_medium, utm_campaign, referrer, ip_hash, submitted_at)
         VALUES ($1, $2, $3, $4, $5, true, $6, $7, $8, $9, $10, $11, $12)
         ON CONFLICT (email) DO UPDATE SET platforms = EXCLUDED.platforms, fly_frequency = EXCLUDED.fly_frequency,
           would_pay = EXCLUDED.would_pay, question = CASE WHEN EXCLUDED.question <> '' THEN EXCLUDED.question ELSE signups.question END,
           ip_hash = EXCLUDED.ip_hash, updated_at = now()`,
        [s.email, `{${s.platforms.map((p) => `"${p}"`).join(',')}}`, s.flyFrequency, s.wouldPay, s.question, s.ref, s.utmSource, s.utmMedium, s.utmCampaign, s.referrer, ipHash, s.submittedAt],
      );
      return reply(204, origin);
    } catch {
      return reply(502, origin);
    }
  },
};

export default worker;
