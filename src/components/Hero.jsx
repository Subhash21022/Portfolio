import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Flame } from 'lucide-react';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ profile, isReady, onNavigate }) {
  const heroRef = useRef(null);
  const gridRef = useRef(null);
  const marqueeTrackRef = useRef(null);

  useEffect(() => {
    if (!isReady) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero__reveal-line', {
        yPercent: 115,
        duration: 0.95,
        stagger: 0.1,
        ease: 'expo.out',
        clearProps: 'transform',
      });

      gsap.from('.hero__fade', {
        opacity: 0,
        y: 22,
        duration: 0.8,
        stagger: 0.08,
        delay: 0.2,
        ease: 'power3.out',
      });

      // Subtle scroll parallax on the hero typography & racing grid
      gsap.to('.hero__name-wrap', {
        yPercent: 18,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Continuous kinetic marquee accelerated slightly by scroll velocity
      const marqueeAnim = gsap.to(marqueeTrackRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 24,
        ease: 'none',
      });

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocityBoost = Math.min(Math.abs(self.getVelocity()) / 400, 3);
          gsap.to(marqueeAnim, {
            timeScale: 1 + velocityBoost,
            duration: 0.3,
            overwrite: true,
          });
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [isReady]);

  // Mouse-reactive subtle grid drift
  const handleMouseMove = (e) => {
    if (!gridRef.current) return;
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 18;
    const y = (e.clientY / innerHeight - 0.5) * 18;
    gsap.to(gridRef.current, {
      x,
      y,
      duration: 0.8,
      ease: 'power2.out',
    });
  };

  const marqueeDoubled = [...profile.marqueeItems, ...profile.marqueeItems];

  return (
    <section id="hero" ref={heroRef} className="hero" onMouseMove={handleMouseMove}>
      <div ref={gridRef} className="hero__grid" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__content">
        <div className="hero__meta hero__fade">
          <span className="section-label">{profile.tagline}</span>
          <span className="hero__location">{profile.location}</span>
        </div>

        {/* Pure typographic centerpiece (ready for future photo slot via profile.photoUrl) */}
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

        <div className="hero__bottom hero__fade">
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
      </div>

      {/* Racing-inspired kinetic marquee strip */}
      <div className="hero__marquee" aria-hidden="true">
        <div ref={marqueeTrackRef} className="hero__marquee-track">
          {marqueeDoubled.map((item, idx) => (
            <span key={`${item}-${idx}`} className="hero__marquee-item">
              {item} <span className="hero__marquee-sep">//</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
