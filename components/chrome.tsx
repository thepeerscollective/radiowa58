'use client';
import Lang from '@/components/Lang';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { href, ADDRESS, PHONE, MAIL, LOFTS } from '@/lib/base';

const NAV: [string, string][] = [['Karta', '/karta/'], ['Wieczory', '/wieczory/'], ['Bar', '/#bar'], ['Kontakt', '/#kontakt']];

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
        <a className="logo" href={href('/')} aria-label="Bar Radiowa 58, strona główna"><Mark /><span><b>Radiowa 58</b><span>listening bar · Zakład 58, Kraków</span></span></a>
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
            <p className="ital" style={{ marginTop: 14 }}>Ciszej przy muzyce. Głośniej przy barze.</p>
          </div>
          <div>
            <h4>Gdzie</h4>
            <p>{ADDRESS}<br />wejście od dziedzińca, ceglana brama<br />tramwaj 1, 14, 22 · przystanek Rondo Grzegórzeckie</p>
          </div>
          <div>
            <h4>Kiedy</h4>
            <p className="hrs"><span>pon</span><span>zamknięte</span><span>wt–czw</span><span>18:00–24:00</span><span>pt–sob</span><span>18:00–02:00</span><span>nd</span><span>17:00–23:00</span></p>
          </div>
          <div>
            <h4>Kontakt</h4>
            <p>{PHONE}<br />{MAIL}<br /><a href={LOFTS}>Lofty Zakład 58 piętro wyżej ↗</a></p>
          </div>
        </div>
        <small>Projekt koncepcyjny · bar w dawnej hali montażowej fabryki radioodbiorników z 1958 · 18+, prosimy o dokument przy barze</small>
      </div>
    </footer>
  );
}

/** reveals: sleeves slide out sideways when they reach the viewport; geometry check, so clip-path doesn't hide them from the observer */
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const check = () => {
      const h = window.innerHeight;
      document.querySelectorAll<HTMLElement>('.rv:not(.in)').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < h * 0.88 && r.bottom > 0) el.classList.add('in');
      });
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    const t = setInterval(check, 600);
    return () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check); clearInterval(t); };
  }, [path]);
  return null;
}

/** the page is a record: a small disc in the corner turns with the scroll and the arm walks in towards the label */
export function Needle() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => { const m = document.documentElement.scrollHeight - innerHeight; setP(m > 0 ? Math.min(1, scrollY / m) : 0); };
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  const sec = Math.round(p * 21 * 60);
  const t = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  return (
    <div className={`needle${p < 0.04 ? ' off' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" width="76" height="76">
        <g style={{ transform: `rotate(${p * 1440}deg)`, transformOrigin: '50px 60px' }}>
          <circle cx="50" cy="60" r="44" fill="#0e0a07" />
          {[38, 33, 28, 23].map(r => <circle key={r} cx="50" cy="60" r={r} fill="none" stroke="#efe3cb" strokeOpacity=".12" strokeWidth=".7" />)}
          <circle cx="50" cy="60" r="15" fill="var(--amber)" />
          <rect x="49" y="47" width="2" height="7" fill="#0e0a07" opacity=".5" />
          <circle cx="50" cy="60" r="1.6" fill="#0e0a07" />
        </g>
        <g style={{ transform: `rotate(${4 + p * 24}deg)`, transformOrigin: '106px 14px', transition: 'transform .2s' }}>
          <circle cx="106" cy="14" r="6" fill="#efe3cb" opacity=".8" />
          <path d="M106 14 L100 64 L88 88" stroke="#efe3cb" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <rect x="82" y="85" width="11" height="6" rx="1" fill="#efe3cb" transform="rotate(30 88 88)" />
        </g>
      </svg>
      <span>strona {p < 0.5 ? 'A' : 'B'} · {t}</span>
    </div>
  );
}
