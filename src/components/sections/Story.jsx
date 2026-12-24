// 2. Origin story: scroll-driven dots that re-form each chapter.
// Tailwind, mobile-first: phones stack the scene above the captions; 901px+ puts them side by side.
// The moving dots/ideas/labels inside #scene are styled in styles/fx/story-scene.css.
import { useOnce } from '../../hooks/useOnce.js';
import initStory from '../../lib/effects/story.js';

export default function Story() {
  useOnce(initStory);
  return (
    <section id="story" className="bg-[#FBFAF6]">
      <div className="px-[max(5vw,18px)] pt-[clamp(72px,9vw,128px)]">
        <div className="wrap">
          <div className="lab" data-r>
            <b>
              <svg className="xmk" aria-hidden="true">
                <use href="#xmk" />
              </svg>
              01
            </b>
            <i></i>Where Apex comes from
          </div>
          <h2 data-r>
            It started with a notebook, <span className="k">not a business plan.</span>
          </h2>
          <p className="lede" data-r>
            Most agencies start because someone was good at ads. Apex started because a kid had too many ideas
            and no way to build any of them. Scroll, and watch the dots: each one is a person.
          </p>
        </div>
      </div>
      <div id="scroller" className="relative h-[560vh] lg:h-[520vh]">
        <div className="[position:sticky] top-0 mx-auto grid h-screen supports-[height:100svh]:h-svh max-w-wrap grid-cols-1 grid-rows-[auto_minmax(0,1fr)] items-start gap-3.5 px-4 pb-4 pt-[76px] lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:grid-rows-none lg:items-center lg:gap-14 lg:px-[max(5vw,18px)] lg:pb-9 lg:pt-[84px]">
          <div id="caps" className="relative h-full min-h-0 [&_.cap>p]:mt-2 [&_.cap>p]:max-w-[44ch] [&_.cap>p]:text-[15.5px] [&_.cap>p]:text-slate [&_.cap>p_b]:font-semibold [&_.cap>p_b]:text-ink [&_.cap>h3]:mt-1.5 [&_.cap>h3]:text-[25px] [&_.cap>h3]:leading-[1.05] [&_.cap>h3]:tracking-[-.03em] lg:h-auto lg:min-h-[400px] lg:[&_.cap>h3]:mt-2.5 lg:[&_.cap>h3]:text-[clamp(28px,3.2vw,44px)] lg:[&_.cap>p]:mt-4 lg:[&_.cap>p]:text-[clamp(17px,1.4vw,19px)]">
            <div className="cap absolute inset-x-0 top-0 pointer-events-none translate-y-6 opacity-0 [transition:opacity_.55s_ease,transform_.7s_cubic-bezier(.2,.7,.2,1)] [&.on]:pointer-events-auto [&.on]:translate-y-0 [&.on]:opacity-100 on">
              <span className="flex items-center gap-2.5 font-mono text-[13px] text-blue [&>i]:h-px [&>i]:flex-[0_0_28px] [&>i]:bg-current [&>i]:opacity-50">
                Chapter 1 of 5<i></i>Before Apex
              </span>
              <h3>A kid with ideas. And empty pockets.</h3>
              <p>
                Aditya grew up filling notebooks with brands he wanted to build. He had the ideas.{' '}
                <b>He didn't have money, or anyone to build them with.</b>
              </p>
            </div>
            <div className="cap absolute inset-x-0 top-0 pointer-events-none translate-y-6 opacity-0 [transition:opacity_.55s_ease,transform_.7s_cubic-bezier(.2,.7,.2,1)] [&.on]:pointer-events-auto [&.on]:translate-y-0 [&.on]:opacity-100">
              <span className="flex items-center gap-2.5 font-mono text-[13px] text-blue [&>i]:h-px [&>i]:flex-[0_0_28px] [&>i]:bg-current [&>i]:opacity-50">
                Chapter 2 of 5<i></i>The wall
              </span>
              <h3>Every idea needed a different team.</h3>
              <p>
                A food brand needs different people from a skincare brand. A fashion label needs ads that can
                sell 300 variants. <b>Every idea meant starting from zero,</b> with a team he couldn't afford.
              </p>
            </div>
            <div className="cap absolute inset-x-0 top-0 pointer-events-none translate-y-6 opacity-0 [transition:opacity_.55s_ease,transform_.7s_cubic-bezier(.2,.7,.2,1)] [&.on]:pointer-events-auto [&.on]:translate-y-0 [&.on]:opacity-100">
              <span className="flex items-center gap-2.5 font-mono text-[13px] text-blue [&>i]:h-px [&>i]:flex-[0_0_28px] [&>i]:bg-current [&>i]:opacity-50">
                Chapter 3 of 5<i></i>2019
              </span>
              <h3>So he flipped the order.</h3>
              <p>
                Build the team first. <b>Make it good enough to scale any brand,</b> in any category, and let
                the ideas plug in later. In 2019 that team was one laptop in Ahmedabad.
              </p>
            </div>
            <div className="cap absolute inset-x-0 top-0 pointer-events-none translate-y-6 opacity-0 [transition:opacity_.55s_ease,transform_.7s_cubic-bezier(.2,.7,.2,1)] [&.on]:pointer-events-auto [&.on]:translate-y-0 [&.on]:opacity-100">
              <span className="flex items-center gap-2.5 font-mono text-[13px] text-blue [&>i]:h-px [&>i]:flex-[0_0_28px] [&>i]:bg-current [&>i]:opacity-50">
                Chapter 4 of 5<i></i>Today
              </span>
              <h3>Then the team got very, very good.</h3>
              <p>
                35+ people across three houses. 46 D2C brands, ₹78 Cr+ in ad spend, and{' '}
                <b>our own store at ₹1 Cr+ a month</b>, where every playbook is tested on our money first.
              </p>
            </div>
            <div className="cap absolute inset-x-0 top-0 pointer-events-none translate-y-6 opacity-0 [transition:opacity_.55s_ease,transform_.7s_cubic-bezier(.2,.7,.2,1)] [&.on]:pointer-events-auto [&.on]:translate-y-0 [&.on]:opacity-100">
              <span className="flex items-center gap-2.5 font-mono text-[13px] text-blue [&>i]:h-px [&>i]:flex-[0_0_28px] [&>i]:bg-current [&>i]:opacity-50">
                Chapter 5 of 5<i></i>2029
              </span>
              <h3>Year ten: household brands.</h3>
              <p>
                Ten years from 2019 to build the teams, then brands of our own.{' '}
                <b>We're in year seven, and the teams are nearly there.</b> New ones keep joining, and every
                improvement reaches your brand first.
              </p>
            </div>
            <div id="rail" className="absolute bottom-0 left-0 flex items-center gap-2 [&>button]:grid [&>button]:h-9 [&>button]:w-9 [&>button]:cursor-pointer [&>button]:place-items-center [&>button]:border-0 [&>button]:bg-transparent [&>button]:p-0 lg:[&>button]:h-11 lg:[&>button]:w-11 [&_i]:relative [&_i]:block [&_i]:h-1 [&_i]:w-full [&_i]:overflow-hidden [&_i]:rounded-sm [&_i]:bg-line [&_b]:absolute [&_b]:inset-0 [&_b]:origin-left [&_b]:scale-x-0 [&_b]:bg-blue [&_b]:transition-transform [&_b]:duration-300">
              <button type="button" aria-label="Chapter 1">
                <i>
                  <b></b>
                </i>
              </button>
              <button type="button" aria-label="Chapter 2">
                <i>
                  <b></b>
                </i>
              </button>
              <button type="button" aria-label="Chapter 3">
                <i>
                  <b></b>
                </i>
              </button>
              <button type="button" aria-label="Chapter 4">
                <i>
                  <b></b>
                </i>
              </button>
              <button type="button" aria-label="Chapter 5">
                <i>
                  <b></b>
                </i>
              </button>
              <span id="railN" className="ml-1.5 font-mono text-[12.5px] text-slate">1 / 5</span>
            </div>
          </div>
          <div
            id="scene"
            className="relative -order-1 h-[52svh] overflow-hidden rounded-[22px] shadow-[0_40px_80px_-40px_rgba(11,13,18,.7)] [background:radial-gradient(120%_90%_at_50%_0%,#18213A,#0B0D12_70%)] before:absolute before:inset-0 before:content-[''] before:[background-image:radial-gradient(rgba(143,176,255,.12)_1px,transparent_1.4px)] before:[background-size:20px_20px] lg:order-none lg:aspect-[1/.84] lg:h-auto lg:rounded-[30px]"
            role="img"
            aria-label="Animation: one kid with four ideas, the four different teams they needed, one team built first, 35 people today, and a timeline from 2019 to 2029"
          >
            <svg className="ln absolute inset-0 h-full w-full" id="sln" aria-hidden="true"></svg>
            <span className="absolute bottom-3 right-3.5 z-[4] font-mono text-[10.5px] text-[#6B7590]">ideas shown are illustrative</span>
          </div>
        </div>
      </div>
      <p data-r className="mx-auto max-w-wrap px-[max(5vw,18px)] pb-[clamp(72px,9vw,120px)] pt-6 text-[clamp(24px,2.8vw,36px)] font-medium leading-[1.3] tracking-[-.02em]">
        <span className="block max-w-[30ch]">
          That's why we behave a little differently. We're not building a client list. We're building{' '}
          <span className="m">a machine that makes brands grow,</span> and your brand gets to use it.
        </span>
      </p>
    </section>
  );
}
