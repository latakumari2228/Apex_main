// Creative Archive
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function CreativeArchive() {
  return (
    <>
      <section className="band dark crea" id="creatives">
        <div className="wrap">
          <div className="lab" data-r=""><b><svg className="xmk" aria-hidden="true"><use href="#xmk" /></svg>03</b><i></i>Creative archive</div>
          <div className="crea-hd">
            <h2 data-r="">These stopped the scroll. Then they <span className="k">paid the rent.</span></h2>
            <p className="lede" data-r="">A few of the statics and stories we've made for our brands. Every one was briefed from ad data, not a mood board.<span className="c"><span><span className="hv">Hover the wall to stop the scroll.</span><span className="tp">Tap the wall to stop the scroll.</span> That's literally the job.</span></span></p>
          </div>
          <div className="crea-grid">
            {/* Stories 9:16 */}
            <div className="stage" data-r="">
              <p className="fmt"><span className="fdot"></span>Stories · 9:16</p>
              <div className="deck">
                <button className="peek prev" type="button" id="stPrevPeek" aria-label="Previous story"></button>
                <div className="phone" id="phone" tabIndex="0" aria-roledescription="story player" aria-label="Story ads, tap left or right to move">
                  <div className="bars" id="bars">
                  </div>
                  <div className="shead">
                    <span className="sav" id="sAv">B</span>
                    <span><b id="sBrand">Apex client</b><small>Sponsored</small></span>
                  </div>
                  <button className="snd" id="sSnd" type="button" aria-label="Turn sound on" aria-pressed="false"><svg className="s-off" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="m23 9-6 6M17 9l6 6" /></svg><svg className="s-on" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg></button>
                  <div className="slides" id="slides">
                  </div>
                  <button className="tap l" type="button" aria-label="Previous story"></button>
                  {' '}
                  <button className="tap r" type="button" aria-label="Next story"></button>
                  {' '}
                  <span className="scta">Shop now</span>
                </div>
                <button className="peek next" type="button" id="stNextPeek" aria-label="Next story"></button>
              </div>
              <div className="scap">
                <span className="num" id="sCount">01 / 10</span>
                <span id="sNote">[What it did]</span>
              </div>
            </div>
            {/* Feed 1:1 */}
            <div className="wallbox" data-r="2">
              <p className="fmt"><span className="fdot"></span>Feed posts · 1:1</p>
              <div className="wall" id="wall" aria-label="Feed post ads">
                <div className="wcol" style={{ "--d": "46s" }}>
                </div>
                <div className="wcol rev" style={{ "--d": "54s" }}>
                </div>
                <div className="wcol" style={{ "--d": "50s" }}>
                </div>
                <span className="stopped" aria-hidden="true">Scroll stopped. That's the job.</span>
              </div>
            </div>
          </div>
          <div className="cta center" data-r="">
            <a className="btn book" href="#book">I want ads like these <span className="ar">→</span></a>
          </div>
        </div>
      </section>
      <div className="lbx" id="lbx" role="dialog" aria-modal="true" aria-label="Creative preview">
        <button className="lx-c" type="button" id="lxClose" aria-label="Close">×</button>
        {' '}
        <button className="lx-n p" type="button" id="lxPrev" aria-label="Previous">‹</button>
        <figure className="lx-f">
          <div className="lx-m" id="lxMedia">
          </div>
          <figcaption id="lxCap"></figcaption>
        </figure>
        <button className="lx-n n" type="button" id="lxNext" aria-label="Next">›</button>
      </div>
    </>
  );
}
