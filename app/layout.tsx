import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/league-gothic';
import '@fontsource-variable/newsreader/opsz';
import '@fontsource-variable/overpass-mono';
import '@fontsource/shadows-into-light-two/400';
import './globals.css';
import { LANG_BOOT } from '@/lib/base';
import { Footer, Header } from '@/components/chrome';
import { BASE } from '@/lib/base';

export const metadata: Metadata = {
  metadataBase: new URL('https://thepeerscollective.com'),
  title: { default: 'Radiowa 58, listening bar w dawnej fabryce radia w Krakowie', template: '%s, Radiowa 58' },
  description: 'Bar z winylami i koktajlami w hali montażowej fabryki radioodbiorników. Płyty gramy od początku do końca, a przy kanapach rozmawia się ciszej.',
  icons: { icon: `${BASE}/favicon.svg` },
  openGraph: { title: 'Radiowa 58, listening bar', description: 'Płytę gramy od początku do końca.', images: [`${BASE}/img/v06.webp`] },
};
export const viewport: Viewport = { themeColor: '#15110d', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head><script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} /></head>
      <body>
        <a className="skip" href="#main">Przejdź do treści</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
