import { useState } from 'react';
import logo from '../assets/logo.png';

const LINKS = [['cara-pesan', 'Cara Pesan'], ['menu', 'Produk'], ['pesanan', 'Pemesanan'], ['kontak', 'Kontak']];

export default function Header({ active }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-brand pt-[env(safe-area-inset-top)] shadow-lg shadow-black/20">
      <div className="wrap relative flex h-[84px] items-center justify-between">
        <a href="#beranda" aria-label="Gedhangduarr, ke beranda" className="transition hover:scale-105">
          <img src={logo} alt="Gedhangduarr" className="h-16 w-auto sm:h-[72px]" />
        </a>

        <nav aria-label="Menu utama" className="hidden gap-4 text-sm font-extrabold sm:flex sm:gap-6 sm:text-base">
          {LINKS.map(([id, nama]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={`border-b-2 pb-0.5 transition hover:text-white ${active === id ? 'border-sun text-sun' : 'border-transparent text-sun/80'}`}
            >
              {nama}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-sun/50 bg-white/5 sm:hidden"
        >
          <span className="relative flex h-5 w-6 flex-col justify-center gap-1.5">
            <span className={`block h-0.5 w-full rounded-full bg-sun transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-full rounded-full bg-sun transition ${open ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`block h-0.5 w-full rounded-full bg-sun transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </span>
        </button>

        {open && (
          <nav aria-label="Menu mobile" className="absolute inset-x-0 top-full z-30 border-t border-white/10 bg-brand py-3 shadow-lg shadow-black/20 sm:hidden">
            <div className="wrap flex flex-col gap-2 pb-1">
              {LINKS.map(([id, nama]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? 'page' : undefined}
                  className={`rounded-xl px-3 py-2 text-base font-extrabold transition ${active === id ? 'bg-sun text-ink' : 'text-sun/90 hover:bg-white/5 hover:text-white'}`}
                >
                  {nama}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
