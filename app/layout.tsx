import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Figtree } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const bodoni = Bodoni_Moda({ subsets: ['latin'], variable: '--font-bodoni' });
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });

export const metadata: Metadata = {
  title: 'After Hours',
  description: 'A board game for two adults. It gets hotter every round.',
  // Private game: keep it out of search results.
  robots: { index: false, follow: false },
  appleWebApp: {
    capable: true,
    title: 'After Hours',
    statusBarStyle: 'black-translucent',
  },
};

export const viewport: Viewport = {
  themeColor: '#0c0c0d',
  // Draw behind phone notches; the shell below pads for the safe areas.
  viewportFit: 'cover',
  // Behave like a native app: no pinch zoom.
  maximumScale: 1,
  userScalable: false,
};

/** Root shell: fonts plus a centred, phone-width column. */
export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang='en' className={`${bodoni.variable} ${figtree.variable}`}>
      <body>
        <div className='mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]'>
          {children}
        </div>
      </body>
    </html>
  );
}
