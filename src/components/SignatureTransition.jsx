import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './SignatureTransition.css';

export default function SignatureTransition({ request, signatureName, onMidpoint, onComplete }) {
  const overlayRef = useRef(null);
  const sigTextRef = useRef(null);
  const swashRef = useRef(null);
  const labelRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    if (!request) return;

    const overlay = overlayRef.current;
    const sigText = sigTextRef.current;
    const swash = swashRef.current;
    const label = labelRef.current;
    if (!overlay || !sigText || !swash || !label) return;

    if (tlRef.current) {
      tlRef.current.kill();
    }

    const swashLen = swash.getTotalLength();

    gsap.set(overlay, { yPercent: 100, autoAlpha: 1 });
    gsap.set(sigText, { clipPath: 'inset(0 100% 0 0)' });
    gsap.set(swash, { strokeDasharray: swashLen, strokeDashoffset: swashLen });
    gsap.set(label, { opacity: 0, y: 10 });

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(overlay, { autoAlpha: 0 });
        onComplete?.();
      },
    });

    tl.to(overlay, {
      yPercent: 0,
      duration: 0.34,
      ease: 'expo.inOut',
    })
      .add(() => {
        onMidpoint?.(request.targetId);
      })
      .to(
        label,
        {
          opacity: 1,
          y: 0,
          duration: 0.22,
          ease: 'power2.out',
        },
        '-=0.05'
      )
      .to(
        sigText,
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.56,
          ease: 'power2.inOut',
        },
        '-=0.12'
      )
      .to(
        swash,
        {
          strokeDashoffset: 0,
          duration: 0.48,
          ease: 'power2.out',
        },
        '-=0.28'
      )
      .to(overlay, {
        yPercent: -100,
        duration: 0.42,
        delay: 0.14,
        ease: 'expo.inOut',
      });

    tlRef.current = tl;

    return () => {
      tl.kill();
    };
  }, [request, onMidpoint, onComplete]);

  return (
    <div ref={overlayRef} className="sig-transition" aria-hidden="true">
      <div className="sig-transition__inner">
        <span ref={labelRef} className="sig-transition__target">
          NAVIGATING TO // {request?.label || 'SECTION'}
        </span>

        <div className="sig-transition__stage">
          <div ref={sigTextRef} className="sig-transition__name">
            {signatureName}
          </div>

          <svg
            className="sig-transition__swash"
            viewBox="0 0 420 44"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              ref={swashRef}
              d="M 10 26 C 95 6, 210 34, 330 14 C 365 8, 395 14, 410 20"
              stroke="#d2ff00"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
