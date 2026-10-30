import { useRef } from 'react';
import qris from '../assets/qris.png';
import { rupiah } from '../lib/order.js';

export default function QrisCard({ total }) {
  const dlg = useRef(null);
  return (
    <div className="grid gap-3 sm:grid-cols-[auto_1fr] sm:items-center">
      <button type="button" onClick={() => dlg.current.showModal()} aria-label="Perbesar QRIS" className="mx-auto overflow-hidden rounded-2xl border-2 border-ink/10 bg-white p-1 transition hover:scale-[1.03]">
        <img src={qris} alt="Kode QRIS Gedhangduarr" className="h-32 w-28 object-contain" />
      </button>
      <div>
        <p className="font-extrabold">Scan QRIS <span className="text-denim">Gedhangduarr</span></p>
        <ol className="my-2 list-decimal space-y-0.5 pl-5 text-sm">
          <li>Scan atau simpan kode QRIS.</li>
          <li>Bayar sesuai total <strong>{rupiah(total)}</strong>, lalu kirim pesanan.</li>
          <li>Jangan lupa kirim bukti pembayaran di WA.</li>
        </ol>
        <div className="flex gap-2 text-sm">
          <a href={qris} download="QRIS-Gedhangduarr.png" className="chip">Simpan QRIS</a>
          <button type="button" onClick={() => dlg.current.showModal()} className="chip">Perbesar</button>
        </div>
      </div>
      <dialog ref={dlg} onClick={(e) => e.target === dlg.current && dlg.current.close()} className="max-h-[92vh] max-w-[92vw] rounded-2xl p-3">
        <img src={qris} alt="Kode QRIS diperbesar" className="max-h-[80vh] max-w-full" />
        <button type="button" onClick={() => dlg.current.close()} className="btn mt-3 w-full">Tutup</button>
      </dialog>
    </div>
  );
}