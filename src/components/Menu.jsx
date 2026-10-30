import { ADDONS, ITEMS, VARIAN } from '../config/site.js';
import { rupiah } from '../lib/order.js';

// Foto menu: taruh file di src/assets/menu/ dengan nama sesuai id menu,
// mis. boombana.jpg, icenana.jpg, paket-mix.jpg, paket-3.jpg, paket-5.jpg (png/jpg/jpeg/webp).
const FOTO = import.meta.glob('../assets/menu/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });
const fotoDari = (id) => Object.entries(FOTO).find(([path]) => path.split('/').pop().replace(/\.\w+$/, '') === id)?.[1];

function Card({ item, qty, onTambah }) {
  const src = fotoDari(item.id);
  return (
    <div data-reveal>
      <article className="flex h-full flex-col rounded-3xl bg-denim p-8 text-white outline-dashed outline-2 -outline-offset-[10px] outline-sun transition duration-200 hover:-translate-y-1.5 hover:shadow-xl">
        <div className="mb-5 aspect-[4/3] overflow-hidden rounded-2xl bg-white/15">
          {src ? (
            <img src={src} alt={item.nama} loading="lazy" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
          ) : (
            <div className="grid h-full place-items-center p-3 text-center text-sm font-bold text-white/70">Foto {item.nama}<small className="block font-medium">src/assets/menu/{item.id}.jpg</small></div>
          )}
        </div>
        <h3 className="text-3xl leading-tight text-sun">{item.nama}</h3>
        <p className="mt-3 text-xl font-extrabold">{rupiah(item.harga)}</p>
        {item.boombana > 0 && (
          <p className="mt-2 text-sm text-white/85">
            Varian: {VARIAN.join(', ')}<br />Add-on: Tabur Milo, Karamel (opsional, +Rp1.000/Boombana)
          </p>
        )}
        <div className="mt-auto pt-6">
          <button type="button" className="btn w-full" onClick={() => onTambah(item.id)}>
            {qty ? `Tambah lagi (${qty})` : item.boombana > 0 ? 'Pilih varian' : 'Tambah ke pesanan'}
          </button>
        </div>
      </article>
    </div>
  );
}

export default function Menu({ cart, onTambah }) {
  const list = (jenis) => ITEMS.filter((i) => i.jenis === jenis).map((i) => <Card key={i.id} item={i} qty={cart[i.id]} onTambah={onTambah} />);
  return (
    <section id="menu" className="sect py-16">
      <div className="wrap">
        <h2 className="h2">Menu</h2>
        <div className="grid gap-6 sm:grid-cols-2">{list('produk')}</div>
        <h3 className="mb-5 mt-12 text-3xl">Paket Bundling</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list('paket')}</div>
      </div>
    </section>
  );
}