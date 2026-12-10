import type { Metadata } from 'next';
import { Inter, Jura } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const inter = Inter({ variable: '--font-inter', subsets: ['latin'], display: 'swap' });
const jura = Jura({ variable: '--font-jura', subsets: ['latin'], display: 'swap' });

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
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jura.variable} light`}>
      <body className="min-h-screen flex flex-col bg-bg-primary text-text-primary">
        <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-40 -left-40 w-175 h-175 rounded-full bg-[radial-gradient(circle,rgba(160,67,10,0.10)_0%,transparent_70%)] animate-drift" />
          <div className="absolute top-1/3 -right-32 w-125 h-125 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.08)_0%,transparent_70%)] animate-drift-reverse" />
        </div>
        <Header />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
