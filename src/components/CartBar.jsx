// Pop-up pesanan: muncul di bawah layar (ikut saat scroll) selama ada item di pesanan.
export default function CartBar({ show, count, total }) {
  if (!show) return null;
  return (
    <a href="#pesanan" className="fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 mx-auto flex max-w-[560px] animate-rise items-center justify-between rounded-full bg-ink px-5 py-3.5 font-extrabold text-sun shadow-xl transition duration-150 hover:-translate-y-0.5 hover:bg-deep hover:shadow-2xl active:scale-[0.98]">
      <span><b key={count} className="mr-2 inline-grid h-7 min-w-7 animate-pop place-items-center rounded-full bg-sun text-ink">{count}</b>Lihat pesanan</span>
      <strong>{total}</strong>
    </a>
  );
}
