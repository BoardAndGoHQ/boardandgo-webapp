// Single source of truth for the site's copy, links and plans.
// To make a platform button live, set its `href`. An empty href renders as "Coming soon".

export const MCP_URL = 'https://boardandgo-mcp.everyai-com.workers.dev/mcp';

export const contact = {
  general: 'contact@boardandgo.com',
  privacy: 'privacy@boardandgo.com',
  legal: 'legal@boardandgo.com',
  linkedin: 'https://www.linkedin.com/company/boardandgo',
};

export type Platform = {
  id: 'chatgpt' | 'claude' | 'gemini' | 'grok';
  name: string;
  vendor: string;
  logo: string;
  href: string;
  steps?: string[];
};

export const platforms: Platform[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    vendor: 'OpenAI',
    logo: '/logos/openai.svg',
    href: '',
    steps: [
      'Settings → Apps & Connectors → Developer mode',
      'Create, then paste the BoardAndGo URL',
      'Sign in and pick a plan',
    ],
  },
  {
    id: 'claude',
    name: 'Claude',
    vendor: 'Anthropic',
    logo: '/logos/claude.svg',
    href: '',
    steps: [
      'Settings → Connectors → Add custom connector',
      'Paste the BoardAndGo URL',
      'Approve, sign in and pick a plan',
    ],
  },
  { id: 'gemini', name: 'Gemini', vendor: 'Google', logo: '/logos/gemini.svg', href: '' },
  { id: 'grok', name: 'Grok', vendor: 'xAI', logo: '/logos/grok.svg', href: '' },
];

export const comingSoon = [
  { id: 'whatsapp', name: 'WhatsApp', logo: '/logos/whatsapp.svg' },
  { id: 'telegram', name: 'Telegram', logo: '/logos/telegram.svg' },
];

export type Tool = { name: string; title: string; summary: string; detail: string; plan: 'Starter' | 'Pro' | 'Business' };

export const tools: Tool[] = [
  {
    name: 'flight_status',
    title: 'Flight status',
    summary: 'Times, terminal, gate, delay and baggage belt for any flight on any date.',
    detail:
      'Scheduled, estimated and actual times are kept separate and never inferred. Every leg of a multi-leg flight number is returned, with codeshares and aircraft type. Each field says which source reported it.',
    plan: 'Starter',
  },
  {
    name: 'track_flight',
    title: 'Live tracking',
    summary: 'Position, altitude, speed and heading of a flight in the air.',
    detail:
      'Look up by flight number (BA117), callsign (BAW117), registration (G-STBG) or transponder hex. Every answer carries how old the position is and where it came from.',
    plan: 'Starter',
  },
  {
    name: 'airport_weather',
    title: 'Airport weather',
    summary: 'Decoded METAR and TAF: flight category, wind, visibility, cloud.',
    detail: 'Official NOAA observations and forecasts for any airport by IATA or ICAO code.',
    plan: 'Starter',
  },
  {
    name: 'aircraft_near',
    title: 'Aircraft nearby',
    summary: 'Everything flying within 50 nm of an airport or a point, nearest first.',
    detail: 'Useful for "what just flew over?" and for seeing traffic around an airport right now.',
    plan: 'Starter',
  },
  {
    name: 'airport_board',
    title: 'Departure and arrival boards',
    summary: 'The live board for any airport, filtered by airline and time window.',
    detail: 'Up to 24 hours ahead or any date in the schedule window, with terminals, gates, status and codeshares. Paged so your agent only reads what it needs.',
    plan: 'Pro',
  },
  {
    name: 'flight_options',
    title: 'Route options',
    summary: 'Nonstop and connecting flights between two airports or cities.',
    detail: 'Departure and arrival times, durations and the lowest one-way economy fare seen. Cities with several airports are handled.',
    plan: 'Pro',
  },
  {
    name: 'should_i_leave_now',
    title: 'Should I leave now?',
    summary: 'Leave now, leave soon or wait, with a leave-by time.',
    detail: 'Combines the live departure time and gate with origin weather, your travel time and sensible airport buffers for bags and international flights.',
    plan: 'Pro',
  },
  {
    name: 'watch_flight',
    title: 'Live streams',
    summary: 'A position update every few seconds while a flight is in the air.',
    detail: 'For agents and apps that show a moving aircraft or react the moment it lands.',
    plan: 'Pro',
  },
  {
    name: 'flight_news',
    title: 'Disruption news',
    summary: 'Why a flight or airport is disrupted: strikes, weather, closures, outages.',
    detail: 'Recent reporting from the last few days, so your agent can explain a delay rather than just report it.',
    plan: 'Business',
  },
];

export type Plan = { name: 'Starter' | 'Pro' | 'Business'; description: string; price: string; features: string[] };

export const plans: Plan[] = [
  {
    name: 'Starter',
    description: 'For personal agents and occasional trips',
    price: '1',
    features: [
      'Flight status: times, terminal, gate, delay, baggage belt',
      'Live tracking by flight number, callsign, registration or hex',
      'Airport weather (METAR / TAF)',
      'Aircraft near any airport',
      'Works in ChatGPT, Claude, Gemini and Grok',
    ],
  },
  {
    name: 'Pro',
    description: 'For frequent flyers and travel agents',
    price: '5',
    features: [
      'Everything in Starter, plus:',
      'Departure and arrival boards',
      'Route options, nonstop and connecting',
      '"Should I leave now?" with a leave-by time',
      'Live position streams',
      'Higher request limits',
    ],
  },
  {
    name: 'Business',
    description: 'For teams and production agents',
    price: '10',
    features: ['Everything in Pro, plus:', 'Disruption news', 'Highest request limits', 'Priority support'],
  },
];

export const sources = [
  { name: 'Schedules, gates and delays', from: 'Airline and airport data via Exa Flights, AeroDataBox and AirLabs' },
  { name: 'Live positions', from: 'Community ADS-B receivers (adsb.fi, adsb.lol)' },
  { name: 'Weather', from: 'NOAA Aviation Weather Center' },
  { name: 'News', from: 'Recent web reporting' },
];
