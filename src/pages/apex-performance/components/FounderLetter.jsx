// 10. Founder Letter
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function FounderLetter() {
  return (
    <section className="band blueband" id="founder">
      <div className="wrap">
        <div className="lab" data-r=""><b><svg className="xmk" aria-hidden="true"><use href="#xmk" /></svg>11</b><i></i>Letter from the founder</div>
        <div className="fl">
          <aside className="who" data-r="">
            <div className="por">
              <img decoding="async" loading="lazy" src="/images/founder/aditya.webp" alt="Aditya, founder of Apex Consulting" width="720" height="900" />
            </div>
            <p className="nm">Aditya</p>
            <p className="rl">Founder, Apex Consulting</p>
            <ul className="wst">
              <li><b className="num">7</b><span>years running Apex</span></li>
              <li><b className="num">35+</b><span>people on the team</span></li>
              <li><b className="num">₹1 Cr+</b><span>a month, own store</span></li>
            </ul>
            <a className="btn inv book" href="#book">Book a call with Aditya <span className="ar">→</span></a>
          </aside>
          <article className="letter" data-r="2">
            <div className="lh">
              <svg className="apx" style={{ "--ape": "#1C5DC9", "--xm": "#000" }}><use href="#apex" /></svg>
              {' '}
              <span>From the desk of Aditya<br />Ahmedabad · Vol. 07</span>
            </div>
            <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="sc" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="1" />
              <text fontFamily="Inter Tight, sans-serif" fontSize="10.2" fontWeight="700" letterSpacing="1.5" fill="currentColor">
                <textPath href="#sc">SEVEN YEARS · STILL HERE · APEX ·</textPath>
              </text>
              <text x="60" y="68" textAnchor="middle" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="26" fill="currentColor">7 yrs</text>
            </svg>
            <h2>From one founder to another.</h2>
            <p className="dear">Dear founder,</p>
            <p>Seven years ago, Apex was a laptop and a lot of confidence. Today it's <b>35+ people</b>, <b>₹78 Cr+ in ad spend</b> and a client list I'm genuinely proud of.</p>
            <p className="d">We've had plenty of chances to grow faster by signing every brand that asked. We didn't. I've seen what happens when an agency has 80 clients and 8 people, and <span className="m">I'd rather have fewer brands and grow every one of them properly.</span> That's why 25 of the 46 brands we've worked with are still with us.</p>
            <p className="d">We also run our own store at ₹1 Cr+/month, so when I tell you something works, <span className="k">it's because we've already paid to find out.</span></p>
            <p>If you're building something real and want a team that treats it like their own, book a call.</p>
            <span className="sig">Aditya</span>
            <p className="ps"><b>P.S.</b> I'll probably reply right after <span className="lg2">leg day.</span></p>
          </article>
        </div>
      </div>
    </section>
  );
}
