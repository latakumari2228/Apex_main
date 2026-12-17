// 4. The three houses. Tailwind, mobile-first: doors stack on phones, 3 across from 981px (xl).
// Each door's accent comes from the --dc / --dct CSS variables set on the card.
import { LINKS } from '../../config/site.js';

const DOORS = [
  {
    dc: '#255DC8', dct: '#fff', r: undefined, name: 'Apex', sub: 'Performance', what: 'Ads + retention',
    promise: 'Meta ads run by a team of nine, not one tired account manager.',
    points: ['Meta strategy, media buying and creative testing', 'WhatsApp, email and CRM retention that brings buyers back', 'ROAS, CAC and LTV you can actually read', 'A growth plan for your phase: under ₹10L, ₹10–50L or ₹50L+'],
    big: '9 specialists', bigl: 'on every brand. 4 new brands a quarter.', href: LINKS.apex, go: 'Read the annual report',
  },
  {
    dc: '#FF5A36', dct: '#fff', r: '2', name: 'Hook House', sub: 'by Apex', what: 'UGC + influencers', anton: true,
    promise: 'Content picked by ad data, not by vibes.',
    points: ['UGC with 3–5 hook variations per video', 'Creators chosen on conversion data, not follower count', 'Barter, paid and affiliate deals handled end to end', 'Raw files included, whitelisted straight into your Apex ads'],
    big: '90+ creators', bigl: 'vetted, in-house. 1,800+ UGC videos made.', href: LINKS.hook, go: 'Walk into Hook House',
  },
  {
    dc: '#C6FF3D', dct: '#0B0D12', r: '3', name: 'Pages That Sell', sub: 'by Apex', what: 'Websites',
    promise: 'A site that looks like ₹5 lakh, without the ₹5 lakh.',
    points: ['Designed from your ads and traffic data, not a template', 'D2C stores, landing pages and booking funnels', 'Meta Pixel and GA4 set up properly, so ads get clean data', 'We watch real visitors after launch and fix what they tell us'],
    big: 'Under ₹1 lakh', bigl: 'for a site that looks like ₹3–5 lakh, depending on scope.', href: LINKS.pts, go: 'Visit the showroom',
  },
];

export default function Houses() {
  return (
    <section className="band dark" id="houses">
      <div className="wrap">
        <div className="lab" data-r>
          <b>
            <svg className="xmk" aria-hidden="true">
              <use href="#xmk" />
            </svg>
            03
          </b>
          <i></i>The ecosystem
        </div>
        <h2 data-r>
          Three houses. One roof. <span className="k">The same data.</span>
        </h2>
        <p className="lede" data-r>
          Each house is a full team with one job, and each one is good enough to hire on its own. Together
          they cover everything a brand needs to go from "people like it" to "people search for it by name".
        </p>
        <div className="mt-14 grid grid-cols-1 gap-[18px] xl:grid-cols-3">
          {DOORS.map((d) => (
            <article key={d.name} data-r={d.r} style={{ '--dc': d.dc, '--dct': d.dct }}
              className="relative flex flex-col gap-3.5 overflow-hidden rounded-[26px] border border-line-dark bg-ink-2 px-[26px] pb-[26px] pt-7 transition-[transform,border-color,box-shadow] duration-[350ms] ease-reveal before:absolute before:-right-[60px] before:-top-[60px] before:h-[200px] before:w-[200px] before:rounded-full before:opacity-[.28] before:content-[''] before:[background:radial-gradient(circle,var(--dc),transparent_70%)] hover:-translate-y-1.5 hover:border-[var(--dc)] hover:shadow-[0_30px_60px_-30px_var(--dc)]">
              <div className="relative flex items-center justify-between gap-2.5">
                <span className={d.anton
                  ? 'font-[Anton,var(--sans)] text-[26px] uppercase leading-none tracking-[.01em]'
                  : 'text-[24px] font-bold leading-none tracking-[-.03em]'}>
                  {d.name}
                  <small className="mt-1 block font-sans text-[12px] font-medium normal-case tracking-normal text-slate-2">{d.sub}</small>
                </span>
                <span className="whitespace-nowrap rounded-full bg-[var(--dc)] px-2.5 py-1 text-[12.5px] font-bold text-[var(--dct)]">{d.what}</span>
              </div>
              <p className="relative font-serif text-[24px] italic leading-[1.2] text-white">{d.promise}</p>
              <ul className="m-0 grid list-none gap-2 p-0">
                {d.points.map((p) => (
                  <li key={p} className="grid grid-cols-[18px_minmax(0,1fr)] gap-2.5 text-[15px] leading-[1.45] text-[#DDE3F0]">
                    <i className="mt-2 h-[7px] w-[7px] rounded-full bg-[var(--dc)]"></i>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-0.5 border-t border-line-dark pt-[18px]">
                <b className="text-[clamp(28px,2.6vw,36px)] font-semibold leading-[1.05] tracking-[-.035em]">{d.big}</b>
                <span className="text-[14px] text-slate-2">{d.bigl}</span>
              </div>
              <a className="enter flex min-h-[52px] items-center justify-between rounded-[14px] border border-line-dark bg-white/[.06] px-4 py-3.5 font-semibold no-underline transition-colors duration-[250ms] hover:border-[var(--dc)] hover:bg-[var(--dc)] hover:text-[var(--dct)]"
                href={d.href} target="_blank" rel="noopener">
                {d.go} <span>→</span>
              </a>
            </article>
          ))}
        </div>
        <div data-r className="mt-[22px] flex flex-wrap items-center justify-between gap-x-[22px] gap-y-3.5 rounded-[22px] border border-dashed border-sky/[.35] px-[26px] py-[22px]">
          <p className="max-w-[52ch] text-[clamp(18px,1.8vw,22px)] font-medium tracking-[-.015em]">
            Hire one house, or all three. Either way,{' '}
            <span className="m">the other two are reading the same numbers.</span>
          </p>
          <a className="btn" href="#finder">
            Which house do I need? <span className="ar">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
