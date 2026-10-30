// Semua data yang sering diganti ada di sini.
export const SITE = {
  nama: 'Gedhangduarr', kota: 'Jember', tahun: 2026, instagram: 'gedhangduarr',
  // Tulisan berjalan di atas footer. Ganti, tambah, atau hapus teks di sini.
  marquee: ['Rp8K GEDHANGDUARR', 'JEMBER', '2026', 'PESAN!'],
  wa: import.meta.env.VITE_WA_NUMBER || '6285259889742',
  waTampil: import.meta.env.VITE_WA_DISPLAY || '0852-5988-9742',
  sheetUrl: import.meta.env.VITE_SHEET_URL || '',
};

// Varian Boombana (dipilih satu-satu untuk setiap Boombana)
export const VARIAN = ['Chocolate', 'Strawberry', 'Mix'];

// Add-on: opsional, maksimal 1 per Boombana (berlaku juga untuk Boombana di dalam paket).
// Harga tambahan per add-on = Rp1.000.
export const ADDONS = [
  { id: 'milo', nama: 'Tabur Milo', harga: 1000 },
  { id: 'karamel', nama: 'Karamel', harga: 1000 },
];
export const ADDON_BY_ID = Object.fromEntries(ADDONS.map((a) => [a.id, a]));

// boombana = jumlah Boombana di dalam menu itu (menentukan berapa kali varian dipilih)
export const ITEMS = [
  { id: 'boombana', nama: 'Boombana', harga: 10000, jenis: 'produk', boombana: 1 },
  { id: 'icenana', nama: 'Ice Nana', harga: 8000, jenis: 'produk', boombana: 0 },
  { id: 'paket-mix', nama: 'Boombana + Ice Nana', harga: 17000, jenis: 'paket', boombana: 1 },
  { id: 'paket-3', nama: '3 Paket Boombana', harga: 28000, jenis: 'paket', boombana: 3 },
  { id: 'paket-5', nama: '5 Paket Boombana', harga: 45000, jenis: 'paket', boombana: 5 },
];
export const BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i]));