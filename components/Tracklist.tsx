'use client';
import { useState } from 'react';
import { SIDES, FOOD } from '@/lib/data';
import { img } from '@/lib/base';

const KINDS: [string, string][] = [['mocne', 'Mocne'], ['lekkie', 'Lżejsze'], ['bez', 'Bez alkoholu']];

/** the menu as a record's tracklist. hovering a track puts its photo on the label of a spinning disc. */
export default function Tracklist({ short = false }: { short?: boolean }) {
  const [kind, setKind] = useState<string | null>(null);
  const [hov, setHov] = useState<string | null>(null);
  const all = SIDES.flatMap(s => s.items);
  const cur = all.find(d => d.no === hov);
  const sides = short ? SIDES.slice(0, 1) : SIDES;
  return (
    <div className={`tl${short ? ' short' : ''}`}>
      <div className="tl-list">
        {!short && (
          <div className="chips" role="group" aria-label="Filtr">
            {KINDS.map(([k, l]) => <button key={k} className="chip" aria-pressed={kind === k} onClick={() => setKind(kind === k ? null : k)}>{l}</button>)}
            {kind && <button className="chip clear" onClick={() => setKind(null)}>Wszystko</button>}
          </div>
        )}
        {sides.map(s => {
          const items = s.items.filter(d => !kind || d.kind === kind);
          if (!items.length) return null;
          return (
            <section key={s.side} className="side rv">
              <header><b>Strona {s.side}</b><span>{s.title}</span><em>{s.note}</em></header>
              <ol>
                {items.map(d => (
                  <li key={d.no} onMouseEnter={() => setHov(d.no)} onMouseLeave={() => setHov(null)} onFocus={() => setHov(d.no)} onBlur={() => setHov(null)} tabIndex={0}>
                    <span className="no">{d.no}</span>
                    <span className="nm"><b>{d.name}</b><small>{d.what}</small></span>
                    <span className="dur">{d.dur}</span>
                    <span className="pr">{d.price} zł</span>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
        {!short && (!kind) && (
          <section className="side rv">
            <header><b>Strona D</b><span>Do zagryzienia</span><em>kuchnia do 23:00</em></header>
            <ol>{FOOD.map(([n, w, p], i) => <li key={n} tabIndex={0}><span className="no">D{i + 1}</span><span className="nm"><b>{n}</b><small>{w}</small></span><span className="dur" /><span className="pr">{p} zł</span></li>)}</ol>
          </section>
        )}
      </div>
      <div className="tl-disc" aria-hidden="true">
        <div className={`disc${cur ? ' spin' : ''}`}>
          <div className="lbl">
            {cur ? <img src={img(cur.img)} alt="" /> : <span>Radiowa 58<br /><small>33⅓</small></span>}
          </div>
        </div>
        <p>{cur ? <><b>{cur.no} · {cur.name}</b><br />{cur.kind === 'bez' ? 'bez alkoholu' : cur.kind === 'mocne' ? 'mocny, krótki' : 'lżejszy, dłuższy'}</> : 'Najedź na utwór, żeby zobaczyć szklankę.'}</p>
      </div>
    </div>
  );
}
