import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'streaks', label: 'STREAKS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'contact', label: 'CONTACT' },
];

export default function Navbar({
  monogram,
  availability,
  activeSection,
  isReady,
  onNavigate,
  progress,
}) {
  const headerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Subtle staggered entrance after preloader clears
  useEffect(() => {
    if (!isReady || !headerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.navbar__stagger', {
        y: -12,
        opacity: 0,
        duration: 0.55,
        stagger: 0.045,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, headerRef);
    return () => ctx.revert();
  }, [isReady]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleLinkClick = (e, id, label) => {
    e?.currentTarget?.blur();
    setMenuOpen(false);
    onNavigate(id, label);
  };

  return (
    <header ref={headerRef} className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__progress" style={{ transform: `scaleX(${progress})` }} />

      <div className="container navbar__inner">
        <button
          type="button"
          className="navbar__brand navbar__stagger"
          onClick={(e) => handleLinkClick(e, 'hero', 'HOME')}
          data-cursor="TOP"
        >
          <span className="navbar__monogram">{monogram}</span>
          <span className="navbar__status">{availability}</span>
        </button>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`navbar__link navbar__stagger ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={(e) => handleLinkClick(e, item.id, item.label)}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="navbar__drawer">
          <div className="navbar__drawer-status">
            <span>{availability}</span>
          </div>
          {NAV_LINKS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`navbar__drawer-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={(e) => handleLinkClick(e, item.id, item.label)}
            >
              <span className="navbar__drawer-idx">0{idx + 1}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
