// 7. Process
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function Process() {
  return (
    <section className="band dark" id="process">
      <div className="wrap proc">
        <div className="stick">
          <div className="lab"><b><svg className="xmk" aria-hidden="true"><use href="#xmk" /></svg>08</b><i></i>Operating model</div>
          <h2>Our 6-step process. Yes, it has steps. No, none of them is <span className="k">"boost the post".</span></h2>
          <div className="counter d"><b id="stepN">1/6</b>steps lit up as you scroll</div>
        </div>
        <div className="steps" id="steps">
          <span className="ln"></span>
          <span className="lf" id="lf"></span>
          <div className="st">
            <span className="s">Step 1</span>
            <h3>Find the USP.</h3>
            <p className="d">We dig until we find the real reason people should buy from you, and the pain it solves.<span className="c">Spoiler: "premium quality" isn't one.</span></p>
          </div>
          <div className="st">
            <span className="s">Step 2</span>
            <h3>Find the story.</h3>
            <p className="d">Everyone loves a rags-to-riches story. We find yours and turn it into ads people actually watch to the end.</p>
          </div>
          <div className="st">
            <span className="s">Step 3</span>
            <h3>Educate the founder.</h3>
            <p className="d">We show you where your money is leaking and what to stop paying for. <span className="m">We'd rather you understand your own numbers.</span><span className="c">Some agencies hide this.</span></p>
          </div>
          <div className="st">
            <span className="s">Step 4</span>
            <h3>Play the long game.</h3>
            <p className="d">Low risk, high profit, <span className="x">no "let's burn ₹5 lakh and see".</span> Rome wasn't built in a day, and neither was any brand worth building.</p>
          </div>
          <div className="st">
            <span className="s">Step 5</span>
            <h3>Apply the 80/20 rule.</h3>
            <p className="d">20% of products and ads drive 80% of results. We find that 20% and put the budget there.</p>
          </div>
          <div className="st">
            <span className="s">Step 6</span>
            <h3>Go all in.</h3>
            <p className="d">Once we hit product-market fit and the numbers hold, we scale hard.<span className="c">That's the fun part.</span></p>
          </div>
        </div>
      </div>
      <div className="wrap">
        <p className="kick" data-r="">And a dedicated team runs all six steps, not <span className="x">one person juggling 15 brands</span> and a nervous breakdown.</p>
      </div>
    </section>
  );
}
