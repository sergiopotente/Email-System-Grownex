import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cold Email Outreach Platform',
  description: 'MVP de plataforma de cold email outreach con IA',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

