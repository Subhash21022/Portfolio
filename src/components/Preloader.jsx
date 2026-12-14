import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { assetUrl } from '../utils/assetUrl';
import './Preloader.css';

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const bracketsRef = useRef(null);
  const arcRef = useRef(null);
  const glowRef = useRef(null);
  const scanRef = useRef(null);
  const logoImgRef = useRef(null);

  useEffect(() => {
    const arc = arcRef.current;
    const arcLen = arc ? arc.getTotalLength() : 280;

    if (arc) {
      gsap.set(arc, { strokeDasharray: arcLen, strokeDashoffset: arcLen });
    }

    gsap.set(bracketsRef.current, { scale: 1.08, opacity: 0 });
    gsap.set(glowRef.current, { scale: 0.85, opacity: 0 });
    gsap.set(logoImgRef.current, {
      scale: 0.94,
      opacity: 0,
      filter: 'blur(6px)',
    });
    gsap.set(scanRef.current, { yPercent: -120, opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete?.();
      },
    });

    tl.to(bracketsRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.5,
      ease: 'power3.out',
    })
      .to(
        arc,
        {
          strokeDashoffset: 0,
          duration: 0.8,
          ease: 'power2.inOut',
        },
        0.05
      )
      .to(
        logoImgRef.current,
        {
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.65,
          ease: 'power3.out',
        },
        0.12
      )
      .to(
        glowRef.current,
        {
          scale: 1,
          opacity: 0.55,
          duration: 0.55,
          ease: 'power2.out',
        },
        0.2
      )
      .fromTo(
        scanRef.current,
        { yPercent: -120, opacity: 0 },
        {
          yPercent: 220,
          opacity: 0.9,
          duration: 0.7,
          ease: 'power2.inOut',
        },
        0.35
      )
      .to(
        scanRef.current,
        {
          opacity: 0,
          duration: 0.2,
          ease: 'power1.out',
        },
        0.9
      )
      .to(
        stageRef.current,
        {
          scale: 1.03,
          opacity: 0,
          duration: 0.42,
          ease: 'power2.inOut',
        },
        1.15
      )
      .to(
        containerRef.current,
        {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.out',
        },
        1.24
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div ref={containerRef} className="preloader" aria-hidden="true">
      <div ref={stageRef} className="preloader__logo-wrap">
        <div ref={glowRef} className="preloader__aura" />

        <svg ref={bracketsRef} className="preloader__frame" viewBox="0 0 180 180" fill="none">
          {/* Minimal optical corner reticles */}
          <path d="M 14 34 L 14 14 L 34 14" stroke="rgba(210, 255, 0, 0.55)" strokeWidth="1.4" />
          <path d="M 146 14 L 166 14 L 166 34" stroke="rgba(210, 255, 0, 0.55)" strokeWidth="1.4" />
          <path d="M 14 146 L 14 166 L 34 166" stroke="rgba(210, 255, 0, 0.55)" strokeWidth="1.4" />
          <path d="M 146 166 L 166 166 L 166 146" stroke="rgba(210, 255, 0, 0.55)" strokeWidth="1.4" />

          {/* Thin orbital lock arc */}
          <circle
            ref={arcRef}
            cx="90"
            cy="90"
            r="74"
            stroke="rgba(244, 244, 237, 0.14)"
            strokeWidth="1"
          />
        </svg>

        <div className="preloader__scan-box">
          <img
            ref={logoImgRef}
            src={assetUrl('/logo-s.png')}
            alt="S logo"
            className="preloader__s-img"
            decoding="sync"
          />
          <div ref={scanRef} className="preloader__scanline" />
        </div>
      </div>
    </div>
  );
}
