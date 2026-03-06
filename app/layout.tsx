import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Willkommen Travel Magazine',
  description: 'Travel-style editorial portal prepared for Vercel deployment.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
