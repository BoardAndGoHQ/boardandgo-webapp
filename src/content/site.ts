// Single source of truth for the site's copy, links and plans.
// To make a platform button live, set its `href`. An empty href renders as "Coming soon".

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
  /** Direct install link. When set, the card links here. */
  href: string;
  /** Set when the app is live but has no direct link: shown on the card instead of "Coming soon". */
  howTo?: string;
};

export const platforms: Platform[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    vendor: 'OpenAI',
    logo: '/logos/openai.svg',
    href: '',
  },
  {
    id: 'claude',
    name: 'Claude',
    vendor: 'Anthropic',
    logo: '/logos/claude.svg',
    // Live in the Anthropic plugin directory. The page explains how to add it.
    href: '/connect/claude',
  },
  { id: 'gemini', name: 'Gemini', vendor: 'Google', logo: '/logos/gemini.svg', href: '' },
  { id: 'grok', name: 'Grok', vendor: 'xAI', logo: '/logos/grok.svg', href: '' },
];

export const claudeConnect = {
  path: '/connect/claude',
  openUrl: 'https://claude.ai',
  steps: [
    { title: 'Open Plugins in Claude', body: 'In Claude on the web or the desktop app, go to Plugins.' },
    { title: 'Search for BoardAndGo', body: 'Type “BoardAndGo” in the search box and open it.' },
    { title: 'Add and connect', body: 'Click Add, then Connect. Sign in and pick a plan when asked.' },
    { title: 'Ask about any flight', body: 'Try “Is BA117 on time, and when should I leave?” Claude uses BoardAndGo on its own.' },
  ],
};

export const comingSoon = [
  { id: 'whatsapp', name: 'WhatsApp', logo: '/logos/whatsapp.svg' },
  { id: 'telegram', name: 'Telegram', logo: '/logos/telegram.svg' },
];

export type Tool = { name: 'flight_status' | 'track_flight' | 'airport_weather' | 'aircraft_near' | 'airport_board' | 'flight_options' | 'should_i_leave_now' | 'watch_flight' | 'flight_news'; title: string; summary: string; detail: string; plan: 'Starter' | 'Pro' | 'Business' };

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

export const earlyAccessPlatforms = ['ChatGPT', 'Claude', 'Gemini', 'Grok', 'Other'] as const;
export type EarlyAccessPlatform = (typeof earlyAccessPlatforms)[number];

export const flyFrequencyOptions = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'a few times a year', label: 'A few times a year' },
  { value: 'rarely', label: 'Rarely' },
] as const;
export type FlyFrequency = (typeof flyFrequencyOptions)[number]['value'];

export const wouldPayOptions = [
  { value: 'yes', label: 'Yes' },
  { value: 'maybe', label: 'Maybe' },
  { value: 'no', label: 'No' },
] as const;
export type WouldPay = (typeof wouldPayOptions)[number]['value'];

export const earlyAccess = {
  path: '/early-access',
  cta: 'Get early access',
  heroNote: 'Opening to a small group first.',
  pricingBody: 'Want a place before it opens to everyone? Tell us how you fly and we will email you.',
  metaTitle: 'Get early access',
  metaDescription:
    'Request early access to BoardAndGo: live flight status, gates and delays inside ChatGPT, Claude, Gemini and Grok.',
  headingAccent: 'early access',
  lede: 'Live gates, delays and leave-by times, inside the AI agent you already use. Tell us how you travel and we will invite you in.',
  submit: 'Request early access',
  sending: 'Sending…',
  invalidSummary: 'Please fix the fields below.',
  successTitle: 'You are on the list',
  successBody: 'We will email you when a place opens.',
  errorMessage: 'We could not send that. Please try again, or email contact.boardandgo@gmail.com.',
  fallbackTitle: 'Email us to join the list',
  fallbackEmail: 'contact.boardandgo@gmail.com',
  fallbackBody:
    'This form is not connected to the signup server yet. Email us and we will add you. Your answers are already filled in.',
  editAnswers: 'Edit answers',
  emailLabel: 'Email',
  emailPlaceholder: 'you@example.com',
  emailRequired: 'Enter your email address.',
  emailInvalid: 'Enter a valid email address.',
  platformsLegend: 'Which AI platforms do you use?',
  platformsHint: 'Select all that apply.',
  platformsRequired: 'Select at least one AI platform.',
  flyLegend: 'How often do you fly?',
  flyRequired: 'Choose how often you fly.',
  payLegend: 'Would you pay $1/month for this?',
  payRequired: 'Choose yes, maybe, or no.',
  questionLabel: 'Question or comment',
  questionHint: 'Optional. 2,000 characters at most.',
  questionTooLong: 'Keep your comment under 2,000 characters.',
  consentLabel: 'I agree to be contacted about BoardAndGo early access.',
  consentRequired: 'Please agree to be contacted about early access.',
  honeypotLabel: 'Website',
};
