import type { Metadata } from 'next';
import Table from '@/components/Table';
import { img, PHONE } from '@/lib/base';
export const metadata: Metadata = { title: 'Stolik', description: 'Rezerwacja stolika w Radiowej 58. Połowę miejsc trzymamy dla ludzi z ulicy.' };
export default function Stolik() {
  return (
    <section className="book">
      <div className="wrap book-in">
        <aside>
          <h1>Stolik</h1>
          <p className="lede">{`Połowę miejsc trzymamy dla ludzi z ulicy. Rezerwacja przepada 20 minut po czasie. Grupy większe niż sześć osób: ${PHONE}.`}</p>
          <figure className="ph"><img src={img('k04')} alt="Martini przy świecy na barze" /></figure>
        </aside>
        <Table />
      </div>
    </section>
  );
}
