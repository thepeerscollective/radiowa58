import type { Metadata } from 'next';
import Albums from '@/components/Albums';
import Shelf from '@/components/Shelf';
export const metadata: Metadata = { title: 'Wieczory', description: 'Każdy dzień gra co innego: wtorek polski jazz, środa jeden album w całości, piątek dwa gramofony. Zapisy na środowe odsłuchy.' };
export default function Wieczory() {
  return (
    <>
      <section className="page-h">
        <div className="wrap">
          <h1>Każdy dzień gra co innego</h1>
          <p className="lede">Wtorek polski jazz, środa jeden album w całości, piątek dwa gramofony. W poniedziałek zamknięte, wtedy myjemy płyty.</p>
        </div>
      </section>
      <section className="week"><div className="wrap"><Shelf /></div></section>
      <section className="alb">
        <div className="wrap">
          <div className="sec-h"><h2>Najbliższe środowe odsłuchy</h2><p>Wstęp wolny, ale trzeba się zapisać, bo na kanapach jest dwadzieścia miejsc.</p></div>
          <Albums />
        </div>
      </section>
    </>
  );
}
