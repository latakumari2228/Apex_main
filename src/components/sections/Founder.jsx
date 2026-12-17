// 10. Founder letter. Tailwind, mobile-first: card above letter on phones; from 981px the card sits
// left and sticks while the letter scrolls.
import { founderPhoto } from '../../assets/index.js';

export default function Founder() {
  return (
    <section className="band blueband" id="founder">
      <div className="wrap">
        <div className="lab" data-r>
          <b>
            <svg className="xmk" aria-hidden="true">
              <use href="#xmk" />
            </svg>
            09
          </b>
          <i></i>Letter from the founder
        </div>
        <div className="mt-2.5 grid grid-cols-1 items-start gap-7 xl:grid-cols-[minmax(0,.62fr)_minmax(0,1.38fr)]">
          <aside data-r className="top-24 rounded-[26px] border border-white/20 bg-white/[.08] p-5 text-white xl:[position:sticky]">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[18px] [background:radial-gradient(120%_80%_at_30%_10%,#4C83EA,#163E8F_55%,#0B0D12)] xl:aspect-[4/5]">
              <img decoding="async" loading="lazy" width="720" height="900" className="absolute inset-0 h-full w-full object-cover object-[50%_18%] xl:object-[40%_30%]" src={founderPhoto} alt="Aditya, founder of Apex Consulting" />
            </div>
            <p className="mt-4 text-[24px] font-semibold tracking-[-.02em]">Aditya</p>
            <p className="text-[15px] text-[#DCE6FF]">Founder, Apex Consulting</p>
            <ul className="mb-5 mt-4 list-none border-t border-white/20 p-0 [&>li]:flex [&>li]:items-baseline [&>li]:justify-between [&>li]:gap-2.5 [&>li]:border-b [&>li]:border-white/20 [&>li]:py-2.5 [&>li]:text-[14px] [&>li]:text-[#DCE6FF] [&_b]:!text-[18px] [&_b]:!font-semibold [&_b]:text-white">
              <li>
                <b className="num">7</b>
                <span>years building Apex</span>
              </li>
              <li>
                <b className="num">3</b>
                <span>houses under one roof</span>
              </li>
              <li>
                <b className="num">1</b>
                <span>notebook, still unfinished</span>
              </li>
            </ul>
            <a className="btn inv book w-full justify-center !px-[18px] !py-3.5 !text-[15px]" href="#book">
              Book a call with Aditya <span className="ar">→</span>
            </a>
          </aside>
          <article id="letter" data-r="2" className="relative overflow-hidden rounded-[28px] border-t-[6px] border-lime bg-white p-[clamp(28px,5vw,64px)] text-ink shadow-[0_50px_100px_-40px_rgba(0,0,0,.5)] [&>p]:mt-[18px] [&>p]:font-serif [&>p]:text-[clamp(19px,1.8vw,22px)] [&>p]:leading-[1.55] [&>p]:text-[#262B38] [&>p_b]:font-semibold">
            <div className="mb-[30px] flex items-center justify-between gap-4 border-b border-line pb-5">
              <svg
                className="h-[47px] w-28"
                viewBox="0 0 168 70"
                style={{ '--ape': '#1C5DC9', '--xm': '#000' }}
                aria-label="Apex"
              >
                <use href="#apex" />
              </svg>
              <span className="text-right text-[13px] leading-[1.45] text-slate">
                From the desk of Aditya
                <br />
                Ahmedabad
              </span>
            </div>
            <h2 className="!max-w-none !text-[clamp(30px,3.6vw,46px)]">Why I built this.</h2>
            <p className="!mt-[22px] !font-hand !text-[32px] !text-blue">Dear founder,</p>
            <p>
              When I was a kid, I had more ideas than pocket money. I filled notebooks with brands I wanted to
              build, and every time I hit the same wall: <b>each idea needed a completely different team.</b>{' '}
              Different skills, different experience, different people. I couldn't afford one of them, let
              alone all of them.
            </p>
            <p>
              So I made a quiet decision. Build the team first. Build it so well that it can take any idea,
              mine or anyone else's, and scale it.
            </p>
            <p>
              Apex started in 2019 as a laptop and a lot of confidence. Today we're 35+ people across three
              houses: performance marketing, UGC and influencers, and websites. We've worked with 46 D2C
              brands, managed ₹78 Cr+ in ad spend and built our own store to ₹1 Cr+ a month.
            </p>
            <p>
              Here's the honest part. When I started in 2019, I gave myself ten years to build these teams,
              and then to launch household brands of our own. We're in year seven, and the teams are nearly
              there. That's exactly why your brand gets our best work.{' '}
              <span className="k">Every system we build for you is a system I'd bet my own brands on.</span>{' '}
              If it isn't good enough for that, it isn't good enough for you.
            </p>
            <p>If you're building something real, I'd love to help you build it properly.</p>
            <span id="sig" className="mt-[26px] block w-max font-hand text-[54px] leading-none text-blue [clip-path:inset(0_100%_0_0)] [transition:clip-path_1.6s_ease_.4s] [&.in]:[clip-path:inset(0_0_0_0)]">
              Aditya
            </span>
            <p className="!mt-5 -rotate-1 !font-hand !text-[29px] !leading-[1.35] !text-ink [&>b]:text-blue">
              <b>P.S.</b> The kid with the notebook is a bit annoyed I'm lending his team out.{' '}
              <span className="px-[.08em] [background:linear-gradient(#C6FF3D,#C6FF3D)_no-repeat_0_85%/100%_.38em]">He'll get over it.</span>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
