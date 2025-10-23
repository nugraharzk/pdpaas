import type { Metadata, Viewport } from 'next';
import { Inter, Nunito_Sans, Poppins } from 'next/font/google';
import { ReactNode } from 'react';

import { ThemeProvider } from '@/components/providers/theme-provider';
import { Toaster } from '@/components/ui/sonner';

import './globals.css';

const nunito = Nunito_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-alt',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://patuhpdp.com'),
  title: {
    default: 'PatuhPDP',
    template: '%s | PatuhPDP',
  },
  description:
    'PatuhPDP membantu bisnis Indonesia mematuhi UU Perlindungan Data Pribadi lewat audit, implementasi, hingga monitoring terpadu.',
  keywords: [
    'UU PDP',
    'PatuhPDP',
    'Perlindungan Data',
    'Konsultasi PDP',
    'Kepatuhan Data Pribadi',
    'Data Privacy Indonesia',
  ],
  openGraph: {
    title: 'PatuhPDP – Solusi Kepatuhan UU Perlindungan Data Pribadi',
    description:
      'Platform terpadu untuk audit, implementasi, dan monitoring kepatuhan UU PDP perusahaan Anda.',
    url: 'https://patuhpdp.com',
    siteName: 'PatuhPDP',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@patuhpdp',
    creator: '@patuhpdp',
  },
  alternates: {
    canonical: '/',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E31B23',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${nunito.variable} ${inter.variable} ${poppins.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
          <Toaster richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
