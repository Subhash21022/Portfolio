import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Flame } from 'lucide-react';
import HeroBackground from './HeroBackground';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ profile, isReady, onNavigate, theme = 'dark' }) {
  const heroRef = useRef(null);
  const gridRef = useRef(null);
  const glowRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999 });
  const quickMoversRef = useRef(null);

  useEffect(() => {
    if (!isReady) return;

    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      gsap.from('.hero__reveal-line', {
        yPercent: 112,
        duration: 0.9,
        stagger: 0.09,
        ease: 'expo.out',
        clearProps: 'transform',
      });

      gsap.from('.hero__fade', {
        opacity: 0,
        y: 20,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.16,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Keep hero parallax lightweight on fine pointers only
      if (!isCoarse && !reducedMotion) {
        gsap.to('.hero__name-wrap', {
          yPercent: 10,
          opacity: 0.85,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom 20%',
            scrub: true,
          },
        });
      }

      if (!isCoarse && gridRef.current && glowRef.current) {
        quickMoversRef.current = {
          gx: gsap.quickTo(gridRef.current, 'x', { duration: 0.65, ease: 'power2.out' }),
          gy: gsap.quickTo(gridRef.current, 'y', { duration: 0.65, ease: 'power2.out' }),
          lx: gsap.quickTo(glowRef.current, 'x', { duration: 0.8, ease: 'power2.out' }),
          ly: gsap.quickTo(glowRef.current, 'y', { duration: 0.8, ease: 'power2.out' }),
        };
      }

      // Reveal "ML / Student" when scrolling down in Hero
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top -20px',
        end: 'bottom top',
        toggleClass: { targets: '.hero__ml-slot', className: 'is-scrolled' },
      });
    }, heroRef);

    return () => {
      quickMoversRef.current = null;
      ctx.revert();
    };
  }, [isReady]);

  // Mouse-reactive grid, ambient spotlight, and neural canvas pointer tracking
  const handleMouseMove = (e) => {
    if (!quickMoversRef.current) return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (rect) {
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }

    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 16;
    const y = (e.clientY / innerHeight - 0.5) * 16;

    quickMoversRef.current.gx(x);
    quickMoversRef.current.gy(y);
    quickMoversRef.current.lx(x * 2);
    quickMoversRef.current.ly(y * 2);
  };

  const handleMouseLeave = () => {
    pointerRef.current = { x: -9999, y: -9999 };
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={gridRef} className="hero__grid" aria-hidden="true" />
      <div ref={glowRef} className="hero__glow" aria-hidden="true" />
      <HeroBackground pointerRef={pointerRef} theme={theme} />

      <div className="container hero__content">
        <div className="hero__meta hero__fade">
          <span className="section-label">{profile.tagline}</span>
          <span className="hero__location">{profile.location}</span>
        </div>

        {/* Typographic centerpiece (ready for future photo slot via profile.photoUrl) */}
        <div className="hero__name-wrap">
          {profile.photoUrl && (
            <div className="hero__photo-slot">
              <img src={profile.photoUrl} alt={`${profile.firstName} ${profile.lastName}`} />
            </div>
          )}

          <h1 className="display-heading hero__title">
            <span className="clip-reveal hero__line-box">
              <span className="hero__reveal-line">{profile.firstName}</span>
            </span>
            <span className="clip-reveal hero__line-box hero__line-box--accent">
              <span className="hero__reveal-line hero__last-name">{profile.lastName}</span>
            </span>
          </h1>
        </div>

        {/* Unified editorial composition: description + CTAs paired with identity telemetry */}
        <div className="hero__bottom hero__fade">
          <div className="hero__cta-cluster">
            <p className="hero__statement">{profile.heroStatement}</p>

            <div className="hero__actions">
              <button
                type="button"
                className="btn-kinetic"
                onClick={() => onNavigate('projects')}
                data-cursor="WORK"
              >
                EXPLORE PROJECTS <ArrowDownRight size={16} />
              </button>
              <button
                type="button"
                className="btn-kinetic btn-kinetic--ghost"
                onClick={() => onNavigate('streaks')}
                data-cursor="STATS"
              >
                <Flame size={15} /> CODING STREAKS
              </button>
            </div>
          </div>

          <div className="hero__ml-slot" aria-label="ML Student">
            <span className="hero__ml-text">
              <span className="hero__ml-line">ML</span>
              <span className="hero__ml-line">Student</span>
            </span>
          </div>
        </div>
      </div>

      {/* Seamless infinite achievement ticker */}
      <div className="hero__marquee" aria-label="Key achievements ticker">
        <div className="hero__marquee-track">
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              className="hero__marquee-group"
              aria-hidden={copyIdx === 1}
            >
              {profile.marqueeItems.map((item, idx) => (
                <span key={`${copyIdx}-${idx}`} className="hero__marquee-item">
                  <span className="hero__marquee-text">{item}</span>
                  <span className="hero__marquee-sep" aria-hidden="true">
                    //
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
