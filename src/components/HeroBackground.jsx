import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './HeroBackground.css';

export default function HeroBackground({ pointerRef, theme = 'dark' }) {
  const canvasRef = useRef(null);
  const contoursRef = useRef(null);
  const radarRef = useRef(null);
  const themeRef = useRef(theme);
  const isLight = theme === 'light';

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let width = 0;
    let height = 0;
    let inView = true;
    let pageVisible = !document.hidden;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarseOrSmall =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768;
    const nodeCount = isCoarseOrSmall ? 20 : 34;
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: ((i * 97) % 100) / 100,
      y: ((i * 53 + 17) % 100) / 100,
      vx: (((i % 5) - 2) * 0.00018) || 0.00012,
      vy: ((((i * 3) % 5) - 2) * 0.00016) || -0.00011,
      r: i % 6 === 0 ? 2.1 : 1.4,
      px: 0,
      py: 0,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const pointerDistSq = 180 * 180;
    const nearCursorDistSq = 200 * 200;

    const draw = () => {
      rafId = 0;
      ctx.clearRect(0, 0, width, height);
      const mx = pointerRef?.current?.x ?? -9999;
      const my = pointerRef?.current?.y ?? -9999;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > 1) n.vx *= -1;
          if (n.y < 0 || n.y > 1) n.vy *= -1;
        }
        n.px = n.x * width;
        n.py = n.y * height;
      }

      const maxDist = Math.min(width * 0.16, 190);
      const maxDistSq = maxDist * maxDist;

      const lightMode = themeRef.current === 'light';
      const accentRgb = lightMode ? '79, 108, 0' : '210, 255, 0';
      const baseRgb = lightMode ? '17, 17, 18' : '244, 244, 237';
      const dotBaseAlpha = lightMode ? 0.2 : 0.22;

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        const dxM = a.px - mx;
        const dyM = a.py - my;
        const daMouseSq = dxM * dxM + dyM * dyM;

        if (daMouseSq < pointerDistSq) {
          const daMouse = Math.sqrt(daMouseSq);
          const alpha = (1 - daMouse / 180) * (lightMode ? 0.34 : 0.28);
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(mx, my);
          ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const dxBM = b.px - mx;
            const dyBM = b.py - my;
            const nearCursor =
              daMouseSq < nearCursorDistSq || dxBM * dxBM + dyBM * dyBM < nearCursorDistSq;
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxDist) * (nearCursor ? 0.26 : 0.085);
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.strokeStyle = nearCursor
              ? `rgba(${accentRgb}, ${alpha.toFixed(3)})`
              : `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        const highlight = daMouseSq < pointerDistSq;
        ctx.beginPath();
        ctx.arc(a.px, a.py, highlight ? a.r + 0.8 : a.r, 0, Math.PI * 2);
        ctx.fillStyle = highlight
          ? `rgba(${accentRgb}, 0.78)`
          : `rgba(${baseRgb}, ${dotBaseAlpha})`;
        ctx.fill();
      }

      if (!reducedMotion && inView && pageVisible) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const gsapCtx = gsap.context(() => {
      if (!reducedMotion && !isCoarseOrSmall && radarRef.current) {
        gsap.to(radarRef.current, {
          rotation: 360,
          duration: 58,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      }
      if (!reducedMotion && !isCoarseOrSmall && contoursRef.current) {
        gsap.to(contoursRef.current, {
          y: -14,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    });

    const syncPlayback = () => {
      const shouldRun = inView && pageVisible;
      if (shouldRun) {
        if (!rafId && !reducedMotion) rafId = requestAnimationFrame(draw);
        gsapCtx.data?.forEach?.((t) => t.play?.());
      } else {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        gsapCtx.data?.forEach?.((t) => t.pause?.());
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? true;
        syncPlayback();
      },
      { threshold: 0.01 }
    );
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    const onVisChange = () => {
      pageVisible = !document.hidden;
      syncPlayback();
    };
    document.addEventListener('visibilitychange', onVisChange);

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
      window.removeEventListener('resize', resize);
      gsapCtx.revert();
    };
  }, [pointerRef]);

  return (
    <div className="hero-bg" aria-hidden="true">
      {/* 1. Interactive AI/ML Neural Constellation Canvas */}
      <canvas ref={canvasRef} className="hero-bg__canvas" />

      {/* 2. Organic Topographic / Helmet-Livery Contour Waves */}
      <svg
        ref={contoursRef}
        className="hero-bg__contours"
        viewBox="0 0 1440 860"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 780 -40 C 890 120, 740 280, 910 380 C 1070 470, 1280 390, 1480 510"
          stroke={isLight ? 'rgba(17, 17, 18, 0.08)' : 'rgba(244, 244, 237, 0.06)'}
          strokeWidth="1.2"
        />
        <path
          d="M 850 -40 C 960 110, 820 265, 975 355 C 1125 440, 1310 365, 1480 465"
          stroke={isLight ? 'rgba(79, 108, 0, 0.24)' : 'rgba(210, 255, 0, 0.14)'}
          strokeWidth="1.3"
        />
        <path
          d="M 920 -40 C 1030 100, 900 245, 1040 325 C 1175 405, 1340 340, 1480 420"
          stroke={isLight ? 'rgba(17, 17, 18, 0.085)' : 'rgba(244, 244, 237, 0.065)'}
          strokeWidth="1.1"
        />
        <path
          d="M 1000 -30 C 1095 85, 985 215, 1110 285 C 1225 350, 1370 305, 1480 370"
          stroke={isLight ? 'rgba(17, 17, 18, 0.065)' : 'rgba(244, 244, 237, 0.05)'}
          strokeWidth="1"
        />
        {/* Lower left subtle counterbalance wave */}
        <path
          d="M -60 660 C 120 600, 220 710, 410 660 C 560 620, 640 730, 790 880"
          stroke={isLight ? 'rgba(79, 108, 0, 0.16)' : 'rgba(210, 255, 0, 0.09)'}
          strokeWidth="1.1"
          strokeDasharray="6 8"
        />
        <path
          d="M -60 720 C 140 660, 250 765, 430 720 C 560 690, 620 780, 730 890"
          stroke={isLight ? 'rgba(17, 17, 18, 0.06)' : 'rgba(244, 244, 237, 0.045)'}
          strokeWidth="1"
        />
      </svg>

      {/* 3. Concentric Telemetry Radar Ring (Right Flank) */}
      <svg className="hero-bg__radar-wrap" viewBox="0 0 440 440" fill="none">
        <g ref={radarRef}>
          <circle
            cx="220"
            cy="220"
            r="196"
            stroke={isLight ? 'rgba(17, 17, 18, 0.09)' : 'rgba(244, 244, 237, 0.07)'}
            strokeWidth="1"
            strokeDasharray="8 12"
          />
          <circle
            cx="220"
            cy="220"
            r="148"
            stroke={isLight ? 'rgba(79, 108, 0, 0.24)' : 'rgba(210, 255, 0, 0.14)'}
            strokeWidth="1"
            strokeDasharray="44 18 10 18"
          />
          <circle
            cx="220"
            cy="220"
            r="96"
            stroke={isLight ? 'rgba(17, 17, 18, 0.08)' : 'rgba(244, 244, 237, 0.06)'}
            strokeWidth="1"
          />
          <circle cx="220" cy="24" r="3" fill={isLight ? '#4f6c00' : '#d2ff00'} opacity="0.65" />
          <circle cx="220" cy="416" r="2.5" fill={isLight ? '#111112' : '#f4f4ed'} opacity="0.35" />
        </g>
        <line x1="220" y1="8" x2="220" y2="36" stroke={isLight ? 'rgba(79, 108, 0, 0.35)' : 'rgba(210, 255, 0, 0.25)'} strokeWidth="1" />
        <line x1="220" y1="404" x2="220" y2="432" stroke={isLight ? 'rgba(79, 108, 0, 0.35)' : 'rgba(210, 255, 0, 0.25)'} strokeWidth="1" />
        <line x1="8" y1="220" x2="36" y2="220" stroke={isLight ? 'rgba(17, 17, 18, 0.2)' : 'rgba(244, 244, 237, 0.15)'} strokeWidth="1" />
        <line x1="404" y1="220" x2="432" y2="220" stroke={isLight ? 'rgba(17, 17, 18, 0.2)' : 'rgba(244, 244, 237, 0.15)'} strokeWidth="1" />
      </svg>
    </div>
  );
}
