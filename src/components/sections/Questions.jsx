// 11. Questions: searchable Q&A. Tailwind, mobile-first (stacked on phones, two columns from 901px).
// The open/close state (.qa.open) is set by lib/effects/questions.js and styled from the #qas container.
import { useOnce } from '../../hooks/useOnce.js';
import initQuestions from '../../lib/effects/questions.js';

export default function Questions() {
  useOnce(initQuestions);
  return (
    <section className="band" id="questions">
      <div className="wrap">
        <div className="lab" data-r>
          <b>
            <svg className="xmk" aria-hidden="true">
              <use href="#xmk" />
            </svg>
            10
          </b>
          <i></i>Questions from founders
        </div>
        <div className="mt-2.5 grid grid-cols-1 items-start gap-[30px] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <h2 data-r>
              Things you're <span className="k">thinking right now.</span>
            </h2>
            <p className="lede" data-r>
              Seven years of founders have asked us these. Search, or just open one.
            </p>
            <div data-r className="relative mt-[30px] [&>svg]:absolute [&>svg]:left-[18px] [&>svg]:top-1/2 [&>svg]:-translate-y-1/2 [&>svg]:text-slate">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <input
                id="q"
                type="search"
                placeholder="What's stopping you?"
                className="min-h-[58px] w-full rounded-[18px] border border-solid border-line bg-white py-4 pl-[50px] pr-[18px] text-[17px] text-ink [font:inherit] !text-[17px]"
                aria-label="Search founder questions"
                autoComplete="off"
              />
            </div>
          </div>
          <div id="qas" className="grid gap-2.5 [&_.qa]:overflow-hidden [&_.qa]:rounded-[18px] [&_.qa]:border [&_.qa]:border-solid [&_.qa]:border-line [&_.qa]:bg-white [&_.qa]:transition-[border-color,box-shadow] [&_.qa]:duration-300 [&_.qa.open]:border-blue [&_.qa.open]:shadow-[0_18px_40px_-26px_rgba(37,93,200,.6)] [&_.q]:flex [&_.q]:min-h-[60px] [&_.q]:w-full [&_.q]:cursor-pointer [&_.q]:items-center [&_.q]:justify-between [&_.q]:gap-4 [&_.q]:border-0 [&_.q]:bg-transparent [&_.q]:px-[18px] [&_.q]:py-4 [&_.q]:text-left [&_.q]:text-[16.5px] [&_.q]:font-semibold [&_.q]:tracking-[-.01em] lg:[&_.q]:px-[22px] lg:[&_.q]:py-[19px] lg:[&_.q]:text-[17.5px] [&_.q>i]:grid [&_.q>i]:h-7 [&_.q>i]:w-7 [&_.q>i]:flex-none [&_.q>i]:place-items-center [&_.q>i]:rounded-full [&_.q>i]:bg-mist [&_.q>i]:text-[18px] [&_.q>i]:not-italic [&_.q>i]:text-blue [&_.q>i]:transition-[transform,background] [&_.q>i]:duration-300 [&_.qa.open_.q>i]:rotate-45 [&_.qa.open_.q>i]:bg-blue [&_.qa.open_.q>i]:text-white [&_.a]:grid [&_.a]:grid-rows-[0fr] [&_.a]:transition-[grid-template-rows] [&_.a]:duration-[400ms] [&_.qa.open_.a]:grid-rows-[1fr] [&_.a>div]:overflow-hidden [&_.a_p]:px-[18px] [&_.a_p]:pb-[18px] [&_.a_p]:text-[15.5px] [&_.a_p]:text-slate lg:[&_.a_p]:px-[22px] lg:[&_.a_p]:pb-[22px] lg:[&_.a_p]:text-[16.5px]">
            <div className="qa">
              <button className="q" type="button" aria-expanded="false">
                "Do I have to hire all three houses?"<i>+</i>
              </button>
              <div className="a">
                <div>
                  <p>
                    No. Most brands start with one, usually wherever the money is leaking fastest. The other
                    houses still read your data in the background, so if you add one later, it starts from day
                    30, not day zero.
                  </p>
                </div>
              </div>
            </div>
            <div className="qa">
              <button className="q" type="button" aria-expanded="false">
                "Which house should I start with?"<i>+</i>
              </button>
              <div className="a">
                <div>
                  <p>
                    If your ads aren't profitable, Apex Performance. If your ads are fine but your creatives
                    are tired, Hook House. If people click and don't buy, Pages That Sell. Not sure?{' '}
                    <span className="m">That's literally what the free audit call is for.</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="qa">
              <button className="q" type="button" aria-expanded="false">
                "Do the houses really share data, or is that marketing?"<i>+</i>
              </button>
              <div className="a">
                <div>
                  <p>
                    Same company, same table, same numbers. Hook House writes scripts from what's winning in
                    Apex ad accounts. Pages That Sell builds pages from how ad traffic actually behaves.
                    Creator content gets whitelisted straight into the ads.
                  </p>
                </div>
              </div>
            </div>
            <div className="qa">
              <button className="q" type="button" aria-expanded="false">
                "You want to build your own brands. Will you compete with mine?"<i>+</i>
              </button>
              <div className="a">
                <div>
                  <p>
                    No. We don't launch our own brand in a category where we're scaling a client.{' '}
                    Our own store is where we test things on our money, so you don't have to test them on
                    yours.
                  </p>
                </div>
              </div>
            </div>
            <div className="qa">
              <button className="q" type="button" aria-expanded="false">
                "You're probably expensive."<i>+</i>
              </button>
              <div className="a">
                <div>
                  <p>
                    We're not the cheapest, and we're fine with that. A ₹15K agency costs ₹15K a month plus
                    the sales it loses you. Websites from Pages That Sell come in under ₹1 lakh, depending on
                    scope. Performance and content are quoted on the call, once we've seen your numbers.
                  </p>
                </div>
              </div>
            </div>
            <div className="qa">
              <button className="q" type="button" aria-expanded="false">
                "I've been burned by agencies before."<i>+</i>
              </button>
              <div className="a">
                <div>
                  <p>
                    So have most of our clients. That's usually how they found us. On the audit call we show
                    you exactly what we'd change, so you can judge the thinking before you pay for it.
                  </p>
                </div>
              </div>
            </div>
            <div className="qa">
              <button className="q" type="button" aria-expanded="false">
                "What are the contract terms?"<i>+</i>
              </button>
              <div className="a">
                <div>
                  <p>
                    For performance and content, 3-, 6- or 12-month contracts, or ongoing. Growth takes longer
                    than two months. Websites are priced per project, with an exact quote before anything
                    starts.
                  </p>
                </div>
              </div>
            </div>
            <div className="qa">
              <button className="q" type="button" aria-expanded="false">
                "What actually happens on the audit call?"<i>+</i>
              </button>
              <div className="a">
                <div>
                  <p>
                    30 minutes. We look at your ads, your content and your website together, and tell you the
                    top 3 things we'd fix first.{' '}
                    <span className="x">No pitch deck, and no "let me loop in my manager".</span>
                  </p>
                </div>
              </div>
            </div>
            <p id="none" className="hidden rounded-[18px] border border-dashed border-line p-[22px] text-slate">
              No match. Ask us on the call. That's what it's for.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
