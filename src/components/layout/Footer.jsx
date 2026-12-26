// Footer. Tailwind, mobile-first: on phones the intro is full width and the two link lists sit side by side; three columns from 801px.
import { LINKS } from '../../config/site.js';

const link = 'text-[#DDE3F0] no-underline hover:text-white';
// Footer column labels are h3 so headings don't skip a level after the page's last h2; styled exactly like the h4 they replaced.
const h4 = 'm-0 mb-2.5 text-[14px] text-white [font-weight:inherit] [letter-spacing:inherit] [line-height:inherit] [text-wrap:inherit]';

export default function Footer() {
  return (
    <footer className="bg-[#07080C] px-[max(5vw,18px)] pb-[110px] pt-12 text-[14px] md2:pt-14 md2:text-[15px] text-haze">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-8 md2:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))] md2:gap-x-10">
        <div className="col-span-2 md2:col-span-1">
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
          <h3 className={h4}>The houses</h3>
          <nav aria-label="Houses" className="grid gap-2">
            <a className={link} href={LINKS.apex} target="_blank" rel="noopener">Apex Performance</a>
            <a className={link} href={LINKS.hook} target="_blank" rel="noopener">Hook House</a>
            <a className={link} href={LINKS.hookOnboarding} target="_blank" rel="noopener">Hook House onboarding</a>
            <a className={link} href={LINKS.pts} target="_blank" rel="noopener">Pages That Sell</a>
          </nav>
        </div>
        <div>
          <h3 className={h4}>Apex</h3>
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
