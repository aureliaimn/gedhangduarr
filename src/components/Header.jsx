import logo from '../assets/logo.png';

const LINKS = [['cara-pesan', 'Cara Pesan'], ['menu', 'Produk'], ['pesanan', 'Pemesanan'], ['kontak', 'Kontak']];

export default function Header({ active }) {
  return (
    <header className="sticky top-0 z-20 bg-brand pt-[env(safe-area-inset-top)] shadow-lg shadow-black/20">
      <div className="wrap flex h-[84px] items-center justify-between">
        <a href="#beranda" aria-label="Gedhangduarr, ke beranda" className="transition hover:scale-105">
          <img src={logo} alt="Gedhangduarr" className="h-16 w-auto sm:h-[72px]" />
        </a>
        <nav aria-label="Menu utama" className="flex gap-4 text-sm font-extrabold sm:gap-6 sm:text-base">
          {LINKS.map(([id, nama]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}
              className={`border-b-2 pb-0.5 transition hover:text-white ${active === id ? 'border-sun text-sun' : 'border-transparent text-sun/80'}`}>{nama}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
