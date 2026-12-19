import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const serif = localFont({
  src: [
    { path: './fonts/cormorant-garamond-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/cormorant-garamond-latin-400-italic.woff2', weight: '400', style: 'italic' },
    { path: './fonts/cormorant-garamond-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/cormorant-garamond-latin-500-italic.woff2', weight: '500', style: 'italic' },
    { path: './fonts/cormorant-garamond-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/cormorant-garamond-latin-600-italic.woff2', weight: '600', style: 'italic' },
  ],
  variable: '--font-serif',
  display: 'swap',
});

const sans = localFont({
  src: './fonts/inter-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.drushikarealestate.com'),
  title: 'Drushika Real Estate — Premium Plotted Developments in Indore',
  description:
    'Official website of Drushika Real Estate. Gated residential plotted townships and planned communities in and around Indore’s Super Corridor.',
  alternates: {
    canonical: 'https://www.drushikarealestate.com/',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.drushikarealestate.com/',
    title: 'Drushika Real Estate — Premium Plotted Developments in Indore',
    description:
      'Official website of Drushika Real Estate. Gated residential plotted townships and planned communities in and around Indore’s Super Corridor.',
  },
  icons: {
    icon: '/assets/images/drushika-logo.webp',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
