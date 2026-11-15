'use client';
import { useState } from 'react';
import { NIGHTS } from '@/lib/data';
import { img, href } from '@/lib/base';

/** hero: the week as a crate of records. nothing is pulled out until you pick one. */
const ACC: Record<string, string> = { wt: 'wtorek', 'śr': 'środę', czw: 'czwartek', pt: 'piątek', sob: 'sobotę', nd: 'niedzielę' };

export default function Crate() {
  const [sel, setSel] = useState<number | null>(null);
  const n = sel === null ? null : NIGHTS[sel];
  return (
    <div className="crate-wrap">
      <div className={`crate${sel !== null ? ' has' : ''}`}>
        {NIGHTS.map((x, i) => (
          <button key={x.d} className={`slv${sel === i ? ' up' : ''}`} style={{ ['--i' as string]: i, ['--tone' as string]: x.tone }}
            aria-pressed={sel === i} onClick={() => setSel(sel === i ? null : i)}>
            <span className="slv-top"><b>{x.d}</b><span>{x.title}</span><i>{x.hrs.split('–')[0]}</i></span>
            <span className="slv-face">
              <img src={img(x.img)} alt="" />
              <span className="slv-txt"><strong>{x.title}</strong><em>{x.who}</em></span>
            </span>
          </button>
        ))}
        <div className="crate-front" aria-hidden="true"><span>RADIOWA 58 · SKRZYNKA TYGODNIA</span><span>wt — nd</span></div>
      </div>
      <div className="crate-read" aria-live="polite">
        {n ? (
          <>
            <small>{n.day} · {n.hrs}</small>
            <p>{n.what}</p>
            <a href={href(`/stolik/`)}>Stolik na {ACC[n.d]} →</a>
          </>
        ) : (
          <p className="hint">Wyciągnij płytę ze skrzynki, a powiemy, co gra tego wieczoru.</p>
        )}
      </div>
    </div>
  );
}
