import { useEffect, useRef, useState } from 'react';
import { BY_ID } from './config/site.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Steps from './components/Steps.jsx';
import Menu from './components/Menu.jsx';
import OrderForm from './components/OrderForm.jsx';
import OpsiDialog from './components/OpsiDialog.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CartBar from './components/CartBar.jsx';
import { jumlahItem, kosongUnits, rupiah, totalPesanan } from './lib/order.js';

const SECTIONS = ['beranda', 'cara-pesan', 'menu', 'pesanan', 'kontak'];

export default function App() {
  const [cart, setCart] = useState([]);       // baris pesanan { uid, id, qty, units }
  const [editor, setEditor] = useState(null); // pop-up varian: { id, uid, units } atau null
  const [active, setActive] = useState('beranda');
  const uid = useRef(0);
  const total = totalPesanan(cart);
  const count = jumlahItem(cart);
  const perMenu = cart.reduce((a, r) => ({ ...a, [r.id]: (a[r.id] || 0) + r.qty }), {});

  // Menu berisi Boombana: buka pop-up pilih varian. Menu lain (Ice Nana): langsung tambah.
  const tambah = (id) => {
    const item = BY_ID[id];
    if (item.boombana) return setEditor({ id, uid: null, units: kosongUnits(item.boombana) });
    setCart((c) => (c.some((r) => r.id === id) ? c.map((r) => (r.id === id ? { ...r, qty: r.qty + 1 } : r)) : [...c, { uid: ++uid.current, id, qty: 1, units: [] }]));
  };
  const edit = (u) => { const r = cart.find((x) => x.uid === u); setEditor({ id: r.id, uid: r.uid, units: r.units }); };
  const simpan = (units) => {
    setCart((c) => (editor.uid ? c.map((r) => (r.uid === editor.uid ? { ...r, units } : r)) : [...c, { uid: ++uid.current, id: editor.id, qty: 1, units }]));
    setEditor(null);
  };
  const hapus = (u) => setCart((c) => c.filter((r) => r.uid !== u));
  const ubahQty = (u, d) => setCart((c) => c.flatMap((r) => (r.uid !== u ? [r] : r.qty + d <= 0 ? [] : [{ ...r, qty: r.qty + d }])));

  // Smooth scroll untuk semua link #bagian
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      const t = a && document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', a.hash);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Muncul pelan saat di-scroll + menu aktif sesuai bagian yang sedang dilihat
  useEffect(() => {
    const reveal = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); } }), { threshold: 0.15 });
    document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el));
    const spy = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    SECTIONS.forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    return () => { reveal.disconnect(); spy.disconnect(); };
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header active={active} />
      <main className="flex-1">
        <Hero />
        <Steps />
        <Menu cart={perMenu} onTambah={tambah} />
        <OrderForm rows={cart} total={total} onQty={ubahQty} onEdit={edit} onHapus={hapus} />
        <Contact />
      </main>
      <Footer padded={count > 0} />
      <CartBar show={count > 0 && active !== 'pesanan'} count={count} total={rupiah(total)} />
      <OpsiDialog editor={editor} onClose={() => setEditor(null)} onSimpan={simpan} />
    </div>
  );
}