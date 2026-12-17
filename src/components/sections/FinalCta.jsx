// 12. Final CTA. Tailwind, mobile-first: house links stack on phones, 3 across from 701px.
const DOORS = [
  ['#255DC8', 'Apex Performance', 'Ads, retention, growth plans →', 'apex'],
  ['#FF5A36', 'Hook House', 'UGC and influencers →', 'hook'],
  ['#C6FF3D', 'Pages That Sell', 'Websites that convert →', 'pts'],
];

import { LINKS } from '../../config/site.js';

export default function FinalCta() {
  return (
    <section id="book-section" className="band dark overflow-hidden [background:radial-gradient(900px_500px_at_50%_110%,rgba(37,93,200,.7),transparent_70%),#0B0D12]">
      <div className="wrap flex flex-col items-center text-center">
        <div className="lab" data-r>
          <b>
            <svg className="xmk" aria-hidden="true">
              <use href="#xmk" />
            </svg>
            11
          </b>
          <i></i>The next step
        </div>
        <h2 data-r className="mx-auto !max-w-[19ch]">
          You've met the whole house. <span className="k">Come in.</span>
        </h2>
        <p className="lede mx-auto" data-r>
          Book a free 30-minute growth audit. We'll look at your ads, content and website together and tell
          you the 3 things we'd fix first, whether you hire us or not.
        </p>
        <div className="cta center ctr" data-r>
          <a className="btn big book" id="finalBtn" href="#book">
            Book my free growth audit <span className="ar">→</span>
          </a>
          <span className="c">We'd prefer you hire us. Obviously.</span>
        </div>
        <div data-r className="mt-10 grid w-full max-w-[900px] grid-cols-1 gap-3 md:grid-cols-3">
          {DOORS.map(([dc, name, line, key]) => (
            <a key={key} href={LINKS[key]} target="_blank" rel="noopener" style={{ '--dc': dc }}
              className="flex flex-col gap-1 rounded-[18px] border border-line-dark bg-white/[.03] p-[18px] text-left no-underline transition-[border-color,transform] duration-[250ms] hover:-translate-y-[3px] hover:border-[var(--dc)]">
              <b className="flex items-center gap-2 text-[17px]">
                <i className="h-[9px] w-[9px] rounded-full bg-[var(--dc)]"></i>{name}
              </b>
              <span className="text-[14px] text-slate-2">{line}</span>
            </a>
          ))}
        </div>
        <p className="cta center" style={{ marginTop: '28px' }}>
          <small>
            We take 4 new brands a quarter. That's not fake scarcity. It's how many we can grow properly.
          </small>
        </p>
      </div>
    </section>
  );
}
