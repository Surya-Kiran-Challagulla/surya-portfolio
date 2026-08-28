import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { PROFILE } from '@/lib/content';
import './globals.css';

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const display = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${PROFILE.fullName} — ${PROFILE.role}`,
  description:
    'Software Systems Engineer II building scalable full-stack, cloud-native systems with Java, Spring Boot, React, Kafka, and AWS.',
  authors: [{ name: PROFILE.fullName }],
  openGraph: {
    title: `${PROFILE.fullName} — ${PROFILE.role}`,
    description:
      'Software Systems Engineer II building scalable full-stack, cloud-native systems with Java, Spring Boot, React, Kafka, and AWS.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#07080a',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
