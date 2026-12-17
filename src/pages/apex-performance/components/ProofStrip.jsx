// Proof Strip
// Same markup as your Annual Report design. Text, links and images can be edited here.
import './ProofStrip.css';

// Shark Tank photos under "We don't bring it up much". Files are in public/images/shark-tank/.
const SHARK_TANK_PHOTOS = [
  { src: '/images/shark-tank/market-img1.webp', alt: 'Burger Bay founders with the sharks on Shark Tank India', brand: 'Burger Bay' },
  { src: '/images/shark-tank/sneakare-pitch.webp', alt: 'Sneakare founder pitching on Shark Tank India', brand: 'Sneakare' },
];

export default function ProofStrip() {
  return (
    <section className="band dark proofb" id="behind">
      <div className="wrap">
        <p className="pb-l" data-r="">Apex is the performance marketing team behind…</p>
        <div className="pbs">
          <div className="pb" data-r="">
            <span className="fig num" data-to="46">46</span>
            <span className="l">D2C brands worked with</span>
          </div>
          <div className="pb" data-r="2">
            <span className="fig num" data-to="78" data-pre="₹" data-suf=" Cr+">₹78 Cr+</span>
            <span className="l">in ad spend, managed</span>
          </div>
          <div className="pb" data-r="3">
            <span className="fig num" data-to="35" data-suf="+">35+</span>
            <span className="l">people on the team</span>
          </div>
          <div className="pb" data-r="4">
            <span className="fig num" data-to="1" data-pre="₹" data-suf=" Cr+">₹1 Cr+</span>
            <span className="l">a month, from our own store</span>
          </div>
        </div>
        <p className="pb-n" data-r="">…and a few Shark Tank India deals.<span className="c">We don't bring it up much. (We just did.)</span></p>
        <div className="pb-photos">
          {SHARK_TANK_PHOTOS.map((p, i) => (
            <figure className="pb-photo" data-r={i ? '2' : ''} key={p.src}>
              <img src={p.src} alt={p.alt} loading="lazy" />
              <figcaption>{p.brand} · Shark Tank India</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
