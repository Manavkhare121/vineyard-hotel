import RollLabel from './components/RollLabel';
import { App as copy } from "./data/interfaceData";
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';

import './styles/globals.css';

const Stay = React.lazy(() => import('./pages/Stay'));
const EatAndDrink = React.lazy(() => import('./pages/EatAndDrink'));
const RelaxAndPlay = React.lazy(() => import('./pages/RelaxAndPlay'));
const MeetingsAndEvents = React.lazy(() => import('./pages/MeetingsAndEvents'));
const GardensAndArt = React.lazy(() => import('./pages/GardensAndArt'));
const About = React.lazy(() => import('./pages/About'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Book = React.lazy(() => import('./pages/Book'));
const LegalPage = React.lazy(() => import('./pages/LegalPage'));

gsap.registerPlugin(ScrollTrigger);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    ScrollTrigger.refresh();
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <main className="missing-page-part">
      <span className="missing-page-part">{copy.value404}</span>
      <h1 className="missing-page-part">{copy.pageNotFound}</h1>
      <p className="missing-page-part">{copy.thePageYouReLookingFor}</p>
      <a href="/" className="btn btn-primary"><span><RollLabel>{copy.returnHome}</RollLabel></span></a>
    </main>
  );
}

function AppRoutes() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const rafTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <PageTransition>
        <React.Suspense fallback={<div className="route-loading" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/stay" element={<Stay />} />
          <Route path="/stay/rooms" element={<Stay />} />
          <Route path="/stay/garden-rooms" element={<Stay />} />
          <Route path="/stay/apartments" element={<Stay />} />
          <Route path="/stay/special-offers" element={<Stay />} />

          <Route path="/eat-and-drink" element={<EatAndDrink />} />
          <Route path="/eat-and-drink/the-square" element={<EatAndDrink />} />
          <Route path="/eat-and-drink/morii" element={<EatAndDrink />} />
          <Route path="/eat-and-drink/garden-lounge" element={<EatAndDrink />} />
          <Route path="/eat-and-drink/long-cafe" element={<EatAndDrink />} />
          <Route path="/eat-and-drink/afternoon-tea" element={<EatAndDrink />} />

          <Route path="/relax-and-play" element={<RelaxAndPlay />} />
          <Route path="/relax-and-play/angsana-spa" element={<RelaxAndPlay />} />
          <Route path="/relax-and-play/pools-fitness" element={<RelaxAndPlay />} />

          <Route path="/meetings-and-events" element={<MeetingsAndEvents />} />
          <Route path="/meetings-and-events/conference" element={<MeetingsAndEvents />} />
          <Route path="/meetings-and-events/weddings" element={<MeetingsAndEvents />} />
          <Route path="/meetings-and-events/special-occasions" element={<MeetingsAndEvents />} />

          <Route path="/gardens-and-art" element={<GardensAndArt />} />
          <Route path="/gardens-and-art/gardens" element={<GardensAndArt />} />
          <Route path="/gardens-and-art/art" element={<GardensAndArt />} />

          <Route path="/about" element={<About />} />
          <Route path="/about/our-story" element={<About />} />
          <Route path="/about/sustainability" element={<About />} />
          <Route path="/about/awards" element={<About />} />

          <Route path="/contact" element={<Contact />} />
          <Route path="/book" element={<Book />} />

          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route path="/cookies" element={<LegalPage type="cookies" />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
        </React.Suspense>
      </PageTransition>
      <Footer />
    </>
  );
}

function OpeningIntro() {
  const [visible, setVisible] = React.useState(true);

  if (!visible) return null;
  return (
    <div
      className="opening-intro"
      aria-hidden="true"
      onAnimationEnd={event => {
        if (event.target === event.currentTarget) setVisible(false);
      }}
    >
      <span>The</span>
      <span>Vineyard</span>
    </div>
  );
}

function App() {
  return (
    <Router>
      <OpeningIntro />
      <AppRoutes />
    </Router>
  );
}

export default App;
