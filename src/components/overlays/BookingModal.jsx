// Booking pop-up. Every .book button opens it (logic: lib/effects/modal.js adds .on).
export default function BookingModal() {
  return (
    <div id="modal" role="dialog" aria-modal="true" aria-labelledby="mt"
      className="modal inset-0 z-[100] hidden items-center justify-center bg-[rgba(5,7,12,.7)] p-[18px] backdrop-blur-[8px] [position:fixed] [&.on]:flex [&.on]:animate-[fade_.3s_ease]">
      <div className="relative w-full max-w-[560px] rounded-3xl bg-white p-8 text-ink">
        <button type="button" id="mclose" aria-label="Close"
          className="absolute right-3.5 top-3.5 h-11 w-11 cursor-pointer rounded-full border-0 bg-mist text-[22px]">×</button>
        <svg className="mb-3.5 h-10 w-24" viewBox="0 0 168 70" style={{ '--ape': '#1C5DC9', '--xm': '#000' }} aria-label="Apex">
          <use href="#apex" />
        </svg>
        <h3 id="mt" className="!text-[26px]">Book your free growth audit</h3>
        <p className="mt-2.5 text-slate">30 minutes with the Apex team. Your ads, content and website, and the 3 things we'd fix first.</p>
        <p id="mctx" className="mt-3.5 hidden rounded-xl bg-[#F3F7FF] px-3.5 py-2.5 text-[14px] text-ink [&.on]:block"></p>
        <div className="mt-5 rounded-2xl border border-dashed border-[#C9CFDF] bg-mist p-[22px] text-[15px] text-slate">
          Pick a time in the calendar: it opens in a new tab, takes about a minute, and you'll get a calendar invite straight away.
        </div>
        <div className="cta !mt-5">
          <a className="btn" id="calLink" href="#">
            Open the calendar <span className="ar">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
