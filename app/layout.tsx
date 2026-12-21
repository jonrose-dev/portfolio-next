import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../styles/globals.css';

const title = 'Jon Rose | VP of Engineering';
const description =
  'Jon Rose - Vice President of Engineering at American Express. A player-coach engineering leader who builds teams, grows leaders, and still ships production code.';

export const metadata: Metadata = {
  metadataBase: new URL('https://jonrose.dev'),
  title,
  description,
  alternates: { canonical: '/' },
  icons: { icon: '/images/JR.png' },
  // The preview image comes from app/opengraph-image.png
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Jon Rose',
    title,
    description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  // Browser extensions (e.g. password managers) add attributes to <html> before hydration.
  // This only silences attribute mismatches on this element, not its children.
  <html lang="en" className="motion-safe:scroll-smooth" suppressHydrationWarning>
    <body>{children}</body>
  </html>
);

export default RootLayout;
