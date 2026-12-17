// Phone-only sticky booking button (logic: lib/effects/sticky.js adds .on). Hidden from 701px.
export default function StickyCta() {
  return (
    <div id="sticky" className="inset-x-2.5 bottom-2.5 z-40 block translate-y-[140%] transition-transform duration-[400ms] ease-reveal [position:fixed] [&.on]:translate-y-0 md:hidden">
      <a className="btn book w-full justify-center !min-h-[52px] !text-[16px]" href="#book">
        Book my free growth audit <span className="ar">→</span>
      </a>
    </div>
  );
}
