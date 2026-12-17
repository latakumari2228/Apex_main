// 7. Results. Tailwind, mobile-first: cards stack on phones, 3 across from 981px (xl).
// The bars grow when the reveal script adds .in to the card (group-[.in]/rc variant).
import { LINKS } from '../../config/site.js';

const TAG = {
  ap: ['Apex Performance', 'bg-[#E6EEFB] text-[#1B4AA6]'],
  hh: ['Hook House', 'bg-[#FFE8E2] text-[#B3341A]'],
  pts: ['Pages That Sell', 'bg-[#F0FFD0] text-[#3F5A06]'],
};
const CARDS = [
  {
    r: undefined, cat: "Women's wear", big: '$100K in sales in 100 days.',
    bars: [['Before', '45%', '2.1x ROAS'], ['After', '100%', '4.7x ROAS', true]],
    how: 'What did it:', text: <>a buying journey instead of "SALE" ads, a 300+ variant catalogue made findable, influencer content feeding the ads, and WhatsApp and email retention.</>,
    tags: ['ap', 'hh'],
  },
  {
    r: '2', cat: 'Tech accessories', big: '₹2.5L → ₹45L a month in 11 months.',
    bars: [['Month 0', '6%', '₹2.5L'], ['Month 11', '100%', '₹45L', true]],
    how: 'What did it:', text: <>50+ UGC pieces to build trust, budget moved to the 20% of products doing 80% of sales, a clear USP and a retention system.</>,
    tags: ['ap', 'hh'],
  },
  {
    r: '3', cat: 'Our own store', big: '₹1 Cr+ a month. Our money, our risk.',
    bars: [['Monthly', '100%', '₹1 Cr+', true]],
    how: 'Why it matters:',
    text: <>this is where every playbook gets tested before we suggest it to you. If it doesn't work on our store, you never hear about it.{' '}<span className="m">If it does, you get it first.</span></>,
    tags: ['ap', 'hh', 'pts'],
  },
];

export default function Results() {
  return (
    <section className="band" id="results">
      <div className="wrap">
        <div className="lab" data-r>
          <b>
            <svg className="xmk" aria-hidden="true">
              <use href="#xmk" />
            </svg>
            06
          </b>
          <i></i>Selected results
        </div>
        <h2 data-r>
          Results. The only part of any website <span className="k">anyone actually believes.</span>
        </h2>
        <div className="mt-[52px] grid grid-cols-1 gap-[18px] xl:grid-cols-3">
          {CARDS.map((c) => (
            <article key={c.cat} data-r={c.r}
              className="rc group/rc flex flex-col gap-3 rounded-3xl border border-line bg-white p-[26px] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(37,93,200,.55)]">
              <span className="text-[13px] font-semibold text-slate">{c.cat}</span>
              <p className="text-[clamp(28px,2.8vw,38px)] font-semibold leading-[1.05] tracking-[-.04em]">{c.big}</p>
              <div className="mt-1.5 grid gap-2">
                {c.bars.map(([label, w, val, after]) => (
                  <div key={label} className="grid grid-cols-[62px_minmax(0,1fr)_auto] items-center gap-2.5 text-[13px] text-slate">
                    <span>{label}</span>
                    <i className="relative block h-3 overflow-hidden rounded-md bg-line">
                      <b style={{ '--w': w }}
                        className={`absolute inset-y-0 left-0 w-0 rounded-md transition-[width] delay-200 duration-[1.2s] ease-reveal group-[.in]/rc:w-[var(--w)] ${after ? 'bg-blue' : 'bg-[#C9CFDF]'}`}></b>
                    </i>
                    <em className="whitespace-nowrap font-mono text-[13px] not-italic text-ink">{val}</em>
                  </div>
                ))}
              </div>
              <p className="mt-auto border-t border-line pt-3 text-[15px] text-slate">
                <b className="text-ink">{c.how}</b> {c.text}
              </p>
              <div className="inline-flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <span key={t} className={`rounded-full px-[9px] py-[3px] text-[12px] font-semibold ${TAG[t][1]}`}>{TAG[t][0]}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div data-r className="mt-11 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-3xl bg-ink px-8 py-7 text-white">
          <p className="text-[clamp(20px,2vw,26px)] font-medium tracking-[-.02em]">The full breakdowns, charts and phases live in the annual report.</p>
          <a className="btn" href={LINKS.apex} target="_blank" rel="noopener">
            Read the annual report <span className="ar">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
