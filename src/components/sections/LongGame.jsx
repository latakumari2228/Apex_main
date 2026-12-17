// 9. The long game: the road to 2029. Tailwind, mobile-first: on phones the road runs down the left;
// from 901px it runs across. The reveal script adds .in to #road, which grows the line (group-[.in]/road).
const STEPS = [
  { k: 'done', yr: '2019', h: 'One laptop.', p: 'Apex starts in Ahmedabad. One person, a lot of confidence and a very patient first client.' },
  { k: 'done', yr: 'The years in between', h: 'The team gets built.', p: '46 brands, ₹78 Cr+ of ad spend, two Shark Tank deals and an in-house store that now does ₹1 Cr+ a month.' },
  { k: 'now', yr: 'Today · year 7 of 10', h: 'The teams, nearly finished.', p: 'Three houses, 35+ people, all reading the same data. Still improving every week, and you get each improvement as it happens.' },
  { k: 'future', yr: '2029 · year 10', h: 'Household brands.', p: 'The teams start launching brands of our own. They keep scaling yours too: new teams will keep being added, and everything they learn on our brands comes back to yours.' },
];
const DOT = {
  done: 'before:border-sky before:bg-blue',
  now: 'before:border-lime before:bg-lime before:shadow-[0_0_0_8px_rgba(198,255,61,.18)]',
  future: 'opacity-[.85] before:border-[#3A4357] before:bg-ink',
};
const PILLARS = [
  { r: undefined, fg: '4', h: 'New brands a quarter', p: "We could take more. We'd rather grow four properly than manage twelve badly." },
  { r: '2', fg: '₹1 Cr+', h: 'Our money first', p: 'Every playbook runs on our own store before it runs on yours.' },
  { r: '3', fg: '9', h: 'A team, not a person', p: 'Specialists on your brand, with names, faces and a WhatsApp group that replies.' },
  { r: '4', fg: '25/46', h: 'Years, not campaigns', p: "25 of the 46 brands we've worked with are still with us. We work on 3-, 6- and 12-month terms." },
];


export default function LongGame() {
  return (
    <section className="band dark" id="long">
      <div className="wrap">
        <div className="lab" data-r>
          <b>
            <svg className="xmk" aria-hidden="true">
              <use href="#xmk" />
            </svg>
            08
          </b>
          <i></i>The 10-year plan
        </div>
        <h2 data-r>
          We gave ourselves ten years. <span className="k">We're in year seven.</span>
        </h2>
        <p className="lede" data-r>
          In 2019 the plan was simple: spend ten years building teams good enough to scale any brand, then
          launch our own. The teams are almost where they need to be. Until 2029, and long after it,{' '}
          <span className="m">every improvement we make lands on our clients' brands first.</span>
        </p>
        <div id="road" className="group/road relative mt-14">
          <div className="absolute bottom-0 left-[9px] top-0 w-[3px] rounded-[3px] bg-line-dark lg:bottom-auto lg:left-0 lg:right-0 lg:top-[27px] lg:h-[3px] lg:w-auto">
            <i className="absolute inset-y-0 left-0 h-0 w-full rounded-[3px] bg-gradient-to-r from-sky to-blue transition-[height] duration-[1.8s] ease-reveal group-[.in]/road:h-[66%] lg:h-auto lg:w-0 lg:transition-[width] lg:group-[.in]/road:h-auto lg:group-[.in]/road:w-[70%]"></i>
          </div>
          <div className="relative grid grid-cols-1 gap-0 lg:grid-cols-4 lg:gap-5">
            {STEPS.map((st) => (
              <div key={st.yr}
                className={`relative pb-[34px] pl-11 before:absolute before:left-0 before:top-0.5 before:h-5 before:w-5 before:rounded-full before:border-[3px] before:border-solid before:border-[#3A4357] before:bg-ink before:content-[''] lg:pb-0 lg:pl-0 lg:pt-[62px] lg:before:top-[18px] ${DOT[st.k]}`}>
                {st.k === 'now' && (
                  <span className="mb-0.5 block whitespace-nowrap font-hand text-[22px] text-lime lg:absolute lg:-top-[22px] lg:left-0 lg:mb-0">you are here</span>
                )}
                <span className={`font-mono text-[14px] ${st.k === 'future' ? 'text-lime' : 'text-sky'}`}>{st.yr}</span>
                <h3 className="mt-1 !text-[22px]">{st.h}</h3>
                <p className="mt-2 text-[15.5px] text-haze">{st.p}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pl) => (
            <div key={pl.h} data-r={pl.r}
              className="rounded-[22px] border border-line-dark bg-ink-2 p-6 transition-[border-color,transform] duration-300 hover:-translate-y-[3px] hover:border-sky/40">
              <div className="num text-[clamp(34px,3.4vw,46px)] !font-semibold leading-none !tracking-[-.04em]">{pl.fg}</div>
              <h3 className="mt-3.5 !text-[18px]">{pl.h}</h3>
              <p className="mt-2 text-[15px] text-haze">{pl.p}</p>
            </div>
          ))}
        </div>
        <div className="cta" data-r>
          <a className="btn book" href="#book">
            See if we're a fit <span className="ar">→</span>
          </a>
          <small>
            We're not for everyone: not for the cheapest quote, not for 10x by Friday, and not for "let's try
            it for a month".
          </small>
        </div>
      </div>
    </section>
  );
}
