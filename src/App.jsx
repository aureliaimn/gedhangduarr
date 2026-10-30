import { useEffect, useState } from 'react';
import { ITEMS, BY_ID } from './config/site.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Steps from './components/Steps.jsx';
import Menu from './components/Menu.jsx';
import OrderForm from './components/OrderForm.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CartBar from './components/CartBar.jsx';
import { rupiah } from './lib/order.js';

const SECTIONS = ['beranda', 'cara-pesan', 'menu', 'pesanan', 'kontak'];

export default function App() {
  const [cart, setCart] = useState({});
  const [active, setActive] = useState('beranda');
  const rows = ITEMS.filter((i) => cart[i.id]).map((i) => ({ id: i.id, qty: cart[i.id] }));
  const total = rows.reduce((a, r) => a + BY_ID[r.id].harga * r.qty, 0);
  const count = rows.reduce((a, r) => a + r.qty, 0);

  // Tambah/kurangi item. Qty 0 = item dihapus dari pesanan.
  const ubah = (id, d) => setCart((c) => {
    const q = (c[id] || 0) + d, n = { ...c };
    if (q <= 0) delete n[id]; else n[id] = q;
    return n;
  });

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
        <Menu cart={cart} onTambah={(id) => ubah(id, 1)} />
        <OrderForm rows={rows} ubah={ubah} total={total} />
        <Contact />
      </main>
      <Footer padded={count > 0} />
      <CartBar show={count > 0 && active !== 'pesanan'} count={count} total={rupiah(total)} />
    </div>
  );
}
