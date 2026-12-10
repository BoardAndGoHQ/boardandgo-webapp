import type { Metadata } from 'next';
import { Inter, Instrument_Serif, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const inter = Inter({ variable: '--font-inter', subsets: ['latin'], display: 'swap' });
const bookSerif = Source_Serif_4({ variable: '--font-book', subsets: ['latin'], display: 'swap', preload: false });
const serif = Instrument_Serif({ variable: '--font-serif', subsets: ['latin'], weight: '400', style: ['normal', 'italic'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.boardandgo.com'),
  title: { default: 'BoardAndGo | Live flight data for AI agents', template: '%s | BoardAndGo' },
  description:
    'BoardAndGo gives ChatGPT, Claude, Gemini and Grok live flight status, gates, delays, positions, airport boards and weather. Plans from $1 a month.',
  openGraph: {
    title: 'BoardAndGo | Live flight data for AI agents',
    description: 'Live flight status, gates, delays and positions for ChatGPT, Claude, Gemini and Grok.',
    url: 'https://www.boardandgo.com',
    siteName: 'BoardAndGo',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BoardAndGo | Live flight data for AI agents',
    description: 'Live flight status, gates, delays and positions for ChatGPT, Claude, Gemini and Grok.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable} ${bookSerif.variable}`}>
      <body className="min-h-screen flex flex-col bg-bg-primary text-text-primary">
        <Header />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
