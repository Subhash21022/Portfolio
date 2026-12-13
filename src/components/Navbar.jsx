import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'streaks', label: 'STREAKS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
  { id: 'contact', label: 'CONTACT' },
];

export default function Navbar({ monogram, availability, activeSection, onNavigate, progress }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, id, label) => {
    e?.currentTarget?.blur();
    setMenuOpen(false);
    onNavigate(id, label);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__progress" style={{ transform: `scaleX(${progress})` }} />

      <div className="container navbar__inner">
        <button
          type="button"
          className="navbar__brand"
          onClick={(e) => handleLinkClick(e, 'hero', 'HOME')}
          data-cursor="TOP"
        >
          <span className="navbar__monogram">{monogram}</span>
          <span className="navbar__status">
            <span className="navbar__dot" />
            {availability}
          </span>
        </button>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`navbar__link ${activeSection === item.id ? 'is-active' : ''}`}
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
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="navbar__drawer">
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
