import { useEffect, useRef, useState } from 'react';
import { ADDONS, BY_ID, VARIAN } from '../config/site.js';
import { hargaBaris, labelUnit, rupiah } from '../lib/order.js';

const CHIP = 'relative cursor-pointer rounded-full border-2 border-ink/20 bg-white px-3 py-1.5 text-sm font-bold transition hover:border-ink has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-[#ff9f00]';

// Pop-up pilih varian + add-on untuk tiap Boombana. editor = { id, uid, units } atau null (tertutup).
export default function OpsiDialog({ editor, onClose, onSimpan }) {
  const dlg = useRef(null);
  const [units, setUnits] = useState([]);
  const item = editor && BY_ID[editor.id];

  useEffect(() => {
    const d = dlg.current;
    if (editor) { setUnits(editor.units); if (!d.open) d.showModal(); }
    else if (d.open) d.close();
  }, [editor]);

  const ubah = (i, patch) => setUnits((us) => us.map((u, j) => (j === i ? { ...u, ...patch } : u)));
  const lengkap = units.length > 0 && units.every((u) => u.varian);
  const baris = item && { id: editor.id, qty: 1, units };

  return (
    <dialog ref={dlg} onClose={onClose} onClick={(e) => e.target === dlg.current && onClose()} className="m-auto max-h-[90dvh] w-[min(560px,calc(100vw-2rem))] overflow-hidden rounded-3xl bg-paper p-0 text-ink backdrop:bg-black/60">
      {item && (
        <div className="flex max-h-[90dvh] flex-col">
          <div className="shrink-0 border-b-2 border-ink/10 p-5">
            <h3 className="text-2xl">{item.nama}</h3>
            <p className="mt-1 text-sm">Pilih varian untuk tiap Boombana. Add-on opsional, maksimal 1 per Boombana.</p>
          </div>
          <div className="relative grid min-h-0 flex-1 content-start gap-3 overflow-y-auto p-5">
            {units.map((u, i) => (
              <fieldset key={i} className="rounded-2xl border-2 border-ink/10 bg-white p-3">
                <legend className="px-1 font-extrabold">{labelUnit(baris, i)}</legend>
                <div className="flex flex-wrap gap-2">
                  {VARIAN.map((v) => (
                    <label key={v} className={`${CHIP} has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-white`}>
                      <input type="radio" className="sr-only" name={`varian-${i}`} checked={u.varian === v} onChange={() => ubah(i, { varian: v })} />{v}
                    </label>
                  ))}
                </div>
                <p className="mb-1.5 mt-3 text-xs font-extrabold uppercase tracking-wide">Add-on (opsional, maks 1)</p>
                <div className="flex flex-wrap gap-2">
                  {[{ id: '', nama: 'Tanpa add-on', harga: 0 }, ...ADDONS].map((a) => (
                    <label key={a.id} className={`${CHIP} has-[:checked]:border-ink has-[:checked]:bg-sun`}>
                      <input type="radio" className="sr-only" name={`addon-${i}`} checked={u.addon === a.id} onChange={() => ubah(i, { addon: a.id })} />
                      {a.nama}{a.harga ? ` (+${rupiah(a.harga)})` : ''}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t-2 border-ink/10 p-5">
            <div>
              <strong className="text-xl">{rupiah(hargaBaris(baris))}</strong>
              {!lengkap && <small className="block text-[#8a2a00]">Pilih varian di semua Boombana dulu.</small>}
            </div>
            <span className="flex gap-2">
              <button type="button" onClick={onClose} className="chip">Batal</button>
              <button type="button" disabled={!lengkap} onClick={() => onSimpan(units)} className="btn !py-2 text-sm">{editor.uid ? 'Simpan' : 'Tambah ke pesanan'}</button>
            </span>
          </div>
        </div>
      )}
    </dialog>
  );
}