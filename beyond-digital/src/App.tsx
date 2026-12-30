import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_ITEMS } from './data/portfolio';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useIsTouchDevice } from './hooks/useIsTouchDevice';
import { useScrollChoreography } from './hooks/useScrollChoreography';
import { CinematicIntro } from './components/CinematicIntro';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { AmbientGrid } from './components/AmbientGrid';
import { BackToTop } from './components/BackToTop';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { TechStackSection } from './sections/TechStackSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { JourneySection } from './sections/JourneySection';
import { ContactSection } from './sections/ContactSection';
import { FinalSection } from './sections/FinalSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsTouchDevice();
  const [introDone, setIntroDone] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const lenisRef = useRef<Lenis | null>(null);

  useScrollChoreography(!reducedMotion);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  // Initialize smooth Lenis scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Global scroll progress & active chapter tracking
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      document.documentElement.style.setProperty('--page-progress', String(Math.min(1, scrollY / maxScroll)));
      setShowBackToTop(scrollY / maxScroll > 0.14);

      let current = 'hero';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const navigateTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#F5F5F7] overflow-x-hidden">
      {!introDone && (
        <CinematicIntro onComplete={handleIntroComplete} reducedMotion={reducedMotion} />
      )}

      <AmbientGrid />
      <CustomCursor />
      <ScrollProgress
        progress={0}
        activeSection={activeSection}
        onNavigate={navigateTo}
      />
      <Navbar activeSection={activeSection} onNavigate={navigateTo} />

      <main className="relative z-10">
        <HeroSection
          introDone={introDone}
          scrollProgress={0}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          onNavigate={navigateTo}
        />
        <AboutSection />
        <TechStackSection />
        <ProjectsSection />
        <JourneySection />
        <ContactSection />
      </main>

      <FinalSection reducedMotion={reducedMotion} onNavigate={navigateTo} />

      <BackToTop
        progress={0}
        visible={showBackToTop}
        onClick={() => navigateTo('hero')}
      />
    </div>
  );
}
