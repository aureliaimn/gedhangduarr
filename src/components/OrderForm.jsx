import { useState } from 'react';
import { BY_ID } from '../config/site.js';
import { buildMessage, hargaBaris, labelUnit, makeOrderId, ringkasUnit, rupiah, submitOrder, waLink } from '../lib/order.js';
import PhoneMockup from './PhoneMockup.jsx';
import QrisCard from './QrisCard.jsx';
import mascot from '../assets/mascot.png';

const L = 'mb-1 block text-xs font-extrabold uppercase tracking-wide';
const Star = () => <span className="text-red-600"> *</span>;

// Kartu bernomor, nomornya bergaya kacamata goggle seperti di "Cara Pesan".
// grow = kartu ini yang memanjang/menyusut mengikuti tinggi mockup (isinya scroll kalau kepanjangan).
function Kartu({ no, judul, grow, children }) {
  return (
    <div className={`rounded-3xl bg-paper p-5 text-ink shadow-lg sm:p-6 lg:p-4 ${grow ? 'lg:flex lg:min-h-0 lg:flex-1 lg:flex-col' : ''}`}>
      <div className="mb-4 flex shrink-0 items-center gap-3 lg:mb-3">
        <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-[5px] border-[#9aa0ad] bg-white font-display text-sm shadow-[0_0_0_3px_#0a1f44]">{no}</span>
        <h3 className="flex-1 text-xl">{judul}</h3>
      </div>
      <div className={grow ? 'lg:min-h-0 lg:flex-1 lg:overflow-y-auto' : ''}>{children}</div>
    </div>
  );
}

export default function OrderForm({ rows, total, onQty, onEdit, onHapus }) {
  const [form, setForm] = useState({ nama: '', wa: '' });
  const [cash, setCash] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const metode = cash ? 'Cash' : 'QRIS';
  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setErr(''); };

  async function kirim(e) {
    e.preventDefault();
    const digits = form.wa.replace(/\D/g, '');
    if (!rows.length) return setErr('Pilih menu dulu di bagian Menu.');
    if (!form.nama.trim()) return setErr('Isi nama lengkap dulu.');
    if (digits.length < 9 || digits.length > 15) return setErr('Nomor WhatsApp belum valid. Contoh: 08123456789.');
    setBusy(true); setErr('');
    try {
      const id = makeOrderId();
      await submitOrder({ id, form, rows, total, metode });
      window.location.href = waLink(buildMessage({ id, form, rows, total, metode }));
    } catch {
      setErr('Pesanan gagal terkirim. Cek koneksi lalu coba lagi.'); setBusy(false);
    }
  }

  return (
    <section id="pesanan" className="sect bg-brand py-16 text-white">
      <div className="wrap">
        <div className="mb-10 flex items-end justify-center gap-4">
          <img src={mascot} alt="" width="80" height="104" className="w-16 origin-bottom animate-bob sm:w-20" />
          <div>
            <h2 className="text-4xl text-sun sm:text-5xl">Pemesanan</h2>
            <p className="mt-2">Data di bawah dikirim ke admin lewat WhatsApp.</p>
          </div>
        </div>

        {/* Di layar lebar, form dan mockup sama tinggi (840px). Mockup asli 300px x 628px, diperbesar 1.337x. */}
        <div className="grid gap-8 lg:h-[840px] lg:grid-cols-[minmax(0,1fr)_401px] lg:grid-rows-[minmax(0,1fr)]">
          <form onSubmit={kirim} noValidate className="flex flex-col gap-4 lg:h-full lg:min-h-0 lg:gap-3">
            <Kartu no="1" judul={<>Pilihan Varian &amp; Jumlah<Star /></>} grow>
              {rows.length === 0 ? (
                <div className="grid place-items-center gap-3 rounded-2xl border-2 border-dashed border-ink/25 bg-white/60 px-4 py-8 text-center lg:py-5">
                  <p>Belum ada pesanan.</p>
                  <a href="#menu" className="btn !py-2 text-sm">Pilih menu</a>
                </div>
              ) : (
                <ul className="grid gap-2">
                  {rows.map((r) => (
                    <li key={r.uid} className="rounded-2xl border-2 border-ink/10 bg-white px-4 py-3 lg:py-2">
                      <div className="flex items-start justify-between gap-3">
                        <span className="min-w-0 flex-1">
                          <b className="block leading-tight">{BY_ID[r.id].nama}</b>
                          {r.units.map((u, k) => (
                            <small key={k} className="block text-ink/80">{r.units.length > 1 ? `${labelUnit(r, k)}: ` : ''}{ringkasUnit(u)}</small>
                          ))}
                          <small className="block font-bold">{rupiah(hargaBaris(r))}</small>
                        </span>
                        {r.units.length > 0 ? (
                          <span className="flex shrink-0 items-center gap-1.5">
                            <button type="button" onClick={() => onEdit(r.uid)} className="chip !py-1 text-sm">Ubah</button>
                            <button type="button" aria-label={`Hapus ${BY_ID[r.id].nama}`} onClick={() => onHapus(r.uid)} className="h-8 w-8 rounded-full bg-ink/10 font-extrabold transition hover:bg-red-600 hover:text-white active:scale-90">×</button>
                          </span>
                        ) : (
                          <span className="flex shrink-0 items-center gap-1 rounded-full bg-paper p-1">
                            <button type="button" aria-label={`Kurangi ${BY_ID[r.id].nama}`} className="h-8 w-8 rounded-full font-extrabold transition hover:bg-sun active:scale-90" onClick={() => onQty(r.uid, -1)}>−</button>
                            <output className="w-6 text-center font-extrabold">{r.qty}</output>
                            <button type="button" aria-label={`Tambah ${BY_ID[r.id].nama}`} className="h-8 w-8 rounded-full font-extrabold transition hover:bg-sun active:scale-90" onClick={() => onQty(r.uid, 1)}>+</button>
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Kartu>

            <Kartu no="2" judul="Data Pemesan">
              <div className="grid gap-4 sm:grid-cols-2 lg:gap-3">
                <div>
                  <label className={L} htmlFor="nama">Nama Lengkap<Star /></label>
                  <input id="nama" className="field" value={form.nama} onChange={set('nama')} autoComplete="name" placeholder="Contoh: Aurelia Imani" />
                </div>
                <div>
                  <label className={L} htmlFor="wa">Nomor WhatsApp<Star /></label>
                  <input id="wa" className="field" value={form.wa} onChange={set('wa')} inputMode="tel" autoComplete="tel" placeholder="Contoh: 08123456789" />
                </div>
              </div>
            </Kartu>

            <Kartu no="3" judul="Metode Pembayaran">
              <label className="mb-3 flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-ink/15 bg-white px-4 py-2.5 transition hover:border-ink has-[:checked]:border-brand has-[:checked]:bg-sun/30">
                <input type="checkbox" checked={cash} onChange={(e) => setCash(e.target.checked)} className="h-5 w-5 shrink-0 accent-brand" />
                <span><b className="block leading-tight">Bayar Cash</b><small>Centang kalau mau bayar langsung, tanpa QRIS.</small></span>
              </label>
              {!cash && <QrisCard total={total} />}
            </Kartu>

            <div className="shrink-0 rounded-3xl bg-ink p-5 sm:p-6 lg:p-4">
              <p className="flex items-center justify-between gap-3 text-sun">
                <span className="font-bold">Total Pembayaran</span>
                <strong key={total} className="animate-pop font-display text-3xl font-normal lg:text-2xl">{rupiah(total)}</strong>
              </p>
              <p role="alert" className="min-h-6 pt-2 font-bold text-[#ffb4a2] lg:min-h-5 lg:pt-1">{err}</p>
              <button type="submit" disabled={busy} className="btn mt-1 w-full">{busy ? 'Mengirim pesanan...' : 'Kirim Pesanan via WhatsApp'}</button>
            </div>
          </form>

          {/* HP: mockup tampil di bawah form, di tengah. Laptop: di kanan, diperbesar. */}
          <div className="flex justify-center lg:block">
            <div className="w-[300px] origin-top-left lg:scale-[1.337]"><PhoneMockup pesan={buildMessage({ form, rows, total, metode })} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
