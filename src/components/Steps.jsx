const STEPS = [
  ['Isi data pesanan', 'Pilih varian, jumlah, lalu isi nama dan nomor WhatsApp.'],
  ['Pilih pembayaran', 'Bayar lewat QRIS, atau centang Cash kalau mau bayar langsung.'],
  ['Kirim ke Admin', 'Tombol WhatsApp mengirim semua datamu dalam satu pesan, admin langsung konfirmasi.'],
];

export default function Steps() {
  return (
    <section id="cara-pesan" className="sect bg-sun py-16">
      <div className="wrap">
        <h2 className="h2">Cara Pesan</h2>
        <ol className="grid gap-7 md:grid-cols-3">
          {STEPS.map(([judul, isi], i) => (
            <li key={judul} data-reveal className="grid grid-cols-[auto_1fr] items-start gap-4">
              <span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-full border-8 border-[#9aa0ad] bg-white font-display text-2xl shadow-[0_0_0_4px_#0a1f44]">{i + 1}</span>
              <div><h3 className="mb-1 text-2xl">{judul}</h3><p>{isi}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}