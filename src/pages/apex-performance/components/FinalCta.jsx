// Final call to action
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function FinalCta() {
  return (
    <section className="band dark final" id="book-section">
      <div className="wrap">
        <div className="lab" data-r=""><b><svg className="xmk" aria-hidden="true"><use href="#xmk" /></svg>12</b><i></i>Guidance for next quarter</div>
        <h2 data-r="">You've read this far. Your competitors <span className="k">stopped at the logos.</span></h2>
        <p className="lede" data-r="">Book a free 30-minute growth audit. You'll leave with the 3 things we'd fix first, whether you hire us or not. <span className="c">We'd prefer you hire us. Obviously.</span></p>
        <div className="cta center" data-r="">
          <a className="btn big book" id="finalBtn" href="#book">Book my free growth audit <span className="ar">→</span></a>
        </div>
        <div className="cal" data-r="">
          <div className="ch">
            <b>Pick a slot with Aditya</b>
            <span>30 min · video call</span>
          </div>
          <div className="gr" id="calgr" aria-hidden="true">
          </div>
          <p className="cn">On the live site, your Calendly or Cal.com booking calendar sits right here, so booking takes one step.</p>
        </div>
        <p className="cta center" style={{ marginTop: "22px" }}><small>We take 4 new brands a quarter. That's not fake scarcity. It's just how many we can grow properly.</small></p>
      </div>
    </section>
  );
}
