// 5. The loop: how the three houses work as one machine. Tailwind, mobile-first (ring above text on phones,
// side by side from 901px). Step buttons/text are generated: styles/fx/loop-steps.css.
import { useOnce } from '../../hooks/useOnce.js';
import initLoop from '../../lib/effects/loop.js';

export default function Loop() {
  useOnce(initLoop);
  return (
    <section className="band overflow-clip" id="loop">
      <div className="wrap">
        <div className="lab" data-r>
          <b>
            <svg className="xmk" aria-hidden="true">
              <use href="#xmk" />
            </svg>
            04
          </b>
          <i></i>How the houses work together
        </div>
        <h2 data-r>
          Most vendors hand over files. <span className="k">Our houses hand over data.</span>
        </h2>
        <p className="lede" data-r>
          This is the unfair part. Every step makes the next one smarter, and every brand we work with makes
          the data better for the next one.{' '}
          <span className="c">Ours included. We're our own best test subject.</span>
        </p>
        <div className="mt-[52px] grid grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-14">
          <div id="ring2" data-r className="relative mx-auto aspect-square w-[88%] max-w-[520px] sm:w-full">
            <svg className="track absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="43" fill="none" stroke="#E2E6F2" strokeWidth="1.2" />
              <circle
                cx="50"
                cy="50"
                r="43"
                fill="none"
                stroke="#255DC8"
                strokeWidth="1.2"
                strokeDasharray="1.5 3.5"
                opacity=".6"
              />
            </svg>
            <div className="orbit absolute inset-0 animate-[spin_14s_linear_infinite]" aria-hidden="true">
              <i className="absolute left-1/2 top-[7%] -m-1.5 h-3 w-3 rounded-full bg-lime shadow-[0_0_14px_#C6FF3D]"></i>
            </div>
            <div className="absolute inset-[30%] grid place-items-center rounded-full border border-line bg-white p-3 text-center shadow-[0_20px_50px_-30px_rgba(37,93,200,.6)]">
              <span>
                <b className="block text-[clamp(20px,2.2vw,28px)] leading-[1.05] tracking-[-.03em]">₹78 Cr+</b>
                <span className="mt-1 block text-[13px] text-slate">of ad data, growing every day</span>
              </span>
            </div>
          </div>
          <div>
            <div className="lptx min-h-0 lg:min-h-[300px]" id="lptx" aria-live="polite"></div>
            <div className="mt-[26px] flex items-center gap-2.5 [&>button]:h-12 [&>button]:w-12 [&>button]:cursor-pointer [&>button]:rounded-full [&>button]:border [&>button]:border-line [&>button]:bg-white [&>button]:text-[20px] [&>button:hover]:border-blue [&>button:hover]:text-blue">
              <button type="button" id="lpPrev" aria-label="Previous step">
                ‹
              </button>
              <button type="button" id="lpNext" aria-label="Next step">
                ›
              </button>
              <span id="lpN" className="ml-1.5 font-mono text-[14px] text-slate">1 / 5</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
