import { SITE, BY_ID } from '../config/site.js';

export const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID');
export const makeOrderId = () => {
  const d = new Date(), p = (n) => String(n).padStart(2, '0');
  return `GD-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
};
export const barisPesanan = (rows) => rows.map((r, i) => `${i + 1}. ${BY_ID[r.id].nama} x${r.qty} = ${rupiah(BY_ID[r.id].harga * r.qty)}`);

// metode: 'QRIS' atau 'Cash'
export function buildMessage({ id, form, rows, total, metode }) {
  return [
    `*PESANAN ${SITE.nama.toUpperCase()}*`,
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