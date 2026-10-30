import { useEffect, useRef } from 'react';
import avatar from '../assets/logo-circle.png';

// Mockup iPhone 17 Pro Max (rangka titanium, Dynamic Island, rasio layar 1320x2868)
// dengan tampilan chat WhatsApp versi iOS dan bubble gaya iMessage.
const BLUE = '#007aff';
const FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif';

// Format WhatsApp: *teks* jadi huruf tebal
const fmt = (t) => t.split(/(\*[^*\n]+\*)/g).map((p, i) => (p.length > 2 && p.startsWith('*') && p.endsWith('*') ? <b key={i}>{p.slice(1, -1)}</b> : p));

const Btn = ({ side, top, h }) => (
  <span aria-hidden="true" style={{ top, height: h }} className={`absolute w-[3px] bg-[#8d8982] ${side === 'l' ? '-left-[3px] rounded-l' : '-right-[3px] rounded-r'}`} />
);

// Bubble ala iMessage: keluar biru, masuk putih, ada ekor, tanpa jam/centang
function Bubble({ masuk, children }) {
  const warna = masuk ? '#ffffff' : BLUE;
  return (
    <div
      style={{ background: warna }}
      className={`relative max-w-[78%] rounded-[18px] px-3 py-1.5 text-[12.5px] leading-[1.3] ${
        masuk ? 'self-start rounded-bl-[4px] text-black' : 'self-end rounded-br-[4px] text-white'
      }`}
    >
      <svg
        viewBox="0 0 10 14"
        width="10"
        height="14"
        fill={warna}
        aria-hidden="true"
        className={`absolute bottom-0 ${masuk ? '-left-[7px] -scale-x-100' : '-right-[7px]'}`}
      >
        <path d="M0 0H3C3 7 5.5 11.5 10 13.5C5.5 14.5 1.5 13.5 0 11Z" />
      </svg>
      <p className="whitespace-pre-wrap break-words">{children}</p>
    </div>
  );
}

