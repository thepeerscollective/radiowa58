import type { Metadata } from 'next';
import Table from '@/components/Table';
import { img, PHONE } from '@/lib/base';
export const metadata: Metadata = { title: 'Stolik' };
export default function Stolik() {
  return (
    <section className="book">
      <div className="wrap book-in">
        <aside>
          <p className="eyebrow">Stolik</p>
          <h1>Zarezerwuj <em>stolik.</em></h1>
          <p className="lede">Trzymamy połowę miejsc dla ludzi z ulicy. Rezerwacja przepada 20 minut po czasie. Grupy powyżej sześciu osób: {PHONE}.</p>
          <figure className="ph"><img src={img('k04')} alt="Koktajl przy świecy" /></figure>
        </aside>
        <Table />
      </div>
    </section>
  );
}
