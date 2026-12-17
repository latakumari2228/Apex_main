// Apex Home page (Annual Report Vol. 07). One component per section, in page order.
import { useEffect } from 'react';
import SvgSprites from './components/SvgSprites.jsx';
import TopBar from './components/TopBar.jsx';
import Hero from './components/Hero.jsx';
import ProofStrip from './components/ProofStrip.jsx';
import Portfolio from './components/Portfolio.jsx';
import SharkTank from './components/SharkTank.jsx';
import CreativeArchive from './components/CreativeArchive.jsx';
import MarketOverview from './components/MarketOverview.jsx';
import WhyApex from './components/WhyApex.jsx';
import Results from './components/Results.jsx';
import Phases from './components/Phases.jsx';
import Process from './components/Process.jsx';
import Questions from './components/Questions.jsx';
import RiskFactors from './components/RiskFactors.jsx';
import FounderLetter from './components/FounderLetter.jsx';
import FinalCta from './components/FinalCta.jsx';
import Footer from './components/Footer.jsx';
import RevenueTracker from './components/RevenueTracker.jsx';
import StickyBar from './components/StickyBar.jsx';
import Toast from './components/Toast.jsx';
import BookingModal from './components/BookingModal.jsx';
import initHome from './lib/initHome.js';

export default function App() {
  // The page script (animations, story player, pop-ups) starts once everything is on screen.
  useEffect(() => { initHome(); }, []);
  return (
    <>
      <SvgSprites />
      <TopBar />
      <Hero />
      <ProofStrip />
      <Portfolio />
      <SharkTank />
      <CreativeArchive />
      <MarketOverview />
      <WhyApex />
      <Results />
      <Phases />
      <Process />
      <Questions />
      <RiskFactors />
      <FounderLetter />
      <FinalCta />
      <Footer />
      <RevenueTracker />
      <StickyBar />
      <Toast />
      <BookingModal />
    </>
  );
}
