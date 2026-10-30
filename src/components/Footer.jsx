import { SITE } from '../config/site.js';

export default function Footer({ padded }) {
  const item = (SITE.marquee.join(' • ') + ' • ').repeat(6);
  return (
    <>
      <div aria-hidden="true" className="overflow-hidden whitespace-nowrap border-y-[3px] border-ink bg-sun py-2 font-display text-2xl">
        <div className="inline-flex animate-run"><span>{item}</span><span>{item}</span></div>
      </div>
      <footer className={`bg-deep pt-5 text-center text-xs text-white sm:text-sm ${padded ? 'pb-24' : 'pb-5'}`}>
        <div className="wrap">© {SITE.tahun} {SITE.nama}. All rights reserved.</div>
      </footer>
    </>
  );
}