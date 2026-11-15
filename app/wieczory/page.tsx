import type { Metadata } from 'next';
import Albums from '@/components/Albums';
import { NIGHTS } from '@/lib/data';
import { img } from '@/lib/base';
export const metadata: Metadata = { title: 'Wieczory' };
export default function Wieczory() {
  return (
    <>
      <section className="page-h">
        <div className="wrap ph-in">
          <div><p className="eyebrow">Wieczory</p><h1>Każdy dzień <em>gra co innego.</em></h1><p className="lede">Wtorek polski jazz, środa jeden album w całości, piątek dwa gramofony. W poniedziałek zamknięte, wtedy myjemy płyty.</p></div>
          <figure className="ph"><img src={img('v02')} alt="Gramofon i wzmacniacz" /></figure>
        </div>
      </section>
      <section className="week">
        <div className="wrap">
          <ol className="week-l">
            {NIGHTS.map(n => <li key={n.d} className="rv"><span className="wd">{n.d}</span><span className="wt"><b>{n.title}</b><small>{n.who}</small></span><span className="ww">{n.what}</span><span className="wh">{n.hrs}</span></li>)}
          </ol>
        </div>
      </section>
      <section className="alb">
        <div className="wrap">
          <div className="sec-h"><p className="eyebrow">Środy, 20:00</p><h2>Odsłuchy <em>do świąt.</em></h2><p className="more">Wstęp wolny, zapis, bo jest dwadzieścia miejsc na kanapach.</p></div>
          <Albums />
        </div>
      </section>
    </>
  );
}
