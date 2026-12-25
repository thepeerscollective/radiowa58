'use client';
import { useEffect, useState } from 'react';
import { CLOSED, dm } from '@/lib/dates';
import { NIGHTS, type Night } from '@/lib/data';
import { href } from '@/lib/base';

const KEY = ['nd', 'pon', 'wt', 'śr', 'czw', 'pt', 'sob'];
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
  const [today, setToday] = useState<{ d: string; msg: string } | null>(null);
  useEffect(() => {
    const now = new Date(), d = KEY[now.getDay()], hol = CLOSED[dm(now)];
    let msg: string;
    if (hol || d === 'pon') {
      const x = new Date(now); do { x.setDate(x.getDate() + 1); } while (CLOSED[dm(x)] || x.getDay() === 1);
      const n = NIGHTS.find(v => v.d === KEY[x.getDay()])!;
      msg = `dziś zamknięte, ${hol ?? 'myjemy płyty'}. wracamy ${dm(x)}: ${n.title.toLowerCase()}`;
    } else { const n = NIGHTS.find(v => v.d === d)!; msg = `dziś ${n.title.toLowerCase()}, od ${n.hrs.split('–')[0]}`; }
    setToday({ d: hol ? '' : d, msg });
  }, []);
  return (
    <>
    <ul className="shelf">
      {NIGHTS.map((n, i) => (
        <li key={n.d} className={`${sel === i ? 'on' : ''}${today?.d === n.d ? ' today' : ''}`}>
          <button type="button" className="flip" aria-pressed={sel === i} onClick={() => setSel(sel === i ? null : i)} aria-label={`${n.day}, ${n.title}`}>
            <span className="fr"><Cover n={n} />{today?.d === n.d && <span className="dzis" aria-hidden>dziś</span>}</span>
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
    <p className="today-note hand" aria-live="polite">{today?.msg ?? '\u00a0'}</p>
    </>
  );
}
