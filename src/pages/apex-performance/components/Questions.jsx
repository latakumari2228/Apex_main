// 8. Q&A
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function Questions() {
  return (
    <section className="band" id="questions">
      <div className="wrap">
        <div className="lab" data-r=""><b><svg className="xmk" aria-hidden="true"><use href="#xmk" /></svg>09</b><i></i>Questions from founders</div>
        <div className="qa-wrap">
          <div>
            <h2 data-r="">Things you're <span className="k">thinking right now.</span></h2>
            <p className="lede" data-r="">We've had 7 years to hear them all.</p>
            <div className="srch" style={{ marginTop: "30px" }} data-r="">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
              {' '}
              <input id="q" type="search" placeholder="What's stopping you?" aria-label="Search founder questions" autoComplete="off" />
              {' '}
              <kbd>/</kbd>
            </div>
            <div className="chips" id="chips" data-r="">
              <button className="chip" type="button" data-go="0">Too expensive</button>
              {' '}
              <button className="chip" type="button" data-go="1">Burned before</button>
              {' '}
              <button className="chip" type="button" data-go="2">Junior team?</button>
              {' '}
              <button className="chip" type="button" data-go="3">How fast?</button>
              {' '}
              <button className="chip" type="button" data-go="4">Contract terms</button>
              {' '}
              <button className="chip" type="button" data-go="7">Do it in-house</button>
            </div>
          </div>
          <div>
            <div className="qas" id="qas">
              <div className="qa">
                <button className="q" type="button" aria-expanded="false">"You're probably expensive."<i>+</i></button>
                <div className="a">
                  <div>
                    <p>We're not the cheapest, and we're proud of that. A ₹15K agency costs ₹15K a month plus the sales it loses you. We cost more because a whole team works on your brand. <span className="m">Most clients find that's the cheaper option by month three.</span></p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <button className="q" type="button" aria-expanded="false">"I've been burned by agencies before."<i>+</i></button>
                <div className="a">
                  <div>
                    <p>So have most of our clients. That's usually how they found us. On the audit call we'll show you exactly what we'd change, so you can judge the thinking before you pay for it.</p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <button className="q" type="button" aria-expanded="false">"Will I end up talking to a junior?"<i>+</i></button>
                <div className="a">
                  <div>
                    <p>You'll have a team of 9 specialists with names, faces and a WhatsApp group. Aditya stays involved in strategy. Nobody disappears after onboarding.</p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <button className="q" type="button" aria-expanded="false">"How fast will I see results?"<i>+</i></button>
                <div className="a">
                  <div>
                    <p>That depends on your numbers, not our mood. Before we start, we build your growth plan from your targets, margins and budget: how much goes in, when it goes in, and when it should pay back in ROAS. So your timeline is calculated for your brand. <span className="m">We don't give you fake numbers. We build real ones around your business.</span><span className="c">Anyone promising 10x in 30 days without seeing your numbers is selling a course.</span></p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <button className="q" type="button" aria-expanded="false">"What are the contract terms?"<i>+</i></button>
                <div className="a">
                  <div>
                    <p>Simple. We don't do 1- or 2-month projects. Two months of fees won't make you poor, and they won't make us rich either. Growth just takes longer than that. <span className="m">We work on 3-, 6- or 12-month contracts, or on an ongoing basis.</span><span className="c">25 of our 46 brands are still with us, so the renewals seem to sort themselves out.</span></p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <button className="q" type="button" aria-expanded="false">"Do you work with brands in my category?"<i>+</i></button>
                <div className="a">
                  <div>
                    <p>We've worked across fashion, tech accessories, jewellery, fragrance, home and more. If we're not a fit, we'll tell you on the call.</p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <button className="q" type="button" aria-expanded="false">"Who makes the creatives?"<i>+</i></button>
                <div className="a">
                  <div>
                    <p>We do. We have an in-house creative team and our own UGC and influencer studio, Hook House by Apex. Your ads team and your content team sit in the same room.</p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <button className="q" type="button" aria-expanded="false">"Can't I just run ads in-house?"<i>+</i></button>
                <div className="a">
                  <div>
                    <p>You can. Some of our clients did, for a while. We'll even help you build that team in Phase 3. Until then, <span className="m">we've spent ₹78 Cr+ learning things your new hire will learn with your money.</span></p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <button className="q" type="button" aria-expanded="false">"What actually happens on the audit call?"<i>+</i></button>
                <div className="a">
                  <div>
                    <p>30 minutes. We look at your ads, website and numbers, and tell you the top 3 things to fix. <span className="x">No pitch deck, and no "let me loop in my manager".</span></p>
                  </div>
                </div>
              </div>
              <p className="none" id="none">No match. Ask us on the call. That's what it's for.</p>
            </div>
            <div className="cta">
              <a className="btn book" href="#book">Okay, I'm convinced. Book my audit <span className="ar">→</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
