import type { Metadata } from 'next';
import Tracklist from '@/components/Tracklist';
import { img } from '@/lib/base';
export const metadata: Metadata = { title: 'Karta' };
export default function Karta() {
  return (
    <>
      <section className="page-h">
        <div className="wrap ph-in">
          <div><p className="eyebrow">Karta · jesień 2026</p><h1>Karta, <em>cztery strony.</em></h1><p className="lede">Koktajle ułożone jak utwory na płycie. Długość obok nazwy to mniej więcej tyle, ile pije się ją przy stoliku, a nie przy barze.</p></div>
          <figure className="ph"><img src={img('k01')} alt="Koktajle na barze przy świecach" /></figure>
        </div>
      </section>
      <section className="menu-full"><div className="wrap"><Tracklist /></div></section>
    </>
  );
}
