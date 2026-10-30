import { SITE, BY_ID, ADDON_BY_ID } from '../config/site.js';

export const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID');
export const makeOrderId = () => {
  const d = new Date(), p = (n) => String(n).padStart(2, '0');
  return `GD-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
};

// Satu baris pesanan = { uid, id, qty, units }. units = daftar Boombana: { varian, addon } (addon: id add-on atau '' = tanpa)
export const kosongUnits = (n) => Array.from({ length: n }, () => ({ varian: '', addon: '' }));
const hargaAddon = (u) => (u.addon ? ADDON_BY_ID[u.addon].harga : 0);
export const hargaBaris = (r) => BY_ID[r.id].harga * r.qty + r.units.reduce((a, u) => a + hargaAddon(u), 0);
export const totalPesanan = (rows) => rows.reduce((a, r) => a + hargaBaris(r), 0);
export const jumlahItem = (rows) => rows.reduce((a, r) => a + r.qty, 0);

export const namaAddon = (k) => { const a = ADDON_BY_ID[k]; return a.harga ? `${a.nama} (+${rupiah(a.harga)})` : a.nama; };
export const ringkasUnit = (u) => [u.varian, u.addon && namaAddon(u.addon)].filter(Boolean).join(' + ');
export const labelUnit = (r, i) => (r.units.length > 1 ? `Boombana ${i + 1}` : 'Boombana');

export const barisPesanan = (rows) => rows.flatMap((r, i) => [
  `${i + 1}. ${BY_ID[r.id].nama} x${r.qty} = ${rupiah(hargaBaris(r))}`,
  ...r.units.map((u, k) => `   - ${r.units.length > 1 ? `${labelUnit(r, k)}: ` : ''}${ringkasUnit(u)}`),
]);

// metode: 'QRIS' atau 'Cash'
export function buildMessage({ id, form, rows, total, metode }) {
  return [
    `*PESANAN BARU ${SITE.nama.toUpperCase()}*`,
    id && `No. Pesanan: ${id}`,
    '',
    `Nama Lengkap: ${form.nama.trim() || '-'}`,
    `Nomor WhatsApp: ${form.wa.trim() || '-'}`,
    '',
    'Pilihan Varian & Jumlah:', ...(rows.length ? barisPesanan(rows) : ['-']),
    '',
    `Total Pembayaran: ${rupiah(total)}`,
    `Metode Pembayaran: ${metode}`,
  ].filter((x) => typeof x === 'string').join('\n');
}
export const waLink = (text) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;

// Catat pesanan ke Google Sheets lewat Apps Script. Body string = "simple request", tanpa preflight CORS.
// Kalau VITE_SHEET_URL belum diisi, langkah ini dilewati.
export async function submitOrder({ id, form, rows, total, metode }) {
  if (!SITE.sheetUrl) return;
  const res = await fetch(SITE.sheetUrl, {
    method: 'POST',
    body: JSON.stringify({ id, nama: form.nama.trim(), wa: form.wa.trim(), pesanan: barisPesanan(rows).join('\n'), total, metode }),
  });
  const j = await res.json();
  if (!j.ok) throw new Error(j.error || 'Gagal menyimpan');
}