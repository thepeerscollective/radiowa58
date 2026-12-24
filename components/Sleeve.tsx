'use client';
import { useState } from 'react';
import { href, img } from '@/lib/base';

/** The hero is a record in its sleeve. Pull it out and you get side A, the cocktails;
 *  turn it over for side B, the classics and the drinks without alcohol. */
const SIDE = [
  null,
  { l: 'A', t: 'Nasze', d: 'sześć koktajli wymyślonych przy tym barze' },
  { l: 'B', t: 'Klasyki i bez procentów', d: 'cztery klasyki i trzy bez alkoholu, w tych samych szklankach' },
];

export default function Sleeve() {
  const [s, setS] = useState(0);
  const side = SIDE[s];
  return (
    <div className="sl">
      <div className="sl-stage" data-s={s}>
        <button type="button" className="disc" onClick={() => setS(s === 1 ? 2 : 1)} aria-label={s === 0 ? 'Wyciągnij płytę' : s === 1 ? 'Odwróć na stronę B' : 'Odwróć na stronę A'}>
          <span className="grooves" aria-hidden />
          <span className="label" aria-hidden key={s}>
            <b>{side ? side.l : 'A'}</b>
            <i>Radiowa 58</i>
            <small>{side ? side.t : 'Nasze'}</small>
            <em>33⅓</em>
          </span>
        </button>
        <div className="sleeve">
          <img src={img('v06')} alt="Ściana z płytami i drabina w Radiowej 58" />
          <span className="sl-title" aria-hidden><b>Radiowa</b><b>58</b></span>
          <span className="sl-cat" aria-hidden>R58 001 stereo</span>
          <span className="sticker" aria-hidden>przy muzyce<br />ciszej</span>
        </div>
      </div>
      <div className="sl-ctl">
        {s === 0 && <button type="button" className="btn" onClick={() => setS(1)}>Wyciągnij płytę</button>}
        {s === 1 && <button type="button" className="btn" onClick={() => setS(2)}>Odwróć na stronę B</button>}
        {s === 2 && <button type="button" className="btn" onClick={() => setS(1)}>Odwróć na stronę A</button>}
        {s > 0 && <button type="button" className="btn ghost" onClick={() => setS(0)}>Schowaj</button>}
        <p className="hand" aria-live="polite">{side ? <>{`strona ${side.l}: ${side.d}. `}<a href={href('/karta/')}>cała karta</a></> : 'w środku jest karta'}</p>
      </div>
    </div>
  );
}
