import Crate from '@/components/Crate';
import Tracklist from '@/components/Tracklist';
import { img, href, LOFTS } from '@/lib/base';
import { ALBUMS } from '@/lib/data';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true"><img src={img('v01')} alt="" /></div>
        <div className="wrap hero-in">
          <div className="hero-txt">
            <p className="eyebrow">Hala B · dawna fabryka radia · Kraków</p>
            <h1>Ciszej przy muzyce.<br /><em>Głośniej przy barze.</em></h1>
            <p className="lede">Listening bar w hali, gdzie w 1958 składano radioodbiorniki. Tysiąc osiemset płyt, wzmacniacz lampowy, koktajle podawane jak kolejne utwory na stronie A.</p>
            <div className="cta"><a className="btn" href={href('/stolik/')}>Zarezerwuj stolik</a><a className="btn ghost" href={href('/karta/')}>Zobacz kartę</a></div>
            <ul className="facts"><li><b>1800</b> płyt</li><li><b>40</b> miejsc</li><li><b>0</b> playlist z telefonu</li></ul>
          </div>
          <Crate />
        </div>
      </section>

      <section className="hall" id="bar">
        <div className="wrap hall-in">
          <figure className="rv ph tall"><img src={img('v06')} alt="Ściana z płytami i drabina w Radiowej 58" /><figcaption>Ściana płyt, od Armstronga do Zappy. Drabina jest dla nas, ale możesz poprosić.</figcaption></figure>
          <div className="hall-txt">
            <p className="eyebrow">Jak tu jest</p>
            <h2>Trzy zasady,<br /><em>reszta wedle uznania.</em></h2>
            <ol className="rules">
              <li className="rv"><b>01</b><span><strong>Płyty gramy w całości.</strong> Nie przeskakujemy utworów. Jak strona A się kończy, ktoś wstaje i ją odwraca.</span></li>
              <li className="rv"><b>02</b><span><strong>Przy głośnikach ciszej.</strong> Kanapy z przodu są do słuchania. Przy barze i pod ścianą można rozmawiać normalnie.</span></li>
              <li className="rv"><b>03</b><span><strong>Prośby na kartce.</strong> Chcesz coś usłyszeć? Napisz tytuł na kartce i zostaw przy gramofonie. Gramy, jak pasuje do wieczoru.</span></li>
            </ol>
            <figure className="rv ph small"><img src={img('v02')} alt="Gramofon i wzmacniacz lampowy" /><figcaption>Wzmacniacz lampowy złożony z części znalezionych w tej hali.</figcaption></figure>
          </div>
        </div>
      </section>

      <section className="menu-pre">
        <div className="wrap">
          <div className="sec-h"><p className="eyebrow">Karta</p><h2>Strona A, <em>sześć utworów.</em></h2><a className="more" href={href('/karta/')}>Cała karta: klasyki, bez procentów, kuchnia →</a></div>
          <Tracklist short />
        </div>
      </section>

      <section className="wed">
        <div className="wrap wed-in">
          <div>
            <p className="eyebrow">Środy, 20:00</p>
            <h2>Jeden album, <em>od pierwszej do ostatniej minuty.</em></h2>
            <p>Gasimy połowę świateł, barman siada z nami. Przez czterdzieści minut nikt nie zamawia i nikt nie mówi. Potem rozmawiamy o płycie, kto chce.</p>
            <a className="btn ghost" href={href('/wieczory/')}>Zapisz się na odsłuch</a>
          </div>
          <ol className="next3">
            {ALBUMS.slice(0, 3).map(a => <li key={a.date} className="rv"><span>{a.date}</span><b>{a.album}</b><small>{a.artist} · {a.year}</small></li>)}
          </ol>
        </div>
      </section>

      <section className="people">
        <div className="wrap">
          <div className="strip">
            <figure className="rv ph"><img src={img('g01')} alt="Goście przy barze" /><figcaption>piątek, 23:40</figcaption></figure>
            <figure className="rv ph"><img src={img('v03')} alt="Para przy stoliku pod ceglaną ścianą" /><figcaption>stolik pod ścianą</figcaption></figure>
            <figure className="rv ph"><img src={img('v04')} alt="Tost z serem i martini" /><figcaption>tost i martini, kuchnia do 23:00</figcaption></figure>
            <figure className="rv ph"><img src={img('g03')} alt="Goście w Radiowej 58" /><figcaption>niedziela, cicho</figcaption></figure>
          </div>
        </div>
      </section>

      <section className="lofts">
        <div className="wrap lofts-in">
          <figure className="rv ph"><img src={img('v07')} alt="Ceglana brama wejściowa nocą" /></figure>
          <div>
            <p className="eyebrow">Piętro wyżej</p>
            <h2>Śpisz w loftach <em>Zakład 58?</em></h2>
            <p>Masz stolik bez rezerwacji, nawet w piątek, i 10% taniej na całą kartę. Pokaż brelok od klucza przy barze, to wystarczy.</p>
            <div className="cta"><a className="btn" href={href('/stolik/')}>Stolik</a><a className="btn ghost" href={LOFTS}>Lofty Zakład 58 ↗</a></div>
          </div>
        </div>
      </section>
    </>
  );
}
