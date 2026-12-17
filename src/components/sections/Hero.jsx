// 1. Hero: the live ecosystem (three houses beaming into your brand).
// Layout = Tailwind (mobile-first). The animated live map inside .eco is styled in styles/fx/hero-live.css.
import { useOnce } from '../../hooks/useOnce.js';
import initHero from '../../lib/effects/hero.js';

export default function Hero() {
  useOnce(initHero);
  return (
    <section id="top" className="band dark hero overflow-hidden !py-16 md:!pb-24 md:!pt-[140px] [background:radial-gradient(900px_520px_at_50%_-8%,rgba(37,93,200,.55),transparent_70%),radial-gradient(700px_400px_at_100%_70%,rgba(37,93,200,.18),transparent_70%),#0B0D12] before:pointer-events-none before:absolute before:inset-0 before:content-[''] before:[background-image:linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] before:[background-size:64px_64px] before:[mask-image:radial-gradient(ellipse_at_50%_0%,#000_20%,transparent_75%)]">
      <div className="wrap relative flex flex-col items-center text-center">
        <span className="mb-[30px] inline-flex items-center gap-2 rounded-full border border-line-dark bg-white/[.04] px-3.5 py-[7px] text-[14px] text-[#DDE3F0]">
          <i className="h-1.5 w-1.5 rounded-full bg-lime shadow-[0_0_10px_#C6FF3D]"></i>A growth ecosystem for D2C brands · Ahmedabad · since 2019
        </span>
        <h1 id="h1" className="max-w-[17ch]">Every idea needs a different team. So we built all of them.</h1>
        <p className="mt-3.5 font-serif text-[clamp(30px,4.2vw,56px)] italic leading-[1.12] tracking-[-.015em] text-white">
          Now they're <span className="pm rounded-lg px-[.14em] text-white [background-image:linear-gradient(#C6FF3D,#C6FF3D)] [background-repeat:no-repeat] [background-size:0%_100%] [box-decoration-break:clone] [transition:background-size_1s_cubic-bezier(.2,.7,.2,1),color_.35s_ease_.5s] [&.in]:text-ink [&.in]:[background-size:100%_100%]">scaling yours.</span>
        </p>
        <p className="lede !mx-auto !mt-[26px] text-center">
          Apex is three houses under one roof: performance marketing, UGC and influencers, and websites that
          sell. One team of 35+, reading the same ₹78 Cr+ of ad data, working on your brand{' '}
          <span className="k">like it's our own.</span>
        </p>
        <div className="ctr">
          <span className="c !text-[21px]">It's a long story. It starts with a kid and a notebook. Scroll.</span>
        </div>
        <div data-r className="eco mt-16 grid w-full grid-cols-1 overflow-hidden rounded-[30px] border border-sky/[.18] text-left shadow-[0_50px_140px_-40px_rgba(37,93,200,.6),inset_0_1px_0_rgba(255,255,255,.06)] [background:linear-gradient(160deg,#111A30_0%,#0B1122_60%,#0A0F1C_100%)] xl:grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)]">
          <div className="map" id="map">
            <span className="live">
              <i></i>Live view of the house · illustrative
            </span>
            <svg className="beams" id="beams" aria-hidden="true"></svg>
            <div className="core" id="core">
              <span className="rg"></span>
              <span className="rg"></span>
              <span className="rg"></span>
              <div className="disc">
                <small>Monthly revenue</small>
                <b id="coreRev">₹2.5L</b>
                <em id="coreMo">month 0</em>
                <span className="bn">Your brand</span>
              </div>
            </div>
            <button
              className="hc"
              type="button"
              data-h="0"
              style={{ '--hc': '#4C84EE', '--hct': '#fff' }}
              aria-pressed="true"
              aria-label="Apex Performance"
            >
              {' '}
              <span className="hh">
                <i></i>Apex Performance<span>Ads</span>
              </span>{' '}
              <span className="ad">
                {' '}
                <span className="rv">
                  <b id="roas">2.1x</b>
                  <small>ROAS</small>
                </span>{' '}
                <span className="bars">
                  <i style={{ '--a': '22%', '--b': '40%' }}></i>
                  <i style={{ '--a': '30%', '--b': '52%', animationDelay: '.1s' }}></i>
                  <i style={{ '--a': '26%', '--b': '60%', animationDelay: '.2s' }}></i>
                  <i style={{ '--a': '34%', '--b': '70%', animationDelay: '.3s' }}></i>
                  <i style={{ '--a': '30%', '--b': '78%', animationDelay: '.4s' }}></i>
                  <i style={{ '--a': '38%', '--b': '88%', animationDelay: '.5s' }}></i>
                  <i style={{ '--a': '36%', '--b': '100%', animationDelay: '.6s' }}></i>
                </span>{' '}
                <span className="rw">
                  <span>Winners scaled</span>
                  <b id="adsW">3 of 12 ads</b>
                </span>{' '}
              </span>{' '}
            </button>{' '}
            <button
              className="hc"
              type="button"
              data-h="1"
              style={{ '--hc': '#FF5A36', '--hct': '#fff' }}
              aria-pressed="false"
              aria-label="Hook House"
            >
              {' '}
              <span className="hh">
                <i></i>Hook House<span>Content</span>
              </span>{' '}
              <span className="hk">
                {' '}
                <span className="ph9">
                  <i></i>
                </span>
                <ul id="hooks">
                  <li>
                    "Wait for the end…"<em>hook 1</em>
                  </li>
                  <li>
                    "POV: you finally…"<em>hook 2</em>
                  </li>
                  <li>
                    "3 reasons I switched"<em>hook 3</em>
                  </li>
                </ul>
              </span>{' '}
            </button>{' '}
            <button
              className="hc"
              type="button"
              data-h="2"
              style={{ '--hc': '#C6FF3D', '--hct': '#0B0D12' }}
              aria-pressed="false"
              aria-label="Pages That Sell"
            >
              {' '}
              <span className="hh">
                <i></i>Pages That Sell<span>Website</span>
              </span>{' '}
              <span className="br">
                {' '}
                <span className="ub">
                  <i></i>
                  <i></i>
                  <i></i>
                  <span></span>
                </span>{' '}
                <span className="bd">
                  <span className="im"></span>
                  <span className="tx">
                    <i></i>
                    <i></i>
                    <i></i>
                    <span className="atc" id="atc">
                      Add to cart
                    </span>
                  </span>
                </span>{' '}
                <span className="ord" id="ord">
                  +1 order
                </span>
                <svg className="cur" id="cur" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M5 3l14 8-6 2 4 7-3 1.5-4-7-5 4z"
                    fill="#fff"
                    stroke="#0B0D12"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>{' '}
              <span className="pts-row">
                <span>Orders today</span>
                <b id="orders">0</b>
              </span>{' '}
            </button>
          </div>
          <div id="panel" className="panel flex flex-col gap-[13px] border-t border-sky/[.14] bg-gradient-to-b from-white/[.03] to-transparent p-[clamp(24px,3vw,38px)] xl:border-l xl:border-t-0">
            <div className="tabs3" id="tabs3" role="tablist" aria-label="The three houses">
              <button type="button" role="tab" aria-label="Apex Performance" style={{ '--hc': '#4C84EE' }}>
                <i></i>
              </button>
              <button type="button" role="tab" aria-label="Hook House" style={{ '--hc': '#FF5A36' }}>
                <i></i>
              </button>
              <button type="button" role="tab" aria-label="Pages That Sell" style={{ '--hc': '#C6FF3D' }}>
                <i></i>
              </button>
            </div>
            <div id="pbody" aria-live="polite"></div>
          </div>
        </div>
        <p className="mt-3.5 text-center text-[13.5px] text-slate-2">
          Tap a house to see what it does. The light moving between them is data: every house reads the same
          numbers.
        </p>
        <div className="cta !mt-[34px] !items-center">
          <a className="btn big book" id="heroBtn" href="#book">
            Book my free growth audit <span className="ar">→</span>
          </a>{' '}
          <small style={{ textAlign: 'center' }}>
            30 minutes. We look at your ads, your content and your website together, and tell you the 3 things
            we'd fix first.
          </small>
        </div>
      </div>
    </section>
  );
}
