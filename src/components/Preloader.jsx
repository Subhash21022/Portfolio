import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Preloader.css';

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const logoWrapRef = useRef(null);
  const ringRef = useRef(null);
  const outerSRef = useRef(null);
  const innerSRef = useRef(null);

  useEffect(() => {
    const outer = outerSRef.current;
    const inner = innerSRef.current;
    const outerLen = outer ? outer.getTotalLength() : 280;
    const innerLen = inner ? inner.getTotalLength() : 260;

    if (outer) {
      gsap.set(outer, { strokeDasharray: outerLen, strokeDashoffset: outerLen });
    }
    if (inner) {
      gsap.set(inner, { strokeDasharray: innerLen, strokeDashoffset: innerLen });
    }

    gsap.set(logoWrapRef.current, { scale: 0.78, opacity: 0 });
    gsap.set(ringRef.current, { scale: 0.72, opacity: 0, rotation: -30 });

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete?.();
      },
    });

    tl.to(logoWrapRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.28,
      ease: 'expo.out',
    })
      .to(
        ringRef.current,
        {
          scale: 1,
          opacity: 1,
          rotation: 120,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        0
      )
      .to(
        outer,
        {
          strokeDashoffset: 0,
          duration: 0.65,
          ease: 'power2.inOut',
        },
        0.08
      )
      .to(
        inner,
        {
          strokeDashoffset: 0,
          duration: 0.55,
          ease: 'power2.out',
        },
        0.24
      )
      .to(logoWrapRef.current, {
        scale: 1.14,
        duration: 0.22,
        ease: 'power2.out',
      })
      .to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.58,
          ease: 'expo.inOut',
        },
        '-=0.04'
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div ref={containerRef} className="preloader" aria-hidden="true">
      <div ref={logoWrapRef} className="preloader__logo-wrap">
        <svg ref={ringRef} className="preloader__ring" viewBox="0 0 100 100" fill="none">
          <circle
            cx="50"
            cy="50"
            r="44"
            stroke="rgba(210, 255, 0, 0.24)"
            strokeWidth="1.25"
            strokeDasharray="6 6"
          />
          <circle cx="50" cy="6" r="2.5" fill="#d2ff00" />
        </svg>

        <svg className="preloader__s-logo" viewBox="0 0 100 120" fill="none">
          {/* Outer lime S ribbon */}
          <path
            ref={outerSRef}
            d="M 74 30 C 74 16, 61 12, 49 12 C 33 12, 24 21, 24 35 C 24 49, 38 54, 52 59 C 67 64, 77 70, 77 85 C 77 100, 64 108, 48 108 C 34 108, 23 100, 23 88"
            stroke="#d2ff00"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Inner off-white core stroke */}
          <path
            ref={innerSRef}
            d="M 74 30 C 74 16, 61 12, 49 12 C 33 12, 24 21, 24 35 C 24 49, 38 54, 52 59 C 67 64, 77 70, 77 85 C 77 100, 64 108, 48 108 C 34 108, 23 100, 23 88"
            stroke="#f4f4ed"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
