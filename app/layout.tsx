import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/bodoni-moda/opsz.css';
import '@fontsource-variable/bodoni-moda/opsz-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource-variable/instrument-sans/index.css';
import './globals.css';
import { LANG_BOOT } from '@/components/Lang';
import { Footer, Header, Needle, Reveal } from '@/components/chrome';
import { BASE } from '@/lib/base';

export const metadata: Metadata = {
  metadataBase: new URL('https://thepeerscollective.com'),
  title: { default: 'Radiowa 58 · listening bar w dawnej fabryce radia, Kraków', template: '%s · Radiowa 58' },
  description: 'Bar z winylami i koktajlami w hali montażowej fabryki radioodbiorników z 1958. Płyty gramy od początku do końca, przy muzyce ciszej.',
  icons: { icon: `${BASE}/favicon.svg` },
  openGraph: { title: 'Radiowa 58 · listening bar', description: 'Ciszej przy muzyce. Głośniej przy barze.', images: [`${BASE}/img/v01.webp`] },
};
export const viewport: Viewport = { themeColor: '#17110c', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head><script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} /></head>
      <body>
        <a className="skip" href="#main">Przejdź do treści</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
        <Needle />
      </body>
    </html>
  );
}
