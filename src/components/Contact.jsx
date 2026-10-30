import { useState } from 'react';
import { SITE } from '../config/site.js';

const IgIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export default function Contact() {
  const [teks, setTeks] = useState('Salin');
  const salin = async () => {
    try { await navigator.clipboard.writeText(SITE.waTampil); setTeks('Tersalin'); } catch { setTeks('Gagal salin'); }
    setTimeout(() => setTeks('Salin'), 1800);
  };
  return (
    <section id="kontak" className="sect py-16">
      <div className="wrap">
        <h2 className="h2">Kontak</h2>
        <p className="mb-3">Hubungi kami:</p>
        <p className="mb-4 flex items-center gap-3 text-xl"><strong>{SITE.waTampil}</strong><button type="button" onClick={salin} className="btn !px-4 !py-1.5 text-base">{teks}</button></p>
        <a href={`https://www.instagram.com/${SITE.instagram}/`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold transition hover:text-denim">
          <IgIcon /><span className="underline">{SITE.instagram}</span>
        </a>
      </div>
    </section>
  );
}