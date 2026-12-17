// Shark Tank
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function SharkTank() {
  return (
    <section className="band tank" id="sharks">
      <div className="sea" aria-hidden="true">
        <svg className="wl w1" viewBox="0 0 2400 40" preserveAspectRatio="none"><path d="M0 20 Q 75 15 150 20 Q 225 25 300 20 Q 375 15 450 20 Q 525 25 600 20 Q 675 15 750 20 Q 825 25 900 20 Q 975 15 1050 20 Q 1125 25 1200 20 Q 1275 15 1350 20 Q 1425 25 1500 20 Q 1575 15 1650 20 Q 1725 25 1800 20 Q 1875 15 1950 20 Q 2025 25 2100 20 Q 2175 15 2250 20 Q 2325 25 2400 20" /></svg>
        {' '}
        <svg className="wl w2" viewBox="0 0 2400 40" preserveAspectRatio="none"><path d="M0 20 Q 100 17 200 20 Q 300 23 400 20 Q 500 17 600 20 Q 700 23 800 20 Q 900 17 1000 20 Q 1100 23 1200 20 Q 1300 17 1400 20 Q 1500 23 1600 20 Q 1700 17 1800 20 Q 1900 23 2000 20 Q 2100 17 2200 20 Q 2300 23 2400 20" /></svg>
        {' '}
        <svg className="wl w3" viewBox="0 0 2400 40" preserveAspectRatio="none">
          <path d="M0 20 Q 60 18 120 20 Q 180 22 240 20 Q 300 18 360 20 Q 420 22 480 20 Q 540 18 600 20 Q 660 22 720 20 Q 780 18 840 20 Q 900 22 960 20 Q 1020 18 1080 20 Q 1140 22 1200 20 Q 1260 18 1320 20 Q 1380 22 1440 20 Q 1500 18 1560 20 Q 1620 22 1680 20 Q 1740 18 1800 20 Q 1860 22 1920 20 Q 1980 18 2040 20 Q 2100 22 2160 20 Q 2220 18 2280 20 Q 2340 22 2400 20" />
        </svg>
        <div className="swimmer">
          <svg className="wake" viewBox="0 0 260 30" preserveAspectRatio="none">
            <defs>
              <linearGradient id="wk" x1="1" x2="0">
                <stop offset="0" stopColor="#CFE0FF" stopOpacity=".85" />
                <stop offset="1" stopColor="#CFE0FF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M250 15 Q 150 13 0 4" fill="none" stroke="url(#wk)" strokeWidth="1.4" />
            <path d="M250 15 Q 150 17 0 26" fill="none" stroke="url(#wk)" strokeWidth="1.4" />
            <path d="M252 15 Q 160 15 30 15" fill="none" stroke="url(#wk)" strokeWidth=".8" opacity=".6" />
          </svg>
          <div className="finclip">
            <svg className="finsvg" viewBox="0 0 92 64"><defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A3B63" /><stop offset="1" stopColor="#0A1126" /></linearGradient></defs><path d="M90 64 C 72 52 50 30 30 0 C 40 24 38 46 18 64 Z" fill="url(#fg)" /><path d="M90 64 C 72 52 50 30 30 0" fill="none" stroke="rgba(170,200,255,.75)" strokeWidth="1.2" /></svg>
          </div>
          <span className="bow"></span>
        </div>
      </div>
      <div className="wrap">
        <div className="lab" data-r=""><b><svg className="xmk" aria-hidden="true"><use href="#xmk" /></svg>02</b><i></i>Shark Tank India</div>
        <div className="tank-hd">
          <h2 data-r="">We marketed. They pitched. <span className="k">The sharks bit.</span></h2>
          <p className="lede" data-r="">Two Apex brands, Burger Bay and Sneakare, walked into the Tank and walked out with deals.<span className="c">We'd say it was the ads. The sharks would say it was the founders. Everyone's right.</span></p>
        </div>
        <div className="tank-grid">
          <article className="tank-card" data-r="">
            <div className="collage">
              <figure className="pol p1">
                <span className="tape"></span>
                <div className="shot" data-shot="0-0">
                </div>
                <figcaption>The founders</figcaption>
              </figure>
              <figure className="pol p2">
                <span className="tape"></span>
                <div className="shot" data-shot="0-1">
                </div>
                <figcaption>The sharks</figcaption>
              </figure>
              <figure className="pol p3">
                <span className="tape"></span>
                <div className="shot" data-shot="0-2">
                </div>
                <figcaption>The deal</figcaption>
              </figure>
              <svg className="dstamp" viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path id="ds0" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
                </defs>
                <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="3" />
                <circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <text fontFamily="Inter Tight, sans-serif" fontSize="11" fontWeight="800" letterSpacing="2" fill="currentColor">
                  <textPath href="#ds0">SHARK TANK INDIA · DEAL CLOSED ·</textPath>
                </text>
                <text x="60" y="68" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" fill="currentColor">DEAL</text>
              </svg>
            </div>
            <div className="tank-meta">
              <div className="tlogo">
                <img decoding="async" loading="lazy" src="/images/brands/burger-bay.webp" alt="Burger Bay" />
              </div>
              <div className="tinfo">
                <h3>Burger Bay</h3>
                <p className="tdeal"><span className="ok">✓ Deal closed</span> on Shark Tank India</p>
                <dl>
                  <div>
                    <dt>Season</dt>
                    <dd>Season 4</dd>
                  </div>
                  <div>
                    <dt>The deal</dt>
                    <dd>₹2 Cr for 20% equity</dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
          <article className="tank-card" data-r="2">
            <div className="collage">
              <figure className="pol p1">
                <span className="tape"></span>
                <div className="shot" data-shot="1-0">
                </div>
                <figcaption>The pitch</figcaption>
              </figure>
              <figure className="pol p2">
                <span className="tape"></span>
                <div className="shot" data-shot="1-1">
                </div>
                <figcaption>The founder</figcaption>
              </figure>
              <figure className="pol p3">
                <span className="tape"></span>
                <div className="shot" data-shot="1-2">
                </div>
                <figcaption>The brand</figcaption>
              </figure>
              <svg className="dstamp" viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path id="ds1" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
                </defs>
                <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="3" />
                <circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <text fontFamily="Inter Tight, sans-serif" fontSize="11" fontWeight="800" letterSpacing="2" fill="currentColor">
                  <textPath href="#ds1">SHARK TANK INDIA · DEAL CLOSED ·</textPath>
                </text>
                <text x="60" y="68" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" fill="currentColor">DEAL</text>
              </svg>
            </div>
            <div className="tank-meta">
              <div className="tlogo">
                <img decoding="async" loading="lazy" src="/images/brands/sneakare.webp" alt="Sneakare" />
              </div>
              <div className="tinfo">
                <h3>Sneakare</h3>
                <p className="tdeal"><span className="ok">✓ Deal closed</span> on Shark Tank India</p>
                <dl>
                  <div>
                    <dt>Season</dt>
                    <dd>Season 1</dd>
                  </div>
                  <div>
                    <dt>The deal</dt>
                    <dd>₹21 lakh for 12% equity</dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
        </div>
        <p className="tank-foot" data-r=""><span className="bite">2 for 2.</span> Every Apex brand that went into the Tank came out with a deal. <span className="hn">No pressure, next one.</span></p>
      </div>
    </section>
  );
}
