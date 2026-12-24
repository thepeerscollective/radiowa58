'use client';
import Lang from '@/components/Lang';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { href, ADDRESS, PHONE, MAIL, LOFTS } from '@/lib/base';

const NAV: [string, string][] = [['Karta', '/karta/'], ['Wieczory', '/wieczory/'], ['Kontakt', '/#kontakt']];

function usePath() {
  const p = usePathname() || '/';
  const base = process.env.NEXT_PUBLIC_BASE ?? '';
  const s = p.startsWith(base) ? p.slice(base.length) || '/' : p;
  return s.endsWith('/') ? s : s + '/';
}

export function Mark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="currentColor" />
      <circle cx="20" cy="20" r="14.5" fill="none" stroke="var(--bg)" strokeOpacity=".35" strokeWidth=".6" />
      <circle cx="20" cy="20" r="11" fill="none" stroke="var(--bg)" strokeOpacity=".35" strokeWidth=".6" />
      <circle cx="20" cy="20" r="6.5" fill="var(--bg)" />
      <circle cx="20" cy="20" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function Header() {
  const path = usePath();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={`nav${open ? ' open' : ''}`}>
      <div className="wrap">
        <a className="logo" href={href('/')} aria-label="Bar Radiowa 58, strona główna"><Mark /><b>Radiowa 58</b></a>
        <nav aria-label="Główna"><ul>{NAV.map(([l, h]) => <li key={h}><a href={href(h)} aria-current={!h.includes('#') && path.startsWith(h) ? 'page' : undefined}>{l}</a></li>)}</ul></nav>
        <Lang />
        <a className="btn" href={href('/stolik/')}>Stolik</a>
        <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Zamknij' : 'Menu'}</button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot" id="kontakt">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="logo"><Mark size={38} /><b style={{ fontSize: 34 }}>Radiowa 58</b></div>
            <p className="hand" style={{ marginTop: 14 }}>przy muzyce ciszej</p>
          </div>
          <div>
            <h4>Gdzie</h4>
            <p>{ADDRESS}<br />wejście od dziedzińca, przez ceglaną bramę<br />tramwaje 1, 14 i 22, przystanek Rondo Grzegórzeckie</p>
          </div>
          <div>
            <h4>Kiedy</h4>
            <p className="hrs"><span>pon</span><span>zamknięte</span><span>wt–czw</span><span>18:00–24:00</span><span>pt–sob</span><span>18:00–02:00</span><span>nd</span><span>17:00–23:00</span></p>
          </div>
          <div>
            <h4>Kontakt</h4>
            <p>{PHONE}<br />{MAIL}<br /><a href={LOFTS}>Lofty Zakład 58, piętro wyżej</a></p>
          </div>
        </div>
        <small>Projekt koncepcyjny Peers Collective. Alkohol sprzedajemy osobom pełnoletnim, przy barze prosimy o dokument.</small>
      </div>
    </footer>
  );
}
