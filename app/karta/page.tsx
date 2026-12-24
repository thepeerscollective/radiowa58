import type { Metadata } from 'next';
import Tracklist from '@/components/Tracklist';
export const metadata: Metadata = { title: 'Karta', description: 'Karta Radiowej 58 wydrukowana jak tył okładki: strona A to nasze koktajle, strona B klasyki i napoje bez alkoholu, we wkładce kuchnia.' };
export default function Karta() {
  return (
    <>
      <section className="page-h">
        <div className="wrap">
          <h1>Karta</h1>
          <p className="lede">Wydrukowana jak tył okładki. Strona A to koktajle, które wymyśliliśmy przy tym barze, strona B to klasyki i napoje bez alkoholu, a we wkładce jest kuchnia.</p>
          <p className="credits">Za barem: Kuba Lis i Ola Wierzbicka. Płyty wybiera ten, kto akurat stoi przy gramofonie.</p>
        </div>
      </section>
      <section className="menu-full"><div className="wrap"><Tracklist /></div></section>
    </>
  );
}
