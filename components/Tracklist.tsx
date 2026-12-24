'use client';
import { useState } from 'react';
import { SIDES, FOOD } from '@/lib/data';
import { img } from '@/lib/base';

const KINDS: [string, string][] = [['mocne', 'Mocne'], ['lekkie', 'Lżejsze'], ['bez', 'Bez alkoholu']];

/** The menu printed like the back of a record sleeve: side A and side B in two columns.
 *  Pointing at a track puts the photo of the glass on the label of the disc next to it. */
export default function Tracklist({ short = false }: { short?: boolean }) {
  const [kind, setKind] = useState<string | null>(null);
  const [hov, setHov] = useState<string | null>(null);
  const cur = SIDES.flatMap(s => s.items).find(d => d.no === hov);
  const sides = short ? SIDES.slice(0, 1) : SIDES;
  return (
    <div className={`back${short ? ' short' : ''}`}>
      <div className="back-paper">
        {!short && (
          <div className="chips" role="group" aria-label="Filtr">
            {KINDS.map(([k, l]) => <button key={k} className="chip" aria-pressed={kind === k} onClick={() => setKind(kind === k ? null : k)}>{l}</button>)}
          </div>
        )}
        <div className="cols">
          {sides.map(s => {
            const items = s.items.filter(d => !kind || d.kind === kind);
            return (
              <section key={s.side} className="side">
                <header><b>{`Strona ${s.side}`}</b><span>{s.note}</span></header>
                {items.length ? (
                  <ol>
                    {items.map(d => (
                      <li key={d.no} onMouseEnter={() => setHov(d.no)} onMouseLeave={() => setHov(null)} onFocus={() => setHov(d.no)} onBlur={() => setHov(null)} tabIndex={0}>
                        <span className="no">{d.no}</span>
                        <span className="nm"><b>{d.name}</b><small>{d.what}</small></span>
                        <span className="dur">{d.dur}</span>
                        <span className="pr">{`${d.price} zł`}</span>
                      </li>
                    ))}
                  </ol>
                ) : <p className="none">na tej stronie nic takiego nie ma</p>}
              </section>
            );
          })}
        </div>
        {!short && (
          <section className="side food">
            <header><b>Wkładka</b><span>do zagryzienia, kuchnia do 23:00</span></header>
            <ol>{FOOD.map(([n, w, p]) => <li key={n} tabIndex={0}><span className="no" /><span className="nm"><b>{n}</b><small>{w}</small></span><span className="dur" /><span className="pr">{`${p} zł`}</span></li>)}</ol>
          </section>
        )}
        <p className="fine">{short ? 'Czas obok nazwy to mniej więcej tyle, ile pije się ten koktajl przy kanapie.' : 'Czas obok nazwy to mniej więcej tyle, ile pije się ten koktajl przy kanapie. Przy barze zwykle szybciej.'}</p>
      </div>
      <div className="back-disc" aria-hidden="true">
        <div className={`vinyl${cur ? ' spin' : ''}`}>
          <div className="lbl">{cur ? <img src={img(cur.img)} alt="" /> : <span>Radiowa 58<br /><small>33⅓</small></span>}</div>
        </div>
        <p className="hand">{cur ? `${cur.no}, ${cur.name}` : 'najedź na utwór, a na etykiecie pojawi się szklanka'}</p>
      </div>
    </div>
  );
}
