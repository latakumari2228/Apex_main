// 8. Finder: revenue slider + needs -> which houses to start with.
// Tailwind, mobile-first (one column on phones, two from 901px). Slider thumb/track: styles/fx/range-slider.css.
import { LINKS } from '../../config/site.js';
import { useOnce } from '../../hooks/useOnce.js';
import initFinder from '../../lib/effects/finder.js';

export default function Finder() {
  useOnce(initFinder);
  return (
    <section className="band mist" id="finder">
      <div className="wrap">
        <div className="lab" data-r>
          <b>
            <svg className="xmk" aria-hidden="true">
              <use href="#xmk" />
            </svg>
            07
          </b>
          <i></i>Find your team
        </div>
        <h2 data-r>
          Which house do you need? <span className="k">Drag, tap, done.</span>
        </h2>
        <p className="lede" data-r>
          Tell us roughly where you are and what's hurting. We'll show you which houses we'd put on your brand
          first. <span className="c">The audit call does this properly. This is the trailer.</span>
        </p>
        <div data-r className="mt-[52px] grid grid-cols-1 gap-[30px] rounded-[28px] border border-line bg-white p-[clamp(22px,3vw,40px)] lg:grid-cols-2 lg:gap-11">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2.5">
              <label htmlFor="rev" className="text-[16px] font-medium text-slate">Your monthly revenue</label>
              <output id="out" htmlFor="rev" className="font-mono text-[clamp(34px,4vw,52px)] font-medium leading-none tracking-[-.04em] text-blue [&_small]:text-[.4em] [&_small]:tracking-normal [&_small]:text-slate">
                ₹15L <small>/ month</small>
              </output>
            </div>
            <input
              type="range"
              id="rev"
              min="0"
              max="1000"
              defaultValue="511"
              aria-label="Your monthly revenue"
            />
            <p id="phl" className="mt-1 text-[14px] text-slate [&_b]:text-ink"></p>
            <p className="mb-3 mt-[26px] text-[16px] font-semibold">What's keeping you up at night? Tap all that apply.</p>
            <div id="chips" className="flex flex-wrap gap-2">
              <button className="chip min-h-[44px] cursor-pointer rounded-full border border-line bg-white px-[15px] py-2.5 text-left text-[14.5px] transition-all duration-200 hover:border-blue aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white" type="button" aria-pressed="false" data-k="roas">
                ROAS keeps dropping
              </button>{' '}
              <button className="chip min-h-[44px] cursor-pointer rounded-full border border-line bg-white px-[15px] py-2.5 text-left text-[14.5px] transition-all duration-200 hover:border-blue aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white" type="button" aria-pressed="false" data-k="same">
                Our ads look like everyone else's
              </button>{' '}
              <button className="chip min-h-[44px] cursor-pointer rounded-full border border-line bg-white px-[15px] py-2.5 text-left text-[14.5px] transition-all duration-200 hover:border-blue aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white" type="button" aria-pressed="false" data-k="trust">
                People don't trust us yet
              </button>{' '}
              <button className="chip min-h-[44px] cursor-pointer rounded-full border border-line bg-white px-[15px] py-2.5 text-left text-[14.5px] transition-all duration-200 hover:border-blue aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white" type="button" aria-pressed="false" data-k="convert">
                Traffic comes, sales don't
              </button>{' '}
              <button className="chip min-h-[44px] cursor-pointer rounded-full border border-line bg-white px-[15px] py-2.5 text-left text-[14.5px] transition-all duration-200 hover:border-blue aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white" type="button" aria-pressed="false" data-k="cheap">
                Our website looks cheap
              </button>{' '}
              <button className="chip min-h-[44px] cursor-pointer rounded-full border border-line bg-white px-[15px] py-2.5 text-left text-[14.5px] transition-all duration-200 hover:border-blue aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white" type="button" aria-pressed="false" data-k="repeat">
                Customers buy once and vanish
              </button>{' '}
              <button className="chip min-h-[44px] cursor-pointer rounded-full border border-line bg-white px-[15px] py-2.5 text-left text-[14.5px] transition-all duration-200 hover:border-blue aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white" type="button" aria-pressed="false" data-k="vendors">
                Too many vendors, no plan
              </button>
            </div>
          </div>
          <div aria-live="polite">
            <h3 id="fdh" className="!text-[clamp(22px,2.2vw,28px)] !leading-[1.2] !tracking-[-.02em]"></h3>
            <div className="mt-[18px] grid gap-2.5">
              <a
                href={LINKS.apex}
                className="htc no-underline grid grid-cols-[14px_minmax(0,1fr)] gap-3 rounded-[18px] border-[1.5px] border-line px-4 py-3.5 opacity-[.42] transition-[opacity,border-color,background] duration-[350ms] [&.on]:border-[var(--dc2)] [&.on]:bg-[var(--bgc)] [&.on]:opacity-100 [&>i]:mt-1.5 [&>i]:h-3 [&>i]:w-3 [&>i]:rounded-full [&>i]:bg-[var(--dc)] [&_b]:text-[16px] [&_ul]:m-0 [&_ul]:mt-1 [&_ul]:grid [&_ul]:list-none [&_ul]:gap-[3px] [&_ul]:p-0 [&_ul]:text-[14.5px] [&_ul]:text-slate [&_li]:before:text-[var(--dc2)] [&_li]:before:content-['→_'] [&_.skip]:text-[14px] [&_.skip]:text-slate"
                id="hc0"
                style={{ '--dc': '#255DC8', '--dc2': '#255DC8', '--bgc': '#F3F7FF' }}
              >
                <i></i>
                <div>
                  <b>Apex Performance</b>
                  <ul></ul>
                </div>
              </a>
              <a
                href={LINKS.hook}
                target="_blank"
                rel="noopener"
                className="htc no-underline grid grid-cols-[14px_minmax(0,1fr)] gap-3 rounded-[18px] border-[1.5px] border-line px-4 py-3.5 opacity-[.42] transition-[opacity,border-color,background] duration-[350ms] [&.on]:border-[var(--dc2)] [&.on]:bg-[var(--bgc)] [&.on]:opacity-100 [&>i]:mt-1.5 [&>i]:h-3 [&>i]:w-3 [&>i]:rounded-full [&>i]:bg-[var(--dc)] [&_b]:text-[16px] [&_ul]:m-0 [&_ul]:mt-1 [&_ul]:grid [&_ul]:list-none [&_ul]:gap-[3px] [&_ul]:p-0 [&_ul]:text-[14.5px] [&_ul]:text-slate [&_li]:before:text-[var(--dc2)] [&_li]:before:content-['→_'] [&_.skip]:text-[14px] [&_.skip]:text-slate"
                id="hc1"
                style={{ '--dc': '#FF5A36', '--dc2': '#FF5A36', '--bgc': '#FFF5F2' }}
              >
                <i></i>
                <div>
                  <b>Hook House</b>
                  <ul></ul>
                </div>
              </a>
              <a
                href={LINKS.pts}
                className="htc no-underline grid grid-cols-[14px_minmax(0,1fr)] gap-3 rounded-[18px] border-[1.5px] border-line px-4 py-3.5 opacity-[.42] transition-[opacity,border-color,background] duration-[350ms] [&.on]:border-[var(--dc2)] [&.on]:bg-[var(--bgc)] [&.on]:opacity-100 [&>i]:mt-1.5 [&>i]:h-3 [&>i]:w-3 [&>i]:rounded-full [&>i]:bg-[var(--dc)] [&_b]:text-[16px] [&_ul]:m-0 [&_ul]:mt-1 [&_ul]:grid [&_ul]:list-none [&_ul]:gap-[3px] [&_ul]:p-0 [&_ul]:text-[14.5px] [&_ul]:text-slate [&_li]:before:text-[var(--dc2)] [&_li]:before:content-['→_'] [&_.skip]:text-[14px] [&_.skip]:text-slate"
                id="hc2"
                style={{ '--dc': '#C6FF3D', '--dc2': '#5E8E10', '--bgc': '#F8FFE8' }}
              >
                <i></i>
                <div>
                  <b>Pages That Sell</b>
                  <ul></ul>
                </div>
              </a>
            </div>
            <a className="btn book mt-[22px]" id="fdBtn" href="#book">
              Book my audit <span className="ar">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
