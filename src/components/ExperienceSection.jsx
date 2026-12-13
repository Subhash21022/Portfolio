import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Briefcase, Trophy } from 'lucide-react';
import SectionBackdrop from './SectionBackdrop';
import CertificateHoverTrigger from './CertificateHoverTrigger';
import './ExperienceSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection({ data }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.exp__reveal', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="exp">
      <SectionBackdrop variant="experience" />
      <div className="container">
        <div className="exp__header">
          <div>
            <span className="section-label">05 // TRACK RECORD</span>
            <h2 className="display-heading exp__title">EXPERIENCE &amp; ACHIEVEMENTS</h2>
          </div>
        </div>

        {/* Internship Experience */}
        <div className="exp__internships">
          {data.experience.map((item) => (
            <article key={item.id} className="exp-card exp__reveal">
              <div className="exp-card__top">
                <div className="exp-card__role-wrap">
                  <span className="exp-card__badge">
                    <Briefcase size={13} /> INTERNSHIP
                  </span>
                  <h3 className="display-heading exp-card__role">
                    <CertificateHoverTrigger preview={item.certificatePreview} theme="dark">
                      {item.role}
                    </CertificateHoverTrigger>
                  </h3>
                  <span className="exp-card__company">{item.company}</span>
                </div>
                <span className="exp-card__period">{item.period}</span>
              </div>

              <ul className="exp-card__list">
                {item.highlights.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>

              <div className="exp-card__tags">
                {item.tags.map((t) => (
                  <span key={t} className="exp-card__tag">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Open Source, Hackathons & Competition Achievements */}
        <div className="exp__ach-grid">
          {data.achievements.map((ach) => (
            <article key={ach.id} className="ach-card exp__reveal">
              <div className="ach-card__top">
                <span className="ach-card__metric">
                  <Trophy size={13} /> {ach.metric}
                </span>
                <a
                  href={ach.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ach-card__link"
                  data-cursor="OPEN"
                  aria-label={`View ${ach.title}`}
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <h3 className="ach-card__title">
                <CertificateHoverTrigger preview={ach.certificatePreview} theme="dark">
                  {ach.title}
                </CertificateHoverTrigger>
              </h3>
              <span className="ach-card__org">{ach.org}</span>
              <p className="ach-card__desc">{ach.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
