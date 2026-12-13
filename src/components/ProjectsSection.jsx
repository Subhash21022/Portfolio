import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code2, Layers, X } from 'lucide-react';
import SectionBackdrop from './SectionBackdrop';
import './ProjectsSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection({ projects }) {
  const sectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.projects__grid',
          start: 'top 82%',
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

  return (
    <section id="projects" ref={sectionRef} className="projects">
      <SectionBackdrop variant="projects" />
      <div className="container">
        <div className="projects__header">
          <div>
            <span className="section-label">03 // SELECTED WORKS</span>
            <h2 className="display-heading projects__title">PROJECTS</h2>
          </div>
        </div>

        <div className="projects__grid">
          {projects.map((project, idx) => {
            const isFeaturedWide = idx === 2;

            return (
              <article
                key={project.id}
                className={`project-card ${isFeaturedWide ? 'project-card--wide' : ''}`}
                onClick={() => setSelectedProject(project)}
                data-cursor="INSPECT"
              >
                <div className="project-card__primary">
                  <div className="project-card__top">
                    <span className="project-card__num">{project.id}</span>
                    <div className="project-card__meta-right">
                      <span className="project-card__cat">{project.category}</span>
                      <span className="project-card__year">{project.year}</span>
                    </div>
                  </div>

                  <h3 className="display-heading project-card__title">{project.title}</h3>
                  <p className="project-card__summary">{project.summary}</p>
                </div>

                {!isFeaturedWide && <div className="project-card__divider" aria-hidden="true" />}

                <div className="project-card__secondary">
                  <span className="project-card__focus">{project.impact}</span>

                  <div className="project-card__tags">
                    {project.tech.map((t) => (
                      <span key={t} className="project-card__tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__actions">
                    <button
                      type="button"
                      className="project-card__cta"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                    >
                      INSPECT PROJECT <ArrowUpRight size={15} />
                    </button>

                    <a
                      href={project.liveUrl || project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-card__repo-link"
                      onClick={(e) => e.stopPropagation()}
                      data-cursor="OPEN"
                    >
                      {project.liveUrl ? 'LIVE DEMO' : 'GITHUB'} <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Typography-Driven Case Study Modal */}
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
                <Layers size={15} /> TECHNICAL DETAILS &amp; VERIFIED IMPLEMENTATION
              </h4>
              <ul>
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="project-modal__section">
              <h4>
                <Code2 size={15} /> TECHNOLOGIES &amp; TOOLS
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
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-kinetic"
                >
                  {selectedProject.liveLabel || 'LIVE DEMO'} <ArrowUpRight size={16} />
                </a>
              )}
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className={selectedProject.liveUrl ? 'btn-kinetic btn-kinetic--ghost' : 'btn-kinetic'}
              >
                GITHUB REPOSITORY <ArrowUpRight size={16} />
              </a>
              {selectedProject.secondaryRepoUrl && (
                <a
                  href={selectedProject.secondaryRepoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-kinetic btn-kinetic--ghost"
                >
                  {selectedProject.secondaryRepoLabel || 'SOURCE ENGINE'} <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
