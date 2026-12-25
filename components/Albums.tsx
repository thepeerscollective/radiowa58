'use client';
import { useEffect, useState } from 'react';
import { ALBUMS } from '@/lib/data';
import { seatsWord, wednesdays } from '@/lib/dates';

/** wednesday album nights: put your name down for a listening. nothing is ticked in advance. */
export default function Albums() {
  const [on, setOn] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [sent, setSent] = useState(false);
  const [dates, setDates] = useState<string[]>([]);
  useEffect(() => setDates(wednesdays(new Date(), ALBUMS.length)), []);
  const flip = (d: string) => setOn(on.includes(d) ? on.filter(x => x !== d) : [...on, d]);
  return (
    <div className="albums">
      <ol>
        {ALBUMS.map((a, i) => {
          const date = dates[i];
          const mine = on.includes(a.album);
          const left = a.seats - (mine ? 1 : 0);
          return (
            <li key={a.album} className={`ticket${mine ? ' mine' : ''}`}>
              <span className="ad"><b>{date ?? ' '}</b><small>środa, 20:00</small></span>
              <span className="aa"><b>{a.album}</b><small>{`${a.artist}, ${a.year}, ${a.len}`}</small></span>
              <span className="stub">
                <span className="as">{left < 10 ? `zostało ${left} ${seatsWord(left)}` : `${left} ${seatsWord(left)}`}</span>
                <button className="chip" aria-pressed={mine} onClick={() => { flip(a.album); setSent(false); }}>{mine ? 'Zapisane' : 'Zapisz mnie'}</button>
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
