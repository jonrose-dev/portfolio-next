import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Jon Rose | VP of Engineering',
  description:
    'Jon Rose - Vice President of Engineering at American Express. A player-coach engineering leader who builds teams, grows leaders, and still ships production code.',
  icons: { icon: '/images/JR.png' },
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  // Browser extensions (e.g. password managers) add attributes to <html> before hydration.
  // This only silences attribute mismatches on this element, not its children.
  <html lang="en" className="motion-safe:scroll-smooth" suppressHydrationWarning>
    <body>{children}</body>
  </html>
);

export default RootLayout;
