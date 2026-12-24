import Sleeve from '@/components/Sleeve';
import Shelf from '@/components/Shelf';
import Tracklist from '@/components/Tracklist';
import { img, href, LOFTS } from '@/lib/base';
import { ALBUMS } from '@/lib/data';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-txt">
            <h1>Płytę gramy od początku do końca</h1>
            <p className="lede">Listening bar w hali B dawnej fabryki radia. Przez cały wieczór leci jedna płyta naraz, przy kanapach rozmawia się ciszej, a karta jest wydrukowana jak tył okładki.</p>
            <div className="cta"><a className="btn" href={href('/stolik/')}>Zarezerwuj stolik</a><a className="btn ghost" href={href('/karta/')}>Karta</a></div>
          </div>
          <Sleeve />
        </div>
      </section>

      <section className="week" id="bar">
        <div className="wrap">
          <div className="sec-h"><h2>Na półce w tym tygodniu</h2><p>Każdy wieczór ma swoją okładkę. Odwróć jedną, a z tyłu przeczytasz, kto gra i do której.</p></div>
          <Shelf />
          <p className="closed hand">w poniedziałek zamknięte, wtedy myjemy płyty</p>
        </div>
      </section>

      <section className="menu-pre">
        <div className="wrap">
          <div className="sec-h"><h2>Karta, strona A</h2><p>Nasze koktajle. Klasyki, napoje bez alkoholu i kuchnia są na stronie B i we wkładce. <a href={href('/karta/')}>Cała karta</a></p></div>
          <Tracklist short />
        </div>
      </section>

      <section className="wed">
        <div className="wrap wed-in">
          <div>
            <h2>W środę jeden album w całości</h2>
            <p>O 20:00 gasimy połowę świateł, a barman siada z nami. Przez czterdzieści minut nikt nie zamawia i nikt nie rozmawia. Potem gadamy o płycie, kto chce.</p>
            <a className="btn ghost" href={href('/wieczory/')}>Zapisz się na odsłuch</a>
          </div>
          <ol className="tix">
            {ALBUMS.slice(0, 3).map(a => <li key={a.date} className="ticket"><span className="ad"><b>{a.date}</b><small>środa, 20:00</small></span><span className="aa"><b>{a.album}</b><small>{`${a.artist}, ${a.year}`}</small></span></li>)}
          </ol>
        </div>
      </section>

      <section className="sheet">
        <div className="wrap">
          <div className="sec-h"><h2>Stykówka z jednego wieczoru</h2><p>Zdjęcia z piątku, od otwarcia do ostatniej płyty.</p></div>
          <div className="contact">
            {([['v01', 'Bar i ściana płyt w hali B', '18:10'], ['v02', 'Gramofon i wzmacniacz lampowy', '19:30'], ['v05', 'Skórka pomarańczy opalana nad Old Fashioned', '21:05'], ['v03', 'Para przy stoliku pod ceglaną ścianą', '22:40'], ['v04', 'Tost z serem i martini', '23:15'], ['v07', 'Ceglana brama od dziedzińca', '01:50']] as const).map(([n, a, t]) => (
              <figure key={n}><img src={img(n)} alt={a} loading="lazy" /><figcaption>{t}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>

      <section className="lofts">
        <div className="wrap lofts-in">
          <div className="fob" aria-hidden><span>58</span><i>Zakład</i></div>
          <div>
            <h2>Śpisz piętro wyżej, w loftach Zakład 58?</h2>
            <p>Pokaż przy barze brelok od klucza. Masz stolik bez rezerwacji, nawet w piątek, i 10% taniej na całą kartę.</p>
            <div className="cta"><a className="btn" href={href('/stolik/')}>Stolik</a><a className="btn ghost" href={LOFTS}>Lofty Zakład 58</a></div>
          </div>
        </div>
      </section>
    </>
  );
}
