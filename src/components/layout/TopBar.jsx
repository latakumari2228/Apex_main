// Sticky top bar + houses dropdown + mobile menu. Tailwind, mobile-first:
// phones get the logo + menu button; from 901px (lg) the full nav and Book button show.
// State classes (.solid / .open) are set by lib/effects/topbar.js and styled with [&.x]: variants.
import { LINKS } from '../../config/site.js';
import { useOnce } from '../../hooks/useOnce.js';
import initTopBar from '../../lib/effects/topbar.js';

const navLink = 'rounded-[10px] px-3 py-2.5 text-[15px] text-haze no-underline transition-colors hover:bg-white/[.06] hover:text-white';
const HOUSES = [
  { href: LINKS.apex, dot: 'bg-blue', name: 'Apex Performance', line: 'Meta ads, retention and growth plans' },
  { href: LINKS.hook, ext: true, dot: 'bg-hh', name: 'Hook House', line: 'UGC and influencer marketing' },
  { href: LINKS.pts, dot: 'bg-lime shadow-[inset_0_0_0_1px_#9BC92A]', name: 'Pages That Sell', line: 'Websites and landing pages' },
];

export default function TopBar() {
  useOnce(initTopBar);
  return (
    <>
      <header id="topbar"
        className="[position:fixed] inset-x-0 top-0 z-[60] border-b border-transparent text-white transition-[background,border-color,backdrop-filter] duration-300 [&.solid]:border-line-dark [&.solid]:bg-ink/[.86] [&.solid]:backdrop-blur-[14px]">
        <div className="mx-auto flex h-[68px] max-w-wrap items-center gap-[22px] px-[max(5vw,18px)]">
          <a href="#top" aria-label="Apex Consulting, home">
            <svg className="h-[34px] w-20 text-white" viewBox="0 0 168 70" role="img" aria-label="Apex Consulting">
              <use href="#apex" />
            </svg>
          </a>
          <nav className="ml-3 hidden gap-1 lg:flex" aria-label="Main">
            <a className={navLink} href="#story">Our story</a>
            <div className="group relative" id="dd">
              <button type="button" aria-expanded="false" aria-controls="ddp"
                className="flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[10px] border-0 bg-transparent px-3 py-2.5 text-[15px] text-haze hover:bg-white/[.06] hover:text-white group-[.open]:bg-white/[.06] group-[.open]:text-white">
                The houses{' '}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div id="ddp"
                className="absolute left-0 top-[calc(100%+8px)] hidden w-[330px] rounded-[18px] bg-white p-2 text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,.5)] group-[.open]:block group-[.open]:animate-[fade_.25s_ease]">
                {HOUSES.map((h) => (
                  <a key={h.name} href={h.href} {...(h.ext ? { target: '_blank', rel: 'noopener' } : {})}
                    className="grid grid-cols-[12px_minmax(0,1fr)] items-start gap-3 rounded-xl px-3.5 py-3 no-underline hover:bg-mist">
                    <i className={`mt-[7px] h-2.5 w-2.5 rounded-full ${h.dot}`}></i>
                    <span>
                      <b className="block text-[15px]">{h.name}</b>
                      <span className="text-[13.5px] text-slate">{h.line}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
            <a className={navLink} href="#work">Work</a>{' '}
            <a className={navLink} href={LINKS.hookOnboarding} target="_blank" rel="noopener">Onboarding</a>{' '}
            <a className={navLink} href="#finder">Find your team</a>{' '}
            <a className={navLink} href="#founder">Founder</a>
          </nav>
          <span className="flex-1"></span>
          <a className="btn book !hidden !min-h-[44px] !px-5 !py-2.5 !text-[15px] !shadow-none lg:!inline-flex" href="#book">
            Book a call <span className="ar">→</span>
          </a>
          <button id="menu" type="button" aria-label="Open menu" aria-expanded="false"
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-xl border border-line-dark bg-transparent text-white lg:hidden">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>
      <nav id="mnav" aria-label="Mobile"
        className="[position:fixed] inset-x-0 top-[68px] z-[59] hidden border-b border-line-dark bg-ink px-[18px] pb-[22px] pt-3 text-white [&.open]:grid [&.open]:animate-[fade_.25s_ease] [&.open]:gap-1 [&>a:not(.btn)]:border-b [&>a:not(.btn)]:border-line-dark [&>a:not(.btn)]:px-1 [&>a:not(.btn)]:py-3 [&>a:not(.btn)]:text-[17px] [&>a:not(.btn)]:no-underline">
        <a href="#story">Our story</a>
        <a href="#houses">The houses</a>
        <a href={LINKS.apex}>Apex Performance</a>
        <a href={LINKS.hook} target="_blank" rel="noopener">Hook House ↗</a>
        <a href={LINKS.pts}>Pages That Sell</a>
        <a href="#work">Work</a>
        <a href={LINKS.hookOnboarding} target="_blank" rel="noopener">Onboarding ↗</a>
        <a href="#finder">Find your team</a>
        <a href="#founder">Founder</a>{' '}
        <a className="btn book mt-3 justify-center" href="#book">
          Book a free growth audit <span className="ar">→</span>
        </a>
      </nav>
    </>
  );
}
