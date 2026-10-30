/**
 * Cara pasang:
 * 1. Buat Google Sheet baru, lalu Extensions > Apps Script, tempel kode ini.
 * 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 3. Salin URL /exec ke VITE_SHEET_URL di file .env website.
 * Setiap ubah kode, buat deployment baru (New version).
 * Kalau sheet "Pesanan" lama masih punya kolom Alamat/Bukti, hapus sheet itu agar header baru dibuat.
 */
const SHEET = 'Pesanan';
const HEADER = ['Waktu', 'No. Pesanan', 'Nama', 'No. WhatsApp', 'Pesanan', 'Total', 'Metode Pembayaran', 'Status'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
    if (sh.getLastRow() === 0) sh.appendRow(HEADER);
    sh.appendRow([new Date(), d.id, d.nama, "'" + d.wa, d.pesanan, d.total, d.metode || 'QRIS', 'Menunggu konfirmasi']);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally { lock.releaseLock(); }
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }