'use client';
import { useState } from 'react';
import { ALBUMS } from '@/lib/data';

/** wednesday album nights: put your name down for a listening. nothing is ticked in advance. */
export default function Albums() {
  const [on, setOn] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [sent, setSent] = useState(false);
  const flip = (d: string) => setOn(on.includes(d) ? on.filter(x => x !== d) : [...on, d]);
  return (
    <div className="albums">
      <ol>
        {ALBUMS.map(a => {
          const mine = on.includes(a.date);
          const left = a.seats - (mine ? 1 : 0);
          return (
            <li key={a.date} className={`ticket${mine ? ' mine' : ''}`}>
              <span className="ad"><b>{a.date}</b><small>środa, 20:00</small></span>
              <span className="aa"><b>{a.album}</b><small>{`${a.artist}, ${a.year}, ${a.len}`}</small></span>
              <span className="stub">
                <span className="as">{left < 10 ? `zostało ${left} miejsc` : `${left} miejsc`}</span>
                <button className="chip" aria-pressed={mine} onClick={() => { flip(a.date); setSent(false); }}>{mine ? 'Zapisane' : 'Zapisz mnie'}</button>
              </span>
            </li>
          );
        })}
      </ol>
      <form className="albums-f" onSubmit={e => { e.preventDefault(); if (on.length && name.trim()) setSent(true); }}>
        <label><span>Imię i telefon</span><input value={name} onChange={e => { setName(e.target.value); setSent(false); }} placeholder="np. Marta, 600 100 200" /></label>
        <button className="btn" disabled={!on.length || !name.trim()}>{on.length ? `Zapisz na ${on.length} ${on.length === 1 ? 'odsłuch' : on.length < 5 ? 'odsłuchy' : 'odsłuchów'}` : 'Wybierz odsłuch'}</button>
        {sent && <p className="ok" role="status">Jesteś na liście. Przyjdź do 19:45, potem zamykamy drzwi.</p>}
      </form>
    </div>
  );
}
