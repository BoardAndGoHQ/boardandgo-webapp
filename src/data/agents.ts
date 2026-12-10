// Agent integrations and plans for the BoardAndGo MCP server.
// Fill in each `href` when the install link is live; an empty href renders as "Coming soon".

export type AgentPlatform = {
  id: 'chatgpt' | 'claude' | 'gemini' | 'grok';
  name: string;
  vendor: string;
  href: string;
  cta: string;
};

export const agentPlatforms: AgentPlatform[] = [
  { id: 'chatgpt', name: 'ChatGPT', vendor: 'OpenAI', href: '', cta: 'Add to ChatGPT' },
  { id: 'claude', name: 'Claude', vendor: 'Anthropic', href: '', cta: 'Add to Claude' },
  { id: 'gemini', name: 'Gemini', vendor: 'Google', href: '', cta: 'Add to Gemini' },
  { id: 'grok', name: 'Grok', vendor: 'xAI', href: '', cta: 'Add to Grok' },
];

export type Plan = { name: string; description: string; price: string; features: string[] };

export const plans: Plan[] = [
  {
    name: 'Starter',
    description: 'For personal agents and occasional trips',
    price: '1',
    features: [
      'Live flight tracking by flight number, callsign, registration or hex',
      'Flight status: times, terminal, gate, delay, baggage belt',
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
      'Departures and arrivals boards',
      'Route options with nonstop and connecting flights',
      '"Should I leave now?" from your travel time, weather and airport buffers',
      'Live position streams for flights in the air',
      'Higher request limits',
    ],
  },
  {
    name: 'Business',
    description: 'For teams and production agents',
    price: '10',
    features: [
      'Everything in Pro, plus:',
      'Disruption news: delays, strikes, closures, weather',
      'Highest request limits',
      'Priority support',
    ],
  },
];
