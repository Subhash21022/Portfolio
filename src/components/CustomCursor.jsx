import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './CustomCursor.css';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);

  useEffect(() => {
    const isTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(hover: none)').matches;
    if (isTouch || !cursorRef.current) return;

    const el = cursorRef.current;
    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });

    const xTo = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3.out' });

    let prevActive = false;
    let prevLabel = '';

    const onMove = (e) => {
      gsap.set(el, { opacity: 1 });
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target.closest('[data-cursor], a, button');
      const nextActive = Boolean(target);
      const nextLabel = target ? target.getAttribute('data-cursor') || '' : '';

      if (nextActive !== prevActive) {
        prevActive = nextActive;
        setActive(nextActive);
      }
      if (nextLabel !== prevLabel) {
        prevLabel = nextLabel;
        setLabel(nextLabel);
      }
    };

    const onLeave = () => {
      gsap.to(el, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`kinetic-cursor ${active ? 'is-active' : ''} ${label ? 'has-label' : ''}`}
      aria-hidden="true"
    >
      {label && <span className="kinetic-cursor__label">{label}</span>}
    </div>
  );
}
