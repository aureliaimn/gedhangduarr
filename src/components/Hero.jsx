import logo from '../assets/logo.png';
import mascot from '../assets/mascot.png';
import { ITEMS } from '../config/site.js';
import { rupiah } from '../lib/order.js';

export default function Hero() {
  const mulai = Math.min(...ITEMS.filter((i) => i.jenis === 'produk').map((i) => i.harga));
  return (
    <section id="beranda" className="sect overflow-hidden bg-brand pb-16 pt-10 text-sun">
      <div className="wrap grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="mb-4 text-5xl sm:text-6xl">Ledakan Manis di Setiap Gigitan</h1>
          <p className="mb-6 max-w-[30ch] text-lg text-white">Olahan pisang mulai {rupiah(mulai)} aja!</p>
          <a className="btn" href="#menu">Lihat menu</a>
        </div>
        <div className="relative mx-auto w-full max-w-[520px]">
          <img src={logo} alt="Logo Gedhangduarr berbentuk pisang" className="block w-full" />
          <img src={mascot} alt="Maskot monyet memakai kulit pisang sambil melambai" width="646" height="840" className="absolute left-[31%] top-0 w-[38%] origin-[50%_95%] animate-bob" />
        </div>
      </div>
    </section>
  );
}
