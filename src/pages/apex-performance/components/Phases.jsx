// 6. Phases
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function Phases() {
  return (
    <section className="band mist" id="phases">
      <div className="wrap">
        <div className="lab" data-r=""><b><svg className="xmk" aria-hidden="true"><use href="#xmk" /></svg>07</b><i></i>Guidance by stage</div>
        <h2 data-r="">Every brand is in one of three phases. Which one's <span className="k">keeping you up at night?</span></h2>
        <p className="lede d" data-r="">Different revenue, different problems. <span className="c">Anyone who gives a ₹5L brand and a ₹80L brand the same strategy is either lazy or selling a course.</span></p>
        <div className="slider" data-r="">
          <div className="rd">
            <label htmlFor="rev">Drag to your monthly revenue</label>
            <output id="out" htmlFor="rev">₹15L <small>/ month</small></output>
          </div>
          <input type="range" id="rev" min="0" max="1000" defaultValue="511" aria-label="Your monthly revenue" />
          <div className="segs" id="segs">
            <button className="seg" type="button" data-ph="0" style={{ flex: "0 0 43.5%" }}><b>Phase 1</b><span>Under ₹10L</span></button>
            {' '}
            <button className="seg" type="button" data-ph="1" style={{ flex: "0 0 30%" }}><b>Phase 2</b><span>₹10–50L</span></button>
            {' '}
            <button className="seg" type="button" data-ph="2" style={{ flex: "1" }}><b>Phase 3</b><span>₹50L+</span></button>
          </div>
          <div className="ph-p" data-pp="0">
            <div>
              <p className="tl">The "fight or die trying" phase.</p>
              <p className="ds">You're still working out who buys, why they buy and whether that ad was luck. Everything matters and nothing is clear yet.</p>
              <p className="ap"><b>Approach:</b> <span className="m">paid-ads heavy. Find what works, fast.</span></p>
            </div>
            <ul className="chk">
              <li><i>✓</i><span>Who your customers really are, and which channels reach them cheapest</span></li>
              <li><i>✓</i><span>What your brand stands for, beyond "premium quality"</span></li>
              <li><i>✓</i><span>Your real numbers: ideal ROAS, a healthy CAC and the KPIs that matter</span></li>
              <li><i>✓</i><span>Which creatives work for your product (we test, so you don't guess)</span></li>
              <li><i>✓</i><span>Website conversion basics, so traffic doesn't leak</span></li>
              <li><i>✓</i><span>Proper tracking, so every decision is based on real data</span></li>
            </ul>
          </div>
          <div className="ph-p" data-pp="1">
            <div>
              <p className="tl">The "it works, now why is everything breaking?" phase.</p>
              <p className="ds">The product works. Now inventory, returns and repeat customers are the bottleneck, and scaling ads alone stops working.</p>
              <p className="ap"><b>Approach:</b> <span className="m">profitable growth. Scale what works, and fix what breaks as you grow.</span></p>
            </div>
            <ul className="chk">
              <li><i>✓</i><span>Will your unit economics get better or worse as you scale?</span></li>
              <li><i>✓</i><span>Cutting RTOs and cancellations <span className="hn">COD is a lifestyle, apparently</span></span></li>
              <li><i>✓</i><span>Retention systems: email, WhatsApp and CRM that bring buyers back</span></li>
              <li><i>✓</i><span>LTV:CAC, CAC payback and whether to launch new products</span></li>
              <li><i>✓</i><span>Creative analytics: testing editing styles to keep lowering CAC</span></li>
              <li><i>✓</i><span>UX and conversion become the priority, because small gains are now big money</span></li>
            </ul>
          </div>
          <div className="ph-p" data-pp="2">
            <div>
              <p className="tl">The "customers love you, now don't mess it up" phase.</p>
              <p className="ds">You're a real brand now. The question changes from "how do we grow?" to "how do we grow without just spending more?"</p>
              <p className="ap"><b>Approach:</b> <span className="m">compound growth. Build the brand people search for by name.</span></p>
            </div>
            <ul className="chk">
              <li><i>✓</i><span>Increasing revenue without increasing ad spend</span></li>
              <li><i>✓</i><span>Community and loyalty programmes</span></li>
              <li><i>✓</i><span>Affiliates, whitelisting and creator partnerships</span></li>
              <li><i>✓</i><span>Product and brand integration partnerships</span></li>
              <li><i>✓</i><span>Paid PR and SEO</span></li>
              <li><i>✓</i><span>Hiring your in-house brand and marketing team <span className="hn">yes, we'll help you need us less</span></span></li>
            </ul>
          </div>
        </div>
        <div className="cta" data-r="">
          <a className="btn book" href="#book" id="phBtn">Book my audit for a ₹15L brand <span className="ar">→</span></a>
          {' '}
          <small>Not sure which phase you're in? That's literally what the audit call is for.</small>
        </div>
      </div>
    </section>
  );
}
