import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award } from 'lucide-react';
import './CertificateHoverTrigger.css';

function computeFramePosition(rect, orientation, ratioOverride) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const pad = 16;
  const navClearTop = 74;

  const isPortrait = orientation === 'portrait';
  const maxFrameW = isPortrait ? 360 : ratioOverride && ratioOverride < 0.62 ? 520 : 468;
  const frameW = Math.min(maxFrameW, vw - pad * 2);

  // Header + footer chrome around inner certificate mat (~76px)
  const imgRatio = ratioOverride || (isPortrait ? 3192 / 2248 : 1836 / 2376);
  const innerW = Math.max(200, frameW - 22);
  const rawImgH = Math.round(innerW * imgRatio);
  const maxAllowedH = vh - navClearTop - pad;
  const frameH = Math.min(rawImgH + 74, maxAllowedH);

  let top = Math.round(rect.top - frameH * 0.25);
  let left;

  const spaceRight = vw - rect.right - pad;
  const spaceLeft = rect.left - pad;

  if (spaceRight >= frameW + 18) {
    left = Math.round(rect.right + 18);
  } else if (spaceLeft >= frameW + 18) {
    left = Math.round(rect.left - frameW - 18);
  } else {
    left = Math.round((vw - frameW) / 2);
    const spaceBelow = vh - rect.bottom - pad;
    const spaceAbove = rect.top - navClearTop;
    if (spaceBelow >= frameH + 14) {
      top = Math.round(rect.bottom + 14);
    } else if (spaceAbove >= frameH + 14) {
      top = Math.round(rect.top - frameH - 14);
    } else {
      top = Math.round(navClearTop + (vh - navClearTop - frameH) / 2);
    }
  }

  left = Math.max(pad, Math.min(left, vw - frameW - pad));
  top = Math.max(navClearTop, Math.min(top, vh - frameH - pad));

  return { top, left, width: frameW, maxHeight: maxAllowedH };
}

export default function CertificateHoverTrigger({
  preview,
  theme = 'dark',
  className = '',
  children,
}) {
  const triggerRef = useRef(null);
  const frameRef = useRef(null);
  const frameId = useId();
  const [open, setOpen] = useState(false);
  const [touchPinned, setTouchPinned] = useState(false);
  const [coords, setCoords] = useState(null);

  const image = preview?.image;
  const title = preview?.caption || 'Verified Certificate';
  const meta = preview?.meta || '';
  const orientation = preview?.orientation || 'landscape';
  const ratio = preview?.ratio;
  const badgeLabel = preview?.badgeLabel || 'CERTIFICATE PREVIEW';
  const pillLabel = preview?.pillLabel || 'CERT';
  const darkMat = Boolean(preview?.darkMat);

  // Preload full-res certificate image so first hover appears instantaneously without blur
  useEffect(() => {
    if (!image) return;
    const img = new window.Image();
    img.src = image;
  }, [image]);

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    setCoords(computeFramePosition(rect, orientation, ratio));
  }, [orientation, ratio]);

  useLayoutEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(updatePosition);
    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition, { passive: true });
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setTouchPinned(false);
      }
    };
    const onOutsidePointer = (e) => {
      if (!touchPinned) return;
      if (triggerRef.current?.contains(e.target) || frameRef.current?.contains(e.target)) {
        return;
      }
      setOpen(false);
      setTouchPinned(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onOutsidePointer, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onOutsidePointer);
    };
  }, [open, touchPinned, updatePosition]);

  if (!image) {
    return <span className={className}>{children}</span>;
  }

  const handleOpen = () => {
    if (triggerRef.current) {
      setCoords(computeFramePosition(triggerRef.current.getBoundingClientRect(), orientation, ratio));
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setTouchPinned(false);
  };

  const handleClick = (e) => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (!isCoarse) return;
    e.stopPropagation();
    if (open && touchPinned) {
      handleClose();
    } else {
      if (triggerRef.current) {
        setCoords(
          computeFramePosition(triggerRef.current.getBoundingClientRect(), orientation, ratio)
        );
      }
      setTouchPinned(true);
      setOpen(true);
    }
  };

  return (
    <>
      <span
        ref={triggerRef}
        className={`cert-hover-trigger cert-hover-trigger--${theme} ${open ? 'is-open' : ''} ${className}`}
        tabIndex={0}
        aria-describedby={open ? frameId : undefined}
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
        onFocus={handleOpen}
        onBlur={handleClose}
        onClick={handleClick}
        data-cursor="CERT"
      >
        <span className="cert-hover-trigger__text">{children}</span>
        <span className="cert-hover-trigger__pill" aria-hidden="true">
          <Award size={11} /> {pillLabel}
        </span>
      </span>

      {open &&
        coords &&
        createPortal(
          <div
            ref={frameRef}
            id={frameId}
            role="tooltip"
            onClick={touchPinned ? handleClose : undefined}
            className={`cert-hover-frame cert-hover-frame--${orientation} ${touchPinned ? 'is-pinned' : ''}`}
            style={{
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              width: `${coords.width}px`,
              maxHeight: `${coords.maxHeight}px`,
            }}
          >
            <div className="cert-hover-frame__bar">
              <span className="cert-hover-frame__badge">
                <span className="cert-hover-frame__dot" />
                {badgeLabel}
              </span>
              {meta && <span className="cert-hover-frame__meta">{meta}</span>}
            </div>

            <div className={`cert-hover-frame__mat ${darkMat ? 'cert-hover-frame__mat--dark' : ''}`}>
              <img
                src={image}
                alt={title}
                decoding="async"
                className="cert-hover-frame__img"
              />
            </div>

            <div className="cert-hover-frame__foot">
              <span className="cert-hover-frame__caption">{title}</span>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
