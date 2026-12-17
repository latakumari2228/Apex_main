// Idle toast, shown once (logic: lib/effects/toast.js adds .on).
export default function Toast() {
  return (
    <div id="toast" role="status"
      className="bottom-6 left-1/2 z-[60] max-w-[calc(100%-24px)] -translate-x-1/2 translate-y-[160%] rounded-[14px] border border-line-dark bg-ink px-[18px] py-3 font-hand text-[22px] font-semibold text-lime transition-transform duration-500 ease-reveal [position:fixed] [&.on]:translate-y-0">
      Psst. The notebook kid says hi.
    </div>
  );
}
