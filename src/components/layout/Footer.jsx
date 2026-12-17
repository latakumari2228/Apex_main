// Footer. Tailwind, mobile-first: one column on phones, three from 801px.
import { LINKS } from '../../config/site.js';

const link = 'text-[#DDE3F0] no-underline hover:text-white';
const h4 = 'm-0 mb-2.5 text-[14px] text-white';

export default function Footer() {
  return (
    <footer className="bg-[#07080C] px-[max(5vw,18px)] pb-[110px] pt-14 text-[15px] text-haze">
      <div className="wrap grid grid-cols-1 gap-x-10 gap-y-7 md2:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))]">
        <div>
          <a href="#top" aria-label="Apex Consulting" className={link}>
            <svg className="h-9 w-[86px] text-white" viewBox="0 0 168 70" aria-hidden="true">
              <use href="#apex" />
            </svg>
          </a>
          <p className="mt-3">
            A growth ecosystem for D2C brands. Performance marketing, UGC and influencers, and websites, under
            one roof. Ahmedabad, India, since 2019.
          </p>
          <span className="c !text-lime">Still scrolling? That's the kind of attention we get for our clients' ads.</span>
        </div>
        <div>
          <h4 className={h4}>The houses</h4>
          <nav aria-label="Houses" className="grid gap-2">
            <a className={link} href={LINKS.apex} target="_blank" rel="noopener">Apex Performance</a>
            <a className={link} href={LINKS.hook} target="_blank" rel="noopener">Hook House</a>
            <a className={link} href={LINKS.hookOnboarding} target="_blank" rel="noopener">Hook House onboarding</a>
            <a className={link} href={LINKS.pts} target="_blank" rel="noopener">Pages That Sell</a>
          </nav>
        </div>
        <div>
          <h4 className={h4}>Apex</h4>
          <nav aria-label="Company" className="grid gap-2">
            <a className={link} href="#story">Our story</a>
            <a className={link} href="#founder">Founder</a>
            <a className={link} href="https://www.instagram.com/apexconsulting.co/" target="_blank" rel="noopener">Instagram</a>
            <a className={link} href="https://www.linkedin.com/company/apex-consulting-com/" target="_blank" rel="noopener">LinkedIn</a>
            <a className={link} href="https://www.youtube.com/@ecomaditya/featured" target="_blank" rel="noopener">YouTube</a>
            <a className={link} href="/privacy-policy/">Privacy</a>
            <a className={link} href="/terms-of-service/">Terms</a>
            <a className={link} href="/refund-policy/">Refunds</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
