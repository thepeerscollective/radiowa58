'use client';
import { useEffect, useState } from 'react';
import { CLOSED, dm } from '@/lib/dates';

const SPOTS: [string, string, string][] = [
  ['bar', 'Przy barze', 'widać, jak się robi koktajle'],
  ['stolik', 'Stolik pod ścianą', 'cegła, świeca, rozmowa'],
  ['kanapa', 'Kanapa przy głośnikach', 'najlepszy dźwięk, najmniej gadania'],
];
const HOURS = ['18:00', '19:00', '20:00', '21:00', '22:00', '23:00'];
const PL_D = ['nd', 'pon', 'wt', 'śr', 'czw', 'pt', 'sob'];

/** table request: every choice starts empty, examples are only grey placeholders */
export default function Table() {
  const make = () => {
    const out: { k: string; d: string; n: string; closed: string | null }[] = [];
    const t = new Date(); t.setHours(12, 0, 0, 0);
    for (let i = 0; out.length < 12; i++) {
      const x = new Date(t.getTime() + i * 864e5);
      out.push({ k: `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`, d: PL_D[x.getDay()], n: dm(x), closed: CLOSED[dm(x)] ?? (x.getDay() === 1 ? 'zamknięte' : null) });
    }
    return out;
  };
  const [days, setDays] = useState<ReturnType<typeof make>>([]);
  useEffect(() => setDays(make()), []);
  const [day, setDay] = useState<string | null>(null);
  const [hour, setHour] = useState<string | null>(null);
  const [ppl, setPpl] = useState<number | null>(null);
  const [spot, setSpot] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [tel, setTel] = useState('');
  const [loft, setLoft] = useState(false);
  const [loftNo, setLoftNo] = useState('');
  const [note, setNote] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => { if (done) document.querySelector('.booked')?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }, [done]);
  const sun = day ? new Date(day).getDay() === 0 : false;
  const hrs = sun ? HOURS.slice(0, 4) : HOURS;
  const ready = day && hour && ppl && spot && name.trim() && tel.trim() && (!loft || loftNo);
  const dd = days.find(x => x.k === day);
  if (done) return (
    <div className="booked" role="status">
      <div className="tk-big">
        <div className="tk-main">
          <small>Radiowa 58, stolik</small>
          <h3>Stolik czeka</h3>
          <dl>
            <div><dt>Kiedy</dt><dd>{`${dd?.d} ${dd?.n}, ${hour}`}</dd></div>
            <div><dt>Ile osób</dt><dd>{`${ppl === 6 ? '6+' : ppl}`}</dd></div>
            <div><dt>Gdzie</dt><dd>{SPOTS.find(s => s[0] === spot)?.[1]}</dd></div>
            <div><dt>Na kogo</dt><dd>{loft ? `${name}, loft ${loftNo}` : name}</dd></div>
          </dl>
        </div>
        <div className="tk-stub" aria-hidden><b>{dd?.n}</b><span>{hour}</span></div>
      </div>
      <p>Potwierdzimy SMS-em w ciągu godziny. Rezerwacja przepada 20 minut po czasie.</p>
      <button className="btn ghost" onClick={() => setDone(false)}>Zmień coś</button>
    </div>
  );
  return (
    <form className="table" onSubmit={e => { e.preventDefault(); if (ready) setDone(true); }}>
      <fieldset>
        <legend>Kiedy</legend>
        <div className="days">{days.map(x => <button type="button" key={x.k} className="day" disabled={!!x.closed} aria-pressed={day === x.k} title={x.closed ?? undefined} onClick={() => { setDay(x.k); if (hour && new Date(x.k).getDay() === 0 && !HOURS.slice(0, 4).includes(hour)) setHour(null); }}><small>{x.d}</small>{x.n}{x.closed && <i>{x.closed}</i>}</button>)}</div>
        <div className="chips">{hrs.map(h => <button type="button" key={h} className="chip" aria-pressed={hour === h} disabled={!day} onClick={() => setHour(h)}>{h}</button>)}</div>
        {!day && <p className="help">Najpierw dzień. W poniedziałki i w święta zamknięte.</p>}
      </fieldset>
      <fieldset>
        <legend>Ile osób i gdzie</legend>
        <div className="chips">{[1, 2, 3, 4, 5, 6].map(n => <button type="button" key={n} className="chip" aria-pressed={ppl === n} onClick={() => { setPpl(n); if (n > 2 && spot === 'bar') setSpot(null); }}>{n === 6 ? '6+' : n}</button>)}</div>
        <div className="spots">{SPOTS.map(([k, l, d]) => {
          const off = k === 'bar' && !!ppl && ppl > 2;
          return <button type="button" key={k} className="spot" aria-pressed={spot === k} disabled={off} onClick={() => setSpot(k)}><b>{l}</b><small>{off ? 'przy barze najwyżej dwie osoby' : d}</small></button>;
        })}</div>
      </fieldset>
      <fieldset>
        <legend>Na kogo</legend>
        <div className="row2">
          <label><span>Imię</span><input value={name} onChange={e => setName(e.target.value)} placeholder="np. Marta" autoComplete="given-name" /></label>
          <label><span>Telefon</span><input value={tel} onChange={e => setTel(e.target.value)} placeholder="np. 600 100 200" inputMode="tel" autoComplete="tel" /></label>
        </div>
        <label className="check"><input type="checkbox" checked={loft} onChange={e => setLoft(e.target.checked)} /><span>Śpię w loftach Zakładu 58 (stolik bez kolejki i 10% taniej)</span></label>
        {loft && <label><span>Numer loftu</span><select value={loftNo} onChange={e => setLoftNo(e.target.value)}><option value="">wybierz</option>{['01', '02', '03', '04', '05', '06'].map(n => <option key={n} value={n}>Loft {n}</option>)}</select></label>}
        <label><span>Uwagi</span><textarea value={note} onChange={e => setNote(e.target.value)} placeholder="np. urodziny, prosimy o płytę Sade o 21:00" rows={2} /></label>
      </fieldset>
      <div className="send">
        <button className="btn" disabled={!ready}>Poproś o stolik</button>
        <p className="help">{ready ? 'Odpiszemy SMS-em w ciągu godziny.' : 'Wybierz dzień, godzinę, liczbę osób i miejsce, wpisz imię i telefon.'}</p>
      </div>
    </form>
  );
}
