'use client';
import { useState } from 'react';
import { NIGHTS, type Night } from '@/lib/data';
import { href } from '@/lib/base';

const ACC: Record<string, string> = { wt: 'wtorek', 'śr': 'środę', czw: 'czwartek', pt: 'piątek', sob: 'sobotę', nd: 'niedzielę' };

/** One sleeve per evening, each printed in its own colour. Turn one over to read the back. */
export function Cover({ n }: { n: Night }) {
  return (
    <span className={`cover art-${n.art}`} style={{ ['--bg' as string]: n.tone, ['--ink' as string]: n.ink } as React.CSSProperties}>
      <span className="shape" aria-hidden />
      <b className="cv-day">{n.day}</b>
      <span className="cv-t">{n.title}</span>
    </span>
  );
}

export default function Shelf() {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <ul className="shelf">
      {NIGHTS.map((n, i) => (
        <li key={n.d} className={sel === i ? 'on' : ''}>
          <button type="button" className="flip" aria-pressed={sel === i} onClick={() => setSel(sel === i ? null : i)} aria-label={`${n.day}, ${n.title}`}>
            <span className="fr"><Cover n={n} /></span>
            <span className="bk" style={{ ['--bg' as string]: n.tone } as React.CSSProperties}>
              <b>{n.title}</b>
              <small>{`${n.day}, ${n.hrs}`}</small>
              <span>{n.what}</span>
              <i>{n.who}</i>
            </span>
          </button>
          <a className="shelf-go" href={href('/stolik/')} tabIndex={sel === i ? 0 : -1}>{`Stolik na ${ACC[n.d]}`}</a>
        </li>
      ))}
    </ul>
  );
}
