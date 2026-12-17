// 5. Results
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function Results() {
  return (
    <section className="band" id="results">
      <div className="wrap">
        <div className="lab" data-r=""><b><svg className="xmk" aria-hidden="true"><use href="#xmk" /></svg>06</b><i></i>Selected results</div>
        <h2 data-r="">Results. The only part of an agency website anyone <span className="k">actually believes.</span></h2>
        <p className="lede d" data-r="">Pick a brand. Each tab shows where they started, where they are now and what we actually did. <span className="c">No "impressions". We promise.</span></p>
        <div className="tabs" role="tablist" id="tabs" data-r="">
          <button className="tab" role="tab" aria-selected="true" data-t="0"><span className="dt"></span>Women's Wear</button>
          {' '}
          <button className="tab" role="tab" aria-selected="false" data-t="1"><span className="dt"></span>Tech Accessories</button>
          {' '}
          <button className="tab" role="tab" aria-selected="false" data-t="2"><span className="dt"></span>Our Own Store</button>
          {' '}
          <button className="tab" role="tab" aria-selected="false" data-t="3"><span className="dt"></span>[New brand]</button>
        </div>
        {/* Tab 1 */}
        <div className="rp on" role="tabpanel" data-p="0">
          <div>
            <p className="big">$100K in sales in <span className="k">100 days.</span></p>
            <div className="ba" role="group" aria-label="Before or after Apex">
              <button type="button" aria-pressed="false" data-s="b">Before Apex</button>
              <button type="button" aria-pressed="true" data-s="a">After Apex</button>
            </div>
            <div className="tiles">
              <div className="tile up">
                <span className="v" data-b="2.1x" data-a="4.7x">4.7x</span>
                <span className="l">ROAS</span>
              </div>
              <div className="tile up">
                <span className="v" data-b="1x" data-a="2.5x">2.5x</span>
                <span className="l">Returning customers</span>
              </div>
              <div className="tile up">
                <span className="v" data-b="—" data-a="+15K">+15K</span>
                <span className="l">Organic followers in 100 days</span>
              </div>
            </div>
            <div className="chart" data-a="2.1" data-b="4.7" data-u="x" data-l="ROAS">
              <span className="cap">ROAS, start to day 100</span>
              <svg aria-hidden="true"></svg>
            </div>
          </div>
          <div className="side">
            <div className="blk">
              <h4>The challenge</h4>
              <p>Ad fatigue, 300+ variants to manage and a brand that had to stay premium while selling hard.</p>
            </div>
            <div className="blk">
              <h4>What we did</h4>
              <ul className="did">
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span>Built a buying journey instead of shouting "SALE" at people</span></li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span>Organised a 300+ variant catalogue so customers could actually find things</span></li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span>Used influencers to create a steady stream of organic content for ads</span></li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span>Set up WhatsApp and email retention, which is where the returning customers came from</span></li>
              </ul>
            </div>
            <div className="blk d">
              <p className="quote">"<span className="ph">[Founder quote]</span>"</p>
              <p className="ci">— [Name], [Brand]</p>
            </div>
            <div className="blk d" style={{ border: "0" }}>
              <div className="proof">Ads Manager screenshot goes here<br />(blur private numbers)</div>
            </div>
          </div>
        </div>
        {/* Tab 2 */}
        <div className="rp" role="tabpanel" data-p="1">
          <div>
            <p className="big">₹2.5L → ₹45L MRR in <span className="k">11 months.</span></p>
            <p className="c">That's 18x, but who's counting. (We are. Constantly.)</p>
            <div className="ba" role="group" aria-label="Before or after Apex">
              <button type="button" aria-pressed="false" data-s="b">Before Apex</button>
              <button type="button" aria-pressed="true" data-s="a">After Apex</button>
            </div>
            <div className="tiles">
              <div className="tile up">
                <span className="v" data-b="₹2.5L" data-a="₹45L">₹45L</span>
                <span className="l">Monthly revenue</span>
              </div>
              <div className="tile up">
                <span className="v" data-b="—" data-a="4.5x">4.5x</span>
                <span className="l">ROAS, consistently</span>
              </div>
              <div className="tile up">
                <span className="v" data-b="—" data-a="+45%">+45%</span>
                <span className="l">Organic sales</span>
              </div>
            </div>
            <div className="chart" data-a="2.5" data-b="45" data-u="L" data-pre="₹" data-l="MRR">
              <span className="cap">Monthly revenue, month 0 to month 11</span>
              <svg aria-hidden="true"></svg>
            </div>
          </div>
          <div className="side">
            <div className="blk">
              <h4>The challenge</h4>
              <p>Buyers didn't trust the brand yet, inventory was a guessing game and sales came in waves.</p>
            </div>
            <div className="blk">
              <h4>What we did</h4>
              <ul className="did">
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span>Made 50+ UGC pieces to build trust before asking for the sale</span></li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span>Found the 20% of products driving 80% of sales and put the budget there</span></li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span>Gave the brand a clear USP, so it stopped competing on price</span></li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span>Built a WhatsApp and email retention system</span></li>
              </ul>
            </div>
            <div className="blk d">
              <p className="quote">"<span className="ph">[Founder quote]</span>"</p>
              <p className="ci">— [Name], [Brand]</p>
            </div>
            <div className="blk d" style={{ border: "0" }}>
              <div className="proof">Ads Manager screenshot goes here<br />(blur private numbers)</div>
            </div>
          </div>
        </div>
        {/* Tab 3 */}
        <div className="rp" role="tabpanel" data-p="2">
          <div>
            <p className="big">₹1 Cr+ a month. <span className="k">Our money, our risk, our results.</span></p>
            <div className="tiles" style={{ marginTop: "28px" }}>
              <div className="tile">
                <span className="v"><span className="ph">[X]</span></span>
                <span className="l">Months to ₹1 Cr</span>
              </div>
              <div className="tile">
                <span className="v"><span className="ph">[X]</span></span>
                <span className="l">ROAS</span>
              </div>
              <div className="tile">
                <span className="v"><span className="ph">[X]</span></span>
                <span className="l">Orders a month</span>
              </div>
            </div>
          </div>
          <div className="side">
            <div className="blk" style={{ border: "0" }}>
              <h4>Why it's here</h4>
              <p style={{ fontSize: "19px" }}>This is where we test things before we suggest them to you. If it doesn't work on our store, you never hear about it. <span className="m">If it does, you get it first.</span></p>
            </div>
          </div>
        </div>
        {/* Tab 4 */}
        <div className="rp" role="tabpanel" data-p="3">
          <div>
            <p className="big"><span className="ph">[Big result line]</span></p>
            <div className="tiles" style={{ marginTop: "28px" }}>
              <div className="tile">
                <span className="v"><span className="ph">[Before]</span></span>
                <span className="l">Where they started</span>
              </div>
              <div className="tile">
                <span className="v"><span className="ph">[After]</span></span>
                <span className="l">Where they are now</span>
              </div>
              <div className="tile">
                <span className="v"><span className="ph">[Months]</span></span>
                <span className="l">How long it took</span>
              </div>
            </div>
          </div>
          <div className="side">
            <div className="blk" style={{ border: "0" }}>
              <h4>Space for your newer brands</h4>
              <p>Add up to three more tabs with this structure: one brand under ₹10L/month, one at ₹10–50L and one above ₹50L, so every founder finds a brand like theirs.</p>
            </div>
          </div>
        </div>
        <div className="after-tabs" data-r="">
          <p>Want to be tab number 7?</p>
          <a className="btn book" href="#book">Book my free growth audit <span className="ar">→</span></a>
        </div>
      </div>
    </section>
  );
}
