import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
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
import DatasetsSection from './components/DatasetsSection';
import CertificationsSection from './components/CertificationsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactFooter from './components/ContactFooter';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'hero',
  'about',
  'streaks',
  'projects',
  'datasets',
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
  const activeSectionRef = useRef('hero');
  const scrollRafRef = useRef(0);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [transitionReq, setTransitionReq] = useState(null);
  const [theme, setTheme] = useState(() => {
    try {
      return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [theme]);

  const handleToggleTheme = useCallback((e) => {
    const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let x = window.innerWidth - 48;
    let y = 28;
    const targetEl = e?.currentTarget;
    if (targetEl?.getBoundingClientRect) {
      const rect = targetEl.getBoundingClientRect();
      x = Math.round(rect.left + rect.width / 2);
      y = Math.round(rect.top + rect.height / 2);
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    root.style.setProperty('--theme-x', `${x}px`);
    root.style.setProperty('--theme-y', `${y}px`);
    root.style.setProperty('--theme-r', `${Math.ceil(endRadius)}px`);

    if (!reducedMotion && typeof document.startViewTransition === 'function') {
      document.startViewTransition(() => {
        flushSync(() => {
          root.dataset.theme = nextTheme;
          setTheme(nextTheme);
        });
      });
      return;
    }

    if (!reducedMotion) {
      root.classList.add('theme-transitioning');
      window.setTimeout(() => {
        root.classList.remove('theme-transitioning');
      }, 480);
    }

    root.dataset.theme = nextTheme;
    setTheme(nextTheme);
  }, []);

  const commitActiveSection = useCallback((nextId) => {
    if (nextId !== activeSectionRef.current) {
      activeSectionRef.current = nextId;
      setActiveSection(nextId);
    }
  }, []);

  const syncScrollMetrics = useCallback(
    (explicitProgress) => {
      const viewBottom = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(1, docHeight - viewBottom);
      const progress =
        typeof explicitProgress === 'number'
          ? explicitProgress
          : Math.min(1, Math.max(0, window.scrollY / maxScroll));

      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));

      if (window.scrollY <= 40) {
        commitActiveSection('hero');
        return;
      }

      if (window.scrollY + viewBottom >= docHeight - 8) {
        commitActiveSection('contact');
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

      commitActiveSection(currentId);
    },
    [commitActiveSection]
  );

  // Initialize Lenis inertial scrolling on fine-pointer desktop/laptops, native scroll on touch devices
  useEffect(() => {
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis = null;
    let tickerFn = null;

    if (!isCoarsePointer && !reducedMotion) {
      lenis = new Lenis({
        duration: 0.95,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
      });

      lenisRef.current = lenis;

      lenis.on('scroll', ({ progress }) => {
        ScrollTrigger.update();
        syncScrollMetrics(progress || 0);
      });

      tickerFn = (time) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const onNativeScroll = () => {
      if (lenisRef.current) return;
      if (scrollRafRef.current) return;
      scrollRafRef.current = requestAnimationFrame(() => {
        scrollRafRef.current = 0;
        syncScrollMetrics();
      });
    };

    const onResize = () => {
      syncScrollMetrics();
    };

    window.addEventListener('scroll', onNativeScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    const rafId = requestAnimationFrame(() => syncScrollMetrics());

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
        syncScrollMetrics();
      });
    }

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(scrollRafRef.current);
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('resize', onResize);
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) lenis.destroy();
      lenisRef.current = null;
    };
  }, [syncScrollMetrics]);

  const scrollToSection = useCallback(
    (sectionId, immediate = false) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: sectionId === 'hero' ? 0 : -64,
          immediate,
          duration: immediate ? 0 : 0.95,
        });
      } else {
        const y =
          sectionId === 'hero'
            ? 0
            : Math.max(0, target.getBoundingClientRect().top + window.scrollY - 64);
        window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
      }
      commitActiveSection(sectionId);
    },
    [commitActiveSection]
  );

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
        syncScrollMetrics();
      });
    },
    [scrollToSection, syncScrollMetrics]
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
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        <Hero
          profile={PORTFOLIO_DATA.profile}
          isReady={preloaderDone}
          onNavigate={scrollToSection}
          theme={theme}
        />
        <AboutSection
          about={PORTFOLIO_DATA.about}
          socials={PORTFOLIO_DATA.socials}
          onNavigate={scrollToSection}
        />
        <CodingStreaksSection streaks={PORTFOLIO_DATA.codingStreaks} theme={theme} />
        <ProjectsSection projects={PORTFOLIO_DATA.projects} />
        <DatasetsSection data={PORTFOLIO_DATA.kaggleDatasets} />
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
