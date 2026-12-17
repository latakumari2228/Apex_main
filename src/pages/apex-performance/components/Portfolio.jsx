// 2. Portfolio
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function Portfolio() {
  return (
    <section className="band" id="portfolio">
      <div className="wrap">
        <div className="lab" data-r=""><b><svg className="xmk" aria-hidden="true"><use href="#xmk" /></svg>01</b><i></i>Portfolio</div>
        <h2 data-r="">Brands that stopped "testing agencies" and <span className="k">started scaling.</span></h2>
        <div className="lgfs" data-r="2">
          <div className="lgf">
            <span className="ftag">Hero brand</span>
            <img decoding="async" loading="lazy" src="/images/brands/burger-bay.webp" alt="Burger Bay" />
          </div>
          <div className="lgf">
            <span className="ftag">Hero brand</span>
            <img decoding="async" loading="lazy" src="/images/brands/crepdog-crew.webp" alt="Crepdog Crew" />
          </div>
          <div className="lgf">
            <span className="ftag">Hero brand</span>
            <img decoding="async" loading="lazy" src="/images/brands/natty-garb.webp" alt="Natty Garb" />
          </div>
        </div>
        <div className="ledger" data-r="2">
          <span className="lc"><img decoding="async" src="/images/brands/mistry-india.webp" alt="Mistry India" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/rezoni.webp" alt="Rezoni" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/wabi-sabi.webp" alt="Wabi Sabi" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/woi-woi.webp" alt="Woi Woi" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/pep-nails.webp" alt="Pep Nails" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/urban-needs.webp" alt="Urban Needs" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/sneakare.webp" alt="Sneakare" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/supervintage.webp" alt="Supervintage" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/od-d.webp" alt="OD'D" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/sister-snatched.webp" alt="Sister Snatched" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/code-61.webp" alt="Code 61" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/bluer.webp" alt="Bluer" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/tint-cosmetics.webp" alt="Tint Cosmetics" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/aughts.webp" alt="Aughts" loading="lazy" /></span>
          <span className="lc"><img decoding="async" src="/images/brands/jayda.webp" alt="Jayda" loading="lazy" /></span>
        </div>
        <p className="lede d" data-r="">Your logo would look great here.<span className="c">just saying.</span></p>
        <div className="guide d in" data-r="">
          <strong>How to read this report:</strong>
          {' '}
          <span className="g"><span className="k">Serif italic</span> the point</span>
          {' '}
          <span className="g"><span className="m">Highlighted</span> the promise</span>
          {' '}
          <span className="g"><span className="tag">₹78 Cr+</span> a real number</span>
          {' '}
          <span className="g"><span className="hn">Handwritten</span> us, being humble</span>
          {' '}
          <span className="g"><span className="x">Struck out</span> what other agencies do</span>
        </div>
      </div>
    </section>
  );
}
