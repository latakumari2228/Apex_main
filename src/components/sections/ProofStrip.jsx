// Proof strip: Apex in numbers. Phones: 2 columns (last one full width). 901px+: 5 in a row.
const STATS = [
  { to: 7, text: '7', label: 'years building brands' },
  { to: 46, text: '46', label: 'D2C brands worked with' },
  { to: 78, pre: '₹', suf: ' Cr+', text: '₹78 Cr+', label: 'in ad spend, managed' },
  { to: 35, suf: '+', text: '35+', label: 'people across three houses' },
  { to: 1, pre: '₹', suf: ' Cr+', text: '₹1 Cr+', label: 'a month, from a store we built ourselves' },
];
const R = ['', '2', '3', '4', '4'];

export default function ProofStrip() {
  return (
    <section className="band dark !py-16 md:!pb-[88px] md:!pt-3" aria-label="Apex in numbers">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line-dark bg-line-dark lg:grid-cols-5">
          {STATS.map((s, i) => (
            <div key={s.label} data-r={R[i]} className="flex flex-col gap-2 bg-ink px-6 py-7 last:col-span-full lg:last:col-auto">
              <span className="fig whitespace-nowrap font-sans text-[clamp(30px,3.2vw,46px)] font-semibold leading-none tracking-[-.04em] text-white"
                data-to={s.to} data-pre={s.pre} data-suf={s.suf}>
                {s.text}
              </span>
              <span className="text-[15px] leading-[1.35] text-slate-2">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
