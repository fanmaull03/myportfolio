import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LangProvider, useLang } from './context/LangContext';
import { ThemeProvider } from './context/ThemeContext';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import WorksPage from './pages/WorksPage';
import CertificationsPage from './pages/CertificationsPage';

gsap.registerPlugin(ScrollTrigger);

function PaperGrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{
        mixBlendMode: 'multiply',
        opacity: 0.04,
      }}
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <filter id="paperGrainNoise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#paperGrainNoise)" />
      </svg>
    </div>
  );
}

function ScrollAndLenisManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return null;
}

function AppShell() {
  const location = useLocation();
  const { isSwitching } = useLang();
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    return location.pathname === '/' && !sessionStorage.getItem('mism_editorial_intro_seen');
  });

  const handleIntroComplete = () => {
    try {
      sessionStorage.setItem('mism_editorial_intro_seen', '1');
    } catch {
      // ignore storage errors
    }
    setShowIntro(false);
    setTimeout(() => ScrollTrigger.refresh(), 100);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  };

  return (
    <div
      className="relative min-h-screen"
      style={{ backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
    >
      <PaperGrainOverlay />
      <ScrollAndLenisManager />
      <LoadingScreen visible={showIntro} onComplete={handleIntroComplete} />
      {/* Subtle vermilion sweep bar while language transitions */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[250] h-[2px] w-full origin-left transition-transform duration-300 ease-out"
        style={{
          backgroundColor: 'var(--accent)',
          transform: isSwitching ? 'scaleX(1)' : 'scaleX(0)',
        }}
      />
      <Navbar />
      <div
        className="lang-stage"
        data-switching={isSwitching ? 'true' : 'false'}
      >
        <main>
          <Routes>
            <Route path="/" element={<HomePage onReplayIntro={handleReplayIntro} />} />
            <Route path="/works" element={<WorksPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LangProvider>
          <AppShell />
        </LangProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
