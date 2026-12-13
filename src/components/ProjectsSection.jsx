import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code2, Layers, X } from 'lucide-react';
import './ProjectsSection.css';

gsap.registerPlugin(ScrollTrigger);

function PatternVisual({ pattern }) {
  if (pattern === 'diagonal') {
    return (
      <svg className="project-card__svg" viewBox="0 0 320 140" aria-hidden="true">
        <defs>
          <pattern id="diagLines" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="16" stroke="rgba(210,255,0,0.28)" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="320" height="140" fill="url(#diagLines)" />
        <polygon points="210,18 300,18 265,122 175,122" fill="rgba(210,255,0,0.12)" stroke="#d2ff00" strokeWidth="1.5" />
      </svg>
    );
  }
  if (pattern === 'rings') {
    return (
      <svg className="project-card__svg" viewBox="0 0 320 140" aria-hidden="true">
        <circle cx="240" cy="70" r="24" fill="none" stroke="#d2ff00" strokeWidth="1.5" opacity="0.85" />
        <circle cx="240" cy="70" r="46" fill="none" stroke="rgba(244,244,237,0.2)" strokeWidth="1" />
        <circle cx="240" cy="70" r="70" fill="none" stroke="rgba(210,255,0,0.22)" strokeDasharray="6 6" strokeWidth="1.2" />
        <line x1="20" y1="70" x2="175" y2="70" stroke="rgba(244,244,237,0.2)" strokeWidth="1" />
      </svg>
    );
  }
  if (pattern === 'waves') {
    return (
      <svg className="project-card__svg" viewBox="0 0 320 140" aria-hidden="true">
        <path d="M0 95 Q 80 35, 160 85 T 320 55" fill="none" stroke="#d2ff00" strokeWidth="2" />
        <path d="M0 115 Q 80 55, 160 105 T 320 75" fill="none" stroke="rgba(244,244,237,0.22)" strokeWidth="1.2" />
        <circle cx="160" cy="85" r="5" fill="#d2ff00" />
      </svg>
    );
  }
  return (
    <svg className="project-card__svg" viewBox="0 0 320 140" aria-hidden="true">
      <defs>
        <pattern id="gridPat" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(244,244,237,0.12)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="320" height="140" fill="url(#gridPat)" />
      <rect x="195" y="28" width="90" height="84" fill="rgba(210,255,0,0.12)" stroke="#d2ff00" strokeWidth="1.5" />
    </svg>
  );
}

export default function ProjectsSection({ projects }) {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(
    () => ['ALL', ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, projects]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        y: 44,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects__grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCardSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="projects" ref={sectionRef} className="projects">
      <div className="container">
        <div className="projects__header">
          <div>
            <span className="section-label">03 // SELECTED WORKS</span>
            <h2 className="display-heading projects__title">PROJECTS</h2>
          </div>

          <div className="projects__filters" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`projects__filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects__grid">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="project-card"
              onClick={() => setSelectedProject(project)}
              onMouseMove={handleCardSpotlight}
              data-cursor="CASE"
            >
              <div className="project-card__visual">
                <PatternVisual pattern={project.accentPattern} />
                <span className="project-card__num">{project.id}</span>
                <span className="project-card__year">{project.year}</span>
              </div>

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span className="project-card__cat">{project.category}</span>
                  <span className="project-card__impact">{project.impact}</span>
                </div>

                <h3 className="display-heading project-card__title">{project.title}</h3>
                <p className="project-card__summary">{project.summary}</p>

                <div className="project-card__footer">
                  <div className="project-card__tags">
                    {project.tech.slice(0, 4).map((t) => (
                      <span key={t} className="project-card__tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <span className="project-card__cta">
                    INSPECT <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* SPA Case Study Modal */}
      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <div className="project-modal__top">
              <span className="section-label">
                {selectedProject.id} // {selectedProject.category} ({selectedProject.year})
              </span>
              <button
                type="button"
                className="project-modal__close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>

            <h3 id="project-modal-title" className="display-heading project-modal__title">
              {selectedProject.title}
            </h3>

            <p className="project-modal__impact">{selectedProject.impact}</p>
            <p className="project-modal__summary">{selectedProject.summary}</p>

            <div className="project-modal__section">
              <h4>
                <Layers size={15} /> ENGINEERING HIGHLIGHTS
              </h4>
              <ul>
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="project-modal__section">
              <h4>
                <Code2 size={15} /> STACK &amp; TOOLS
              </h4>
              <div className="project-modal__tags">
                {selectedProject.tech.map((t) => (
                  <span key={t} className="project-card__tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-modal__actions">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-kinetic"
              >
                LIVE DEMO <ArrowUpRight size={16} />
              </a>
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-kinetic btn-kinetic--ghost"
              >
                SOURCE CODE <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
