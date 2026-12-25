'use client';
import { useEffect, useState } from 'react';
import { ALBUMS } from '@/lib/data';
import { wednesdays } from '@/lib/dates';

/** the next three Wednesday listenings, dated on the day you look */
export default function Upcoming() {
  const [d, setD] = useState<string[]>([]);
  useEffect(() => setD(wednesdays(new Date(), 3)), []);
  return (
    <ol className="tix">
      {ALBUMS.slice(0, 3).map((a, i) => <li key={a.album} className="ticket"><span className="ad"><b>{d[i] ?? ' '}</b><small>środa, 20:00</small></span><span className="aa"><b>{a.album}</b><small>{`${a.artist}, ${a.year}`}</small></span></li>)}
    </ol>
  );
}