export default function PhoneMockup({ pesan }) {
  const chat = useRef(null);
  // Chat mulai dari atas; kalau pesan panjang, otomatis scroll ke pesan terbaru
  useEffect(() => { chat.current.scrollTop = chat.current.scrollHeight; }, [pesan]);

  return (
    // Pembungkus: bikin mockup selalu di tengah, apa pun parent-nya
    <div className="flex w-full justify-center">
      <div role="img" aria-label="Pratinjau chat WhatsApp ke admin di iPhone 17 Pro Max" className="relative w-[300px] max-w-full shrink-0">
        <Btn side="l" top={92} h={30} /><Btn side="l" top={140} h={48} /><Btn side="l" top={200} h={48} />
        <Btn side="r" top={160} h={80} /><Btn side="r" top={300} h={56} />
        <div className="rounded-[3.2rem] bg-gradient-to-br from-[#d9d5ce] via-[#8d8982] to-[#cdc9c2] p-[3px] shadow-2xl">
          <div className="rounded-[3.1rem] bg-black p-[7px]">
            <div style={{ fontFamily: FONT }} className="relative flex aspect-[1320/2868] flex-col overflow-hidden rounded-[2.5rem] bg-[#f6f6f6] text-black">
              {/* Dynamic Island */}
              <span className="absolute left-1/2 top-[9px] z-10 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />

              {/* Status bar iOS */}
              <div className="flex items-center justify-between px-7 pb-1 pt-[14px] text-[13px] font-semibold">
                <span>9:41</span>
                <span className="flex items-center gap-[5px]">
                  <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor" aria-hidden="true"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1-1.1A10.1 10.1 0 0 0 8 .7 10.1 10.1 0 0 0 1 3.5l1 1.1a8.6 8.6 0 0 1 6-2.4z" /><path d="M8 5.9c1.3 0 2.5.5 3.4 1.3l1-1.1A7 7 0 0 0 8 4.4a7 7 0 0 0-4.4 1.7l1 1.1c.9-.8 2.1-1.3 3.4-1.3z" /><circle cx="8" cy="9.4" r="1.4" /></svg>
                  <svg width="27" height="13" viewBox="0 0 27 13" fill="currentColor" aria-hidden="true"><rect x=".5" y=".5" width="22" height="12" rx="3.6" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="19" height="9" rx="2.3" /><path d="M24 4.5v4c.8-.3 1.5-1.1 1.5-2s-.7-1.7-1.5-2z" opacity=".5" /></svg>
                </span>
              </div>

              {/* Header chat WhatsApp iOS */}
              <div className="flex items-center gap-1.5 border-b border-black/10 bg-[#f6f6f6] px-2 pb-2 pt-1">
                <span className="flex items-center gap-1" style={{ color: BLUE }}>
                  <svg width="10" height="17" viewBox="0 0 10 17" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8.5 1.5 1.5 8.5l7 7" /></svg>
                  <span className="text-[13px]">Chats</span>
                </span>
                <img src={avatar} alt="" className="h-8 w-8 rounded-full" />
                <div className="min-w-0 flex-1 leading-tight">
                  <b className="block truncate text-[13px] font-semibold">Gedhangduarr</b>
                  <small className="text-[10px] text-black/50">online</small>
                </div>
                <span className="flex items-center gap-3.5" style={{ color: BLUE }}>
                  <svg width="22" height="16" viewBox="0 0 22 16" fill="currentColor" aria-hidden="true"><rect x="0" y="1" width="14" height="14" rx="3.5" /><path d="M16 6.2 21 3v10l-5-3.2z" /></svg>
                  <svg width="19" height="19" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5.6 1.5 3.4 1.9C2.2 2.2 1.4 3.4 1.7 4.8c1.5 6.7 6.8 12 13.5 13.5 1.4.3 2.6-.5 2.9-1.7l.4-2.2-4-1.7-1.9 1.9C9.9 13.4 7.7 11.2 6.4 8.5l1.9-1.9z" /></svg>
                </span>
              </div>

              {/* Area chat */}
              <div ref={chat} className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto bg-[#efeae2] px-3 pb-2 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,.04) 1px, transparent 1px)', backgroundSize: '14px 14px' }}>
                <p className="mx-auto mb-1 rounded-md bg-[#fff3c5] px-2 py-1 text-center text-[9px] leading-snug text-[#54656f]">Pesan dan panggilan terenkripsi end-to-end.</p>
                <p className="mx-auto rounded-md bg-white/90 px-2 py-0.5 text-[9px] text-[#54656f]">Hari ini</p>
                <Bubble masuk>Halo! Mau pesan apa hari ini?</Bubble>
                <Bubble>{fmt(pesan)}</Bubble>
              </div>

              {/* Kolom ketik + home indicator */}
              <div className="border-t border-black/10 bg-[#f6f6f6] px-2.5 pt-2">
                <div className="flex items-center gap-2.5" style={{ color: BLUE }}>
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M11 4v14M4 11h14" /></svg>
                  <span className="flex h-8 flex-1 items-center justify-between rounded-full border border-black/15 bg-white px-3 text-[12px] text-black/35">
                    Pesan
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#8e8e93" strokeWidth="1.3" aria-hidden="true"><circle cx="8" cy="8" r="6.5" /><path d="M5 9.5c.8 1.2 1.7 1.7 3 1.7s2.2-.5 3-1.7M5.8 6v1M10.2 6v1" strokeLinecap="round" /></svg>
                  </span>
                  <svg width="22" height="18" viewBox="0 0 22 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M2 5.5A2 2 0 0 1 4 3.5h2.2l1.3-2h7l1.3 2H18a2 2 0 0 1 2 2V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" /><circle cx="11" cy="9.5" r="3.6" /></svg>
                  <svg width="16" height="22" viewBox="0 0 16 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><rect x="4.5" y="1.5" width="7" height="12" rx="3.5" /><path d="M1.5 10.5a6.5 6.5 0 0 0 13 0M8 17v3.5" /></svg>
                </div>
                <span className="mx-auto mb-1.5 mt-2 block h-1 w-28 rounded-full bg-black" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
