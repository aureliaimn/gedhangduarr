// Semua data yang sering diganti ada di sini.
export const SITE = {
  nama: 'Gedhangduarr', kota: 'Jember', tahun: 2026, instagram: 'gedhangduarr',
  // Tulisan berjalan di atas footer. Ganti, tambah, atau hapus teks di sini.
  marquee: ['LEDAKAN MANIS DI SETIAP GIGITAN'],
  wa: import.meta.env.VITE_WA_NUMBER || '6285259889742',
  waTampil: import.meta.env.VITE_WA_DISPLAY || '0852-5988-9742',
  sheetUrl: import.meta.env.VITE_SHEET_URL || '',
};
export const ITEMS = [
  { id: 'boombana', nama: 'Boombana', harga: 10000, jenis: 'produk' },
  { id: 'icenana', nama: 'Ice Nana', harga: 8000, jenis: 'produk' },
  { id: 'paket-mix', nama: 'Boombana + Ice Nana', harga: 17000, normal: 18000, jenis: 'paket' },
  { id: 'paket-3', nama: '3 Paket Boombana', harga: 28000, normal: 30000, jenis: 'paket' },
  { id: 'paket-5', nama: '5 Paket Boombana', harga: 45000, normal: 50000, jenis: 'paket' },
];
export const BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
