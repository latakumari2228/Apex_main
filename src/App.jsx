// Apex Consulting: The house that builds brands.
// One component per section, in page order. Section text lives in the components;
// animated/interactive content lives in src/data/; behaviour lives in src/lib/effects/.
import { useOnce } from './hooks/useOnce.js';
import initReveal from './lib/effects/reveal.js';
import initModal from './lib/effects/modal.js';
import initSticky from './lib/effects/sticky.js';
import initToast from './lib/effects/toast.js';
import initTitle from './lib/effects/title.js';

import SvgSprites from './components/ui/SvgSprites.jsx';
import TopBar from './components/layout/TopBar.jsx';
import Footer from './components/layout/Footer.jsx';

import Hero from './components/sections/Hero.jsx';
import ProofStrip from './components/sections/ProofStrip.jsx';
import Story from './components/sections/Story.jsx';
import Problem from './components/sections/Problem.jsx';
import Houses from './components/sections/Houses.jsx';
import Loop from './components/sections/Loop.jsx';
import Work from './components/sections/Work.jsx';
import Results from './components/sections/Results.jsx';
import Finder from './components/sections/Finder.jsx';
import LongGame from './components/sections/LongGame.jsx';
import Founder from './components/sections/Founder.jsx';
import Questions from './components/sections/Questions.jsx';
import FinalCta from './components/sections/FinalCta.jsx';

import StickyCta from './components/overlays/StickyCta.jsx';
import Toast from './components/overlays/Toast.jsx';
import BookingModal from './components/overlays/BookingModal.jsx';

// Page-wide behaviour. These run after every section's own script (React runs
// child effects first), the same order as the original page script.
function PageScripts() {
  useOnce(initReveal);
  useOnce(initModal);
  useOnce(initSticky);
  useOnce(initToast);
  useOnce(initTitle);
  return null;
}

export default function App() {
  return (
    <>
      <SvgSprites />
      <TopBar />
      <Hero />
      <ProofStrip />
      <Story />
      <Problem />
      <Houses />
      <Loop />
      <Work />
      <Results />
      <Finder />
      <LongGame />
      <Founder />
      <Questions />
      <FinalCta />
      <Footer />
      <StickyCta />
      <Toast />
      <BookingModal />
      <PageScripts />
    </>
  );
}
