import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const SITE_URL = 'https://portfolio-ui-08.vercel.app/';
const font = localFont({ src: '../../public/fonts/space-grotesk/space-grotesk-latin.woff2', weight: '400 700', display: 'swap', variable: '--font-space-grotesk' });
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Portfolio 08 | The Creative Index',
  description: 'An editorial portfolio demo exploring creative work, design and technology.',
  authors: [{ name: 'Arnob Mahmud', url: 'https://www.arnobmahmud.com' }],
  alternates: { canonical: SITE_URL },
  openGraph: { type: 'website', url: SITE_URL, title: 'Portfolio 08 | The Creative Index', description: 'An editorial portfolio demo exploring creative work, design and technology.' },
  twitter: { card: 'summary_large_image', title: 'Portfolio 08 | The Creative Index', description: 'An editorial portfolio demo exploring creative work, design and technology.' },
  icons: { icon: '/favicon.ico' },
};
export const viewport: Viewport = { themeColor: '#f5efdf' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={font.variable}><body>{children}</body></html>;
}
