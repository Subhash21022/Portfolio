import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './SectionBackdrop.css';

gsap.registerPlugin(ScrollTrigger);

export default function SectionBackdrop({ variant }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarseOrSmall =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 900;
    if (reducedMotion || isCoarseOrSmall) return;

    let spinTween = null;

    const ctx = gsap.context(() => {
      const driftTarget = el.querySelector('.sec-bg__drift');
      if (driftTarget) {
        gsap.fromTo(
          driftTarget,
          { y: -24 },
          {
            y: 28,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }

      const spinTarget = el.querySelector('.sec-bg__spin');
      if (spinTarget) {
        spinTween = gsap.to(spinTarget, {
          rotation: 360,
          duration: 64,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
          paused: true,
        });
      }
    }, wrapRef);

    let observer = null;
    if (spinTween && el.parentElement) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) spinTween.play();
          else spinTween.pause();
        },
        { threshold: 0.01 }
      );
      observer.observe(el.parentElement);
    }

    return () => {
      observer?.disconnect();
      ctx.revert();
    };
  }, [variant]);

  if (variant === 'about') {
    return (
      <div ref={wrapRef} className="sec-bg sec-bg--about" aria-hidden="true">
        <div className="sec-bg__dot-matrix" />
        <div className="sec-bg__watermark sec-bg__drift">AI // ML</div>
        <svg className="sec-bg__svg" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
          {/* Subtle technical grid lines */}
          <line x1="0" y1="160" x2="1440" y2="160" stroke="rgba(17, 17, 18, 0.035)" strokeWidth="1" strokeDasharray="6 10" />
          {/* Flowing contour ribbon */}
          <path
            d="M 940 -20 C 1020 140, 880 300, 1080 430 C 1250 540, 1340 460, 1490 600"
            stroke="rgba(17, 17, 18, 0.05)"
            strokeWidth="1"
          />
          <path
            d="M 1010 -20 C 1090 130, 960 280, 1140 395 C 1295 495, 1375 430, 1490 540"
            stroke="rgba(17, 17, 18, 0.035)"
            strokeWidth="1"
          />
          {/* Subtle orbital graphics */}
          <g className="sec-bg__spin" transform="translate(1240 230)">
            <circle r="190" stroke="rgba(17, 17, 18, 0.04)" strokeWidth="1" strokeDasharray="6 10" />
            <circle r="125" stroke="rgba(17, 17, 18, 0.05)" strokeWidth="1" />
            <circle cx="0" cy="-190" r="3" fill="rgba(17, 17, 18, 0.14)" />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'streaks') {
    return (
      <div ref={wrapRef} className="sec-bg sec-bg--streaks" aria-hidden="true">
        <div className="sec-bg__glow sec-bg__glow--lime-left" />
        <div className="sec-bg__glow sec-bg__glow--cyan-right" />
        <div className="sec-bg__tech-grid" />
        <svg className="sec-bg__svg sec-bg__drift" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
          {/* Telemetry race-lap waveforms */}
          <path
            d="M -40 240 C 180 120, 320 340, 560 220 C 780 110, 960 310, 1200 180 C 1320 115, 1410 170, 1490 140"
            stroke="rgba(210, 255, 0, 0.11)"
            strokeWidth="1.3"
          />
          <path
            d="M -40 280 C 200 180, 340 380, 590 260 C 810 155, 980 340, 1230 220 C 1340 165, 1420 210, 1490 185"
            stroke="rgba(56, 189, 248, 0.09)"
            strokeWidth="1.1"
            strokeDasharray="6 6"
          />
          <path
            d="M -40 690 C 220 760, 440 610, 720 680 C 980 745, 1210 600, 1490 675"
            stroke="rgba(74, 222, 128, 0.08)"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'projects') {
    return (
      <div ref={wrapRef} className="sec-bg sec-bg--projects" aria-hidden="true">
        <div className="sec-bg__diag-hatch" />
        <svg className="sec-bg__svg" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
          {/* Orbital 3D wireframe & lunar radar geometry */}
          <g className="sec-bg__spin" transform="translate(1220 190)">
            <ellipse rx="230" ry="90" transform="rotate(-24)" stroke="rgba(210, 255, 0, 0.12)" strokeWidth="1.1" />
            <ellipse rx="230" ry="90" transform="rotate(38)" stroke="rgba(244, 244, 237, 0.065)" strokeWidth="1" strokeDasharray="6 8" />
            <circle r="54" stroke="rgba(210, 255, 0, 0.14)" strokeWidth="1" />
            <circle cx="212" cy="-86" r="4" fill="#d2ff00" opacity="0.55" />
          </g>

          {/* Isometric architectural wireframe polygon on lower left */}
          <g className="sec-bg__drift">
            <polygon
              points="120,640 240,570 360,640 360,780 240,850 120,780"
              stroke="rgba(244, 244, 237, 0.065)"
              strokeWidth="1.2"
              fill="none"
            />
            <polyline points="120,640 240,710 360,640" stroke="rgba(210, 255, 0, 0.11)" strokeWidth="1.1" fill="none" />
            <line x1="240" y1="710" x2="240" y2="850" stroke="rgba(210, 255, 0, 0.11)" strokeWidth="1.1" />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'datasets') {
    return (
      <div ref={wrapRef} className="sec-bg sec-bg--datasets" aria-hidden="true">
        <div className="sec-bg__tech-grid" />
        <div className="sec-bg__glow sec-bg__glow--lime-left" />
        <svg className="sec-bg__svg sec-bg__drift" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
          <g className="sec-bg__spin" transform="translate(1250 180)">
            <rect x="-110" y="-110" width="220" height="220" stroke="rgba(210, 255, 0, 0.08)" strokeWidth="1" strokeDasharray="6 8" />
            <rect x="-72" y="-72" width="144" height="144" transform="rotate(45)" stroke="rgba(244, 244, 237, 0.055)" strokeWidth="1" />
          </g>
          <line x1="0" y1="740" x2="1440" y2="740" stroke="rgba(210, 255, 0, 0.07)" strokeWidth="1" strokeDasharray="6 10" />
        </svg>
      </div>
    );
  }

  if (variant === 'certs') {
    return (
      <div ref={wrapRef} className="sec-bg sec-bg--certs" aria-hidden="true">
        <div className="sec-bg__watermark sec-bg__watermark--certs sec-bg__drift">VERIFIED</div>
        <svg className="sec-bg__svg" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
          {/* Guilloche credential seal concentric rings */}
          <g className="sec-bg__spin" transform="translate(1260 200)">
            <circle r="210" stroke="rgba(17, 17, 18, 0.065)" strokeWidth="1" strokeDasharray="10 8" />
            <circle r="165" stroke="rgba(17, 17, 18, 0.05)" strokeWidth="1" />
            <circle r="120" stroke="rgba(17, 17, 18, 0.075)" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="0" cy="-210" r="4" fill="rgba(17, 17, 18, 0.2)" />
          </g>
          {/* Technical index verticals */}
          <line x1="120" y1="0" x2="120" y2="900" stroke="rgba(17, 17, 18, 0.045)" strokeWidth="1" />
          <line x1="1320" y1="0" x2="1320" y2="900" stroke="rgba(17, 17, 18, 0.045)" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (variant === 'experience') {
    return (
      <div ref={wrapRef} className="sec-bg sec-bg--experience" aria-hidden="true">
        <div className="sec-bg__diag-hatch" />
        <svg className="sec-bg__svg sec-bg__drift" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
          <line x1="0" y1="220" x2="1440" y2="220" stroke="rgba(244, 244, 237, 0.04)" strokeWidth="1" strokeDasharray="8 12" />
          <line x1="0" y1="680" x2="1440" y2="680" stroke="rgba(210, 255, 0, 0.06)" strokeWidth="1" />
          <path
            d="M 1020 40 L 1460 40 L 1360 320 L 920 320 Z"
            stroke="rgba(210, 255, 0, 0.09)"
            strokeWidth="1.1"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div ref={wrapRef} className="sec-bg sec-bg--contact" aria-hidden="true">
        <div className="sec-bg__glow sec-bg__glow--contact" />
        <svg className="sec-bg__svg" viewBox="0 0 1440 620" fill="none" preserveAspectRatio="xMidYMid slice">
          {/* Converging high-speed perspective grid */}
          <line x1="720" y1="40" x2="-120" y2="620" stroke="rgba(244, 244, 237, 0.045)" strokeWidth="1" />
          <line x1="720" y1="40" x2="220" y2="620" stroke="rgba(244, 244, 237, 0.045)" strokeWidth="1" />
          <line x1="720" y1="40" x2="540" y2="620" stroke="rgba(244, 244, 237, 0.045)" strokeWidth="1" />
          <line x1="720" y1="40" x2="900" y2="620" stroke="rgba(244, 244, 237, 0.045)" strokeWidth="1" />
          <line x1="720" y1="40" x2="1220" y2="620" stroke="rgba(244, 244, 237, 0.045)" strokeWidth="1" />
          <line x1="720" y1="40" x2="1560" y2="620" stroke="rgba(244, 244, 237, 0.045)" strokeWidth="1" />

          {/* Broadcast signal arcs on bottom right */}
          <g className="sec-bg__drift">
            <circle cx="1290" cy="490" r="110" stroke="rgba(210, 255, 0, 0.14)" strokeWidth="1" />
            <circle cx="1290" cy="490" r="190" stroke="rgba(210, 255, 0, 0.08)" strokeWidth="1" strokeDasharray="8 10" />
            <circle cx="1290" cy="490" r="275" stroke="rgba(244, 244, 237, 0.05)" strokeWidth="1" />
          </g>
        </svg>
      </div>
    );
  }

  return null;
}
