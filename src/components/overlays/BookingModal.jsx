// Booking pop-up. Every .book button opens it (logic: lib/effects/modal.js adds .on).
// The Calendly calendar is embedded inline and pre-loaded before the pop-up opens (lib/calendarEmbed.js).
export default function BookingModal() {
  return (
    <div id="modal" role="dialog" aria-modal="true" aria-labelledby="mt"
      className="modal inset-0 z-[100] hidden items-center justify-center bg-[rgba(5,7,12,.7)] p-2 backdrop-blur-[8px] [position:fixed] sm:p-[18px] [&.on]:flex [&.on]:animate-[fade_.3s_ease]">
      <div className="relative flex h-[calc(100dvh-16px)] w-full max-w-[720px] flex-col overflow-y-auto rounded-3xl bg-white p-5 text-ink sm:h-auto sm:max-h-[calc(100dvh-36px)] sm:p-8">
        <button type="button" id="mclose" aria-label="Close"
          className="absolute right-3.5 top-3.5 z-[1] h-11 w-11 cursor-pointer rounded-full border-0 bg-mist text-[22px]">×</button>
        <svg className="mb-3.5 h-10 w-24 shrink-0" viewBox="0 0 168 70" style={{ '--ape': '#1C5DC9', '--xm': '#000' }} aria-label="Apex">
          <use href="#apex" />
        </svg>
        <h3 id="mt" className="!text-[26px]">Book your free growth audit</h3>
        <p className="mt-2.5 text-slate">30 minutes with the Apex team. Your ads, content and website, and the 3 things we'd fix first.</p>
        <p id="mctx" className="mt-3.5 hidden rounded-xl bg-[#F3F7FF] px-3.5 py-2.5 text-[14px] text-ink [&.on]:block"></p>
        <div className="relative mt-4 min-h-[420px] flex-1 overflow-hidden rounded-2xl bg-mist sm:h-[680px] sm:flex-none">
          <p id="calLoading" className="absolute inset-0 flex items-center justify-center text-[15px] text-slate">Loading calendar…</p>
          <iframe id="calFrame" title="Book your free growth audit"
            className="relative block h-full w-full border-0 opacity-0 transition-opacity duration-300" />
        </div>
        <p className="mt-3 shrink-0 text-center text-[13px] text-slate">
          <a id="calLink" href="#" className="underline">Trouble loading? Open in a new tab</a>
        </p>
      </div>
    </div>
  );
}
