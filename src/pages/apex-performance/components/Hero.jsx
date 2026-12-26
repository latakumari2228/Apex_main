// 1. Hero + Vsl
// Same markup as your Annual Report design. Text, links and images can be edited here.
import { Fragment } from 'react';

const H1_WORDS = "We've been scaling D2C brands for 7 years.".split(' ');

export default function Hero() {
  return (
    <section className="band dark hero" id="top">
      <nav className="hnav" aria-label="Apex">
        <a className="logo" href="#top" aria-label="Apex Consulting"><svg className="apx hlogo" viewBox="0 0 168 70" role="img" aria-label="Apex Consulting"><path className="l1" d="M14.3886 52.0988H0.000976562V20.83H31.7791L43.0614 52.0988H28.695L26.8205 46.8113H16.2631L14.3886 52.0988ZM10.477 39.4371H24.2032L21.5436 31.6703L10.4805 39.4371H10.477Z" /><path className="l2" d="M35.0674 20.83H66.0886C70.2443 20.83 73.438 21.8451 75.6662 23.8716C77.8944 25.9018 79.0085 28.4093 79.0085 31.4015C79.0085 34.3936 77.951 36.8092 75.836 38.8606C73.721 40.9084 71.1745 41.934 68.1965 41.934C65.7137 41.934 63.2379 41.0251 60.7693 39.2072L71.4291 52.0952H46.4028L35.0674 20.83ZM50.7071 27.5923L57.0379 34.5598C57.4624 34.6695 61.5898 34.5598 61.9612 34.5598C63.0399 34.5598 63.9135 34.2309 64.5784 33.5766C65.2433 32.9223 65.5793 32.0593 65.5793 30.9947C65.5793 29.9302 65.2963 29.1132 64.7269 28.5048C64.1575 27.8965 63.3511 27.5923 62.3007 27.5923H50.7071Z" /><path className="l3" d="M121.435 37.1415L109.597 52.1022L74.9189 51.9925L82.6291 20.7485L109.597 20.8334L121.435 35.4333L96.9956 28.6815V32.5543H105.763V40.4024H96.9956V44.254L121.435 37.1415Z" /><path className="lx" d="M123.856 36.2822L111.17 20.8335H126.877L131.666 26.5914L136.242 20.8335L167.939 0.691507L139.563 36.1974L166.581 69.0683L136.904 52.0988L131.754 45.8917L126.795 52.0988H111.173L123.86 36.2787L123.856 36.2822Z" /></svg></a>
        <ul className="site-links">
          <li><a href="/">Apex home</a></li>
          <li><a href="/pages-that-sell/">Pages That Sell</a></li>
          <li><a href="https://hookhouse.in/" target="_blank" rel="noopener">Hook House</a></li>
        </ul>
        <a className="btn book hbtn" href="#book">Book a call <span className="ar">→</span></a>
        {' '}
        <button className="site-burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-menu"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path className="b-open" d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path className="b-close" d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></button>
        <div className="site-menu" id="site-menu">
          <a href="/">Apex home<span aria-hidden="true">→</span></a>
          {' '}
          <a href="#top" aria-current="page" data-close="">Apex Performance<span aria-hidden="true">•</span></a>
          {' '}
          <a href="/pages-that-sell/">Pages That Sell<span aria-hidden="true">→</span></a>
          {' '}
          <a href="https://hookhouse.in/" target="_blank" rel="noopener">Hook House<span aria-hidden="true">→</span></a>
        </div>
      </nav>
      <div className="wrap">
        {/* The words rise in one after another (CSS only, home.css), so the headline doesn't wait for JavaScript. */}
        <h1 id="h1">{H1_WORDS.map((w, i) => <Fragment key={i}>{i > 0 && ' '}<span className="w" style={{ '--i': i }}>{w}</span></Fragment>)}</h1>
        <p className="punch">In agency years, that's <span className="pm">basically a century.</span></p>
        <p className="lede">We take fewer brands than we could, give each one a full team, and <span className="k">grow it like it's ours.</span> <span className="c">It's a very inefficient business model. It also works.</span></p>
        <p className="vsl-l">Watch this first. It's the closest thing to an audit you'll get without booking one.</p>
        <div className="vsl" id="vsl">
          <span className="top-l">Vol. 07 · The cover story</span>
          {' '}
          <button className="play" id="play" type="button" aria-label="Play the video"><svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg></button>
          <p className="note">Video coming soon. Book the audit and we'll walk you through it live.</p>
          <div className="meta">
            <span>audit loading</span>
            <span className="bar"><i id="vbar"></i></span>
            <span id="vpct">0%</span>
          </div>
        </div>
        <div className="cta">
          <a className="btn big book" id="heroBtn" href="#book">Book my free growth audit <span className="ar">→</span></a>
          {' '}
          <small>30 minutes. You'll leave knowing exactly what to fix next, even if you never work with us. <span className="c">We're generous like that. (It's also a very good sales strategy.)</span></small>
        </div>
      </div>
    </section>
  );
}
