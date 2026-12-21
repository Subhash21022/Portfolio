import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { assetUrl } from '../utils/assetUrl';
import './Preloader.css';

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const glowRef = useRef(null);
  const scanRef = useRef(null);
  const logoImgRef = useRef(null);

  useEffect(() => {
    gsap.set(glowRef.current, { scale: 0.75, opacity: 0 });
    gsap.set(logoImgRef.current, {
      scale: 0.72,
      opacity: 0,
      filter: 'blur(6px)',
    });
    gsap.set(scanRef.current, { yPercent: -120, opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete?.();
      },
    });

    tl.to(logoImgRef.current, {
      scale: 1,
      opacity: 1,
      filter: 'blur(0px)',
      duration: 0.55,
      ease: 'power3.out',
    })
      .to(
        glowRef.current,
        {
          scale: 1,
          opacity: 0.55,
          duration: 0.5,
          ease: 'power2.out',
        },
        0.08
      )
      .fromTo(
        scanRef.current,
        { yPercent: -120, opacity: 0 },
        {
          yPercent: 220,
          opacity: 0.85,
          duration: 0.6,
          ease: 'power2.inOut',
        },
        0.22
      )
      .to(
        scanRef.current,
        {
          opacity: 0,
          duration: 0.16,
          ease: 'power1.out',
        },
        0.72
      )
      .to(
        stageRef.current,
        {
          scale: 3.4,
          opacity: 0,
          duration: 0.62,
          ease: 'power3.in',
        },
        0.92
      )
      .to(
        containerRef.current,
        {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.out',
        },
        1.14
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div ref={containerRef} className="preloader" aria-hidden="true">
      <div ref={stageRef} className="preloader__logo-wrap">
        <div ref={glowRef} className="preloader__aura" />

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
