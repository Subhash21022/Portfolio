import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { PORTFOLIO_DATA } from './data/portfolioData';
import Preloader from './components/Preloader';
import SignatureTransition from './components/SignatureTransition';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import CodingStreaksSection from './components/CodingStreaksSection';
import ProjectsSection from './components/ProjectsSection';
import CertificationsSection from './components/CertificationsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactFooter from './components/ContactFooter';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'hero',
  'about',
  'streaks',
  'projects',
  'certifications',
  'experience',
  'contact',
];

function toTitleSignature(first, last) {
  const fmt = (word) =>
    word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : '';
  return `${fmt(first)} ${last.length === 1 ? last.toUpperCase() : fmt(last)}`.trim();
}

export default function App() {
  const lenisRef = useRef(null);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [transitionReq, setTransitionReq] = useState(null);

  const detectActiveSection = useCallback(() => {
    const viewBottom = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    if (window.scrollY <= 40) {
      setActiveSection('hero');
      return;
    }

    if (window.scrollY + viewBottom >= docHeight - 8) {
      setActiveSection('contact');
      return;
    }

    const navBottom = 64;
    const focalY = navBottom + Math.min(200, Math.round((viewBottom - navBottom) * 0.28));

    let currentId = 'hero';
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= focalY) {
        currentId = id;
      }
    }

    setActiveSection(currentId);
  }, []);

  // Initialize Lenis inertial smooth scrolling and sync with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    const onLenisScroll = ({ progress }) => {
      ScrollTrigger.update();
      setScrollProgress(progress || 0);
      detectActiveSection();
    };

    lenis.on('scroll', onLenisScroll);

    const tickerFn = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    window.addEventListener('scroll', detectActiveSection, { passive: true });
    window.addEventListener('resize', detectActiveSection);
    const rafId = requestAnimationFrame(detectActiveSection);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
        detectActiveSection();
      });
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', detectActiveSection);
      window.removeEventListener('resize', detectActiveSection);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [detectActiveSection]);

  const scrollToSection = useCallback((sectionId, immediate = false) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: sectionId === 'hero' ? 0 : -64,
        immediate,
        duration: immediate ? 0 : 1.1,
      });
    } else {
      target.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
    }
    setActiveSection(sectionId);
  }, []);

  const handleNavbarNavigate = useCallback((sectionId, label) => {
    setTransitionReq({
      targetId: sectionId,
      label: label || sectionId.toUpperCase(),
      nonce: Date.now(),
    });
  }, []);

  const handleTransitionMidpoint = useCallback(
    (sectionId) => {
      scrollToSection(sectionId, true);
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        detectActiveSection();
      });
    },
    [scrollToSection, detectActiveSection]
  );

  const handleTransitionComplete = useCallback(() => {
    setTransitionReq(null);
  }, []);

  const signatureName = toTitleSignature(
    PORTFOLIO_DATA.profile.firstName,
    PORTFOLIO_DATA.profile.lastName
  );

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />

      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <SignatureTransition
        request={transitionReq}
        signatureName={signatureName}
        onMidpoint={handleTransitionMidpoint}
        onComplete={handleTransitionComplete}
      />

      <Navbar
        monogram={PORTFOLIO_DATA.profile.monogram}
        availability={PORTFOLIO_DATA.profile.availability}
        activeSection={activeSection}
        isReady={preloaderDone}
        onNavigate={handleNavbarNavigate}
        progress={scrollProgress}
      />

      <main>
        <Hero
          profile={PORTFOLIO_DATA.profile}
          isReady={preloaderDone}
          onNavigate={scrollToSection}
        />
        <AboutSection
          about={PORTFOLIO_DATA.about}
          socials={PORTFOLIO_DATA.socials}
          onNavigate={scrollToSection}
        />
        <CodingStreaksSection streaks={PORTFOLIO_DATA.codingStreaks} />
        <ProjectsSection projects={PORTFOLIO_DATA.projects} />
        <CertificationsSection certifications={PORTFOLIO_DATA.certifications} />
        <ExperienceSection data={PORTFOLIO_DATA.experienceAndAchievements} />
      </main>

      <ContactFooter
        profile={PORTFOLIO_DATA.profile}
        onNavigate={scrollToSection}
      />
    </>
  );
}
