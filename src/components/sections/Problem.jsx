// 3. The problem: the group chat that plays out five problems.
// Tailwind, mobile-first (phone + list stacked; 901px+ side by side). The view switch sets data-v on #pg,
// read here with group-data-[v=apex]/pg variants. Chat bubbles + cards: styles/fx/problem-chat.css.
import { useOnce } from '../../hooks/useOnce.js';
import initChat from '../../lib/effects/chat.js';

export default function Problem() {
  useOnce(initChat);
  return (
    <section className="band mist" id="problem">
      <div className="wrap">
        <div className="lab" data-r>
          <b>
            <svg className="xmk" aria-hidden="true">
              <use href="#xmk" />
            </svg>
            02
          </b>
          <i></i>The problem we kept seeing
        </div>
        <h2 data-r>
          Right now, your brand is probably <span className="k">a group chat.</span>
        </h2>
        <p className="lede" data-r>
          An ads freelancer, a content agency, an influencer guy, a web developer, and you in the middle,
          translating. Watch a normal week play out. Every message is one of five problems we saw again and
          again.
        </p>
        <div data-r className="mt-9 flex flex-wrap items-center gap-2.5">
          <div role="group" aria-label="Choose a view" className="sw2 inline-flex rounded-full border border-line bg-white p-1 [&>button]:flex [&>button]:min-h-[44px] [&>button]:cursor-pointer [&>button]:items-center [&>button]:gap-2 [&>button]:rounded-full [&>button]:border-0 [&>button]:bg-transparent [&>button]:px-[13px] [&>button]:py-[9px] [&>button]:text-[14px] [&>button]:font-semibold [&>button]:text-slate sm:[&>button]:px-[18px] sm:[&>button]:py-2.5 sm:[&>button]:text-[15px] [&_i]:h-2 [&_i]:w-2 [&_i]:rounded-full [&_i]:bg-current [&_i]:opacity-50 [&>button[aria-pressed=true]]:text-white [&>button[aria-pressed=true]_i]:bg-white [&>button[aria-pressed=true]_i]:opacity-100 [&>button[data-v=today][aria-pressed=true]]:bg-red [&>button[data-v=apex][aria-pressed=true]]:bg-blue">
            <button type="button" data-v="today" aria-pressed="true">
              <i></i>Your brand today
            </button>
            <button type="button" data-v="apex" aria-pressed="false">
              <i></i>Your brand at Apex
            </button>
          </div>
          <button type="button" id="replay" className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-[14.5px] font-semibold text-slate hover:border-blue hover:text-blue">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Replay
          </button>
        </div>
        <div id="pg" data-v="today" className="group/pg mt-11 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,430px)_minmax(0,1fr)] lg:gap-14">
          <div data-r>
            <div className="mx-auto w-full max-w-[430px] rounded-[36px] bg-ink p-2.5 shadow-[0_40px_80px_-36px_rgba(11,13,18,.6)] lg:m-0 lg:w-auto lg:max-w-none">
              <div className="relative flex h-[470px] flex-col overflow-hidden rounded-[28px] bg-[#EFE9DF] before:pointer-events-none before:absolute before:inset-0 before:content-[''] before:[background-image:radial-gradient(rgba(11,13,18,.05)_1.2px,transparent_1.6px)] before:[background-size:16px_16px] sm:h-[520px] lg:h-[600px]">
                <div className="relative z-[1] flex items-center gap-[11px] bg-[#1F2A33] px-4 pb-[13px] pt-4 text-white transition-[background] duration-500 group-data-[v=apex]/pg:bg-blue">
                  <span id="chAv" className="grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-[#55626E] text-[15px] font-bold transition-[background] duration-500 group-data-[v=apex]/pg:bg-white group-data-[v=apex]/pg:text-blue">
                    B
                  </span>
                  <span style={{ minWidth: '0' }}>
                    <b id="chT" className="block text-[15.5px] leading-[1.2]">Brand stuff FINAL final</b>
                    <small id="chS" className="block overflow-hidden text-ellipsis whitespace-nowrap text-[12.5px] text-white/[.72]">Ads guy, Content agency, Influencer, Web dev, You</small>
                  </span>
                </div>
                <div className="pban" id="pban" aria-hidden="true"></div>
                <div className="msgs" id="msgs" aria-live="polite">
                  <div className="typing" id="typing">
                    <i></i>
                    <i></i>
                    <i></i>
                    <small id="typW"></small>
                  </div>
                </div>
                <div aria-hidden="true" className="relative z-[1] flex gap-2 px-2.5 pb-3 pt-2">
                  <span className="flex h-10 flex-1 items-center rounded-full bg-white px-4 text-[14px] text-[#8A939C]">Message</span>
                  <i className="h-10 w-10 flex-none rounded-full bg-[#1F9D55] group-data-[v=apex]/pg:bg-blue"></i>
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-[13px] text-slate">A dramatisation. Any resemblance to your group chat is not a coincidence.</p>
          </div>
          <div data-r="2">
            <h3 className="flex flex-wrap items-baseline justify-between gap-3 !text-[clamp(22px,2.2vw,28px)] !tracking-[-.02em]">
              <span id="sideT">What's actually going wrong</span>
              <em id="cnt" className="font-mono text-[15px] font-medium not-italic text-red transition-colors duration-[.4s] group-data-[v=apex]/pg:text-[#1F9D55]">0 / 5 problems</em>
            </h3>
            <div id="prs" className="mt-[18px] grid gap-2.5">
              <div className="pr">
                <span className="n">01</span>
                <div>
                  <h4>Nobody shares the data.</h4>
                  <p>
                    The people making your content can't see which ads are selling. So they ask for
                    screenshots, and guess.
                  </p>
                  <p className="fx">
                    <b>Fixed:</b> every house reads the same ad account, every day.
                  </p>
                </div>
              </div>
              <div className="pr">
                <span className="n">02</span>
                <div>
                  <h4>Content gets made on vibes.</h4>
                  <p>
                    "Trending format" beats "what your buyers respond to", because nobody has the numbers.
                  </p>
                  <p className="fx">
                    <b>Fixed:</b> Hook House writes hooks from what's already winning.
                  </p>
                </div>
              </div>
              <div className="pr">
                <span className="n">03</span>
                <div>
                  <h4>Followers get mistaken for sales.</h4>
                  <p>A big creator, a big invoice and very few orders. Reach was never the goal.</p>
                  <p className="fx">
                    <b>Fixed:</b> creators are picked on past conversions, not follower count.
                  </p>
                </div>
              </div>
              <div className="pr">
                <span className="n">04</span>
                <div>
                  <h4>Changes happen without telling anyone.</h4>
                  <p>The site changes, the ads don't, and conversion drops. Then everyone blames everyone.</p>
                  <p className="fx">
                    <b>Fixed:</b> ads and landing pages change together, on purpose.
                  </p>
                </div>
              </div>
              <div className="pr">
                <span className="n">05</span>
                <div>
                  <h4>You became the project manager.</h4>
                  <p>You're the only person who sees everything, so you chase everyone. At 11pm.</p>
                  <p className="fx">
                    <b>Fixed:</b> one team, one plan, one weekly report. You get your evenings back.
                  </p>
                </div>
              </div>
            </div>
            <div id="nudge2" className="mt-[18px] hidden flex-wrap items-center gap-3.5 rounded-[18px] bg-ink px-[18px] py-4 text-white [&.on]:flex [&.on]:animate-[fade_.5s_ease]">
              <p className="min-w-[200px] flex-1 text-[17px] font-medium">Five problems in one evening. Now see the same week at Apex.</p>
              <button className="btn !min-h-[48px] !px-5 !py-3 !text-[15.5px]" type="button" id="goApex">
                Show me <span className="ar">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
