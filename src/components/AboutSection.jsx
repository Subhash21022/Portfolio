import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Briefcase, FileText, GraduationCap } from 'lucide-react';
import SectionBackdrop from './SectionBackdrop';
import CertificateHoverTrigger from './CertificateHoverTrigger';
import { assetUrl } from '../utils/assetUrl';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

const RECOGNITION_PREVIEWS = {
  'Meta Front-End': {
    image: assetUrl('/certificates/meta-frontend-certificate.png'),
    caption: 'Meta Front-End Developer Professional Certificate',
    meta: 'APR 14, 2026 • ID: U0G2DJK5N2N9',
    orientation: 'landscape',
  },
  'National Symposium': {
    image: assetUrl('/certificates/licet-national-symposium.png'),
    caption: "LICET SLICE '26 — Certificate of Merit (First Place)",
    meta: '8 AUG 2026 • LUNAR SUBSURFACE ICE',
    orientation: 'landscape',
  },
  'Wellbore Geology': {
    image: assetUrl('/certificates/kaggle-wellbore-951.png'),
    caption: 'ROGII — Wellbore Geology Prediction (Rank #951)',
    meta: 'SCORE 9.398 • ▲ 459 POSITIONS',
    badgeLabel: 'LEADERBOARD PROOF',
    pillLabel: 'RANK',
    orientation: 'landscape',
    ratio: 521 / 1024,
    darkMat: true,
  },
};

function getRecognitionPreview(label) {
  const key = Object.keys(RECOGNITION_PREVIEWS).find((k) => label.includes(k));
  return key ? RECOGNITION_PREVIEWS[key] : null;
}

export default function AboutSection({ about, socials, onNavigate }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!isCoarse && !reducedMotion) {
        // Subtle scroll-scrubbed headline word illumination on fine pointers
        gsap.fromTo(
          '.about__word',
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.06,
            ease: 'none',
            scrollTrigger: {
              trigger: '.about__headline',
              start: 'top 84%',
              end: 'bottom 52%',
              scrub: 0.5,
            },
          }
        );
      } else {
        gsap.set('.about__word', { opacity: 1 });
      }

      gsap.from('.about__stagger', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about__grid',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.about__bottom-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about__edu-exp-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const words = about.headline.split(' ');
  const profileLinks = (socials || []).filter((s) =>
    ['GITHUB', 'LINKEDIN', 'LEETCODE', 'ATCODER', 'KAGGLE'].includes(s.label)
  );

  const renderAchievementCard = (stat) => {
    const inner = (
      <>
        <div className="about__stat-top">
          <span className="about__stat-label">{stat.label}</span>
          <ArrowUpRight size={14} className="about__stat-arrow" />
        </div>
        <div className="about__stat-body">
          <span className="about__stat-value">{stat.value}</span>
          {stat.detail && <span className="about__stat-detail">{stat.detail}</span>}
        </div>
      </>
    );

    if (stat.url) {
      return (
        <a
          key={stat.label}
          href={stat.url}
          target="_blank"
          rel="noreferrer"
          className="about__stat-card"
          data-cursor="OPEN"
        >
          {inner}
        </a>
      );
    }

    return (
      <button
        key={stat.label}
        type="button"
        className="about__stat-card"
        onClick={() => onNavigate?.(stat.targetId || 'experience')}
        data-cursor="VIEW"
      >
        {inner}
      </button>
    );
  };

  return (
    <section id="about" ref={sectionRef} className="about">
      <SectionBackdrop variant="about" />
      <div className="container">
        <div className="about__header">
          <span className="section-label section-label--on-light">01 // ABOUT ME</span>
        </div>

        <h2 className="display-heading about__headline">
          {words.map((word, idx) => (
            <span key={`${word}-${idx}`} className="about__word">
              {word}{' '}
            </span>
          ))}
        </h2>

        {/* 55% / 45% Balanced Editorial Two-Column Grid */}
        <div className="about__grid">
          <div className="about__bio">
            <div className="about__paragraphs about__stagger">
              {about.paragraphs.map((text, idx) => (
                <p key={idx} className="about__paragraph">
                  {text}
                </p>
              ))}
            </div>

            <div className="about__stats about__stagger">
              {about.quickStats.map(renderAchievementCard)}
            </div>
          </div>

          <div className="about__skills">
            {about.skills.map((group) => (
              <div key={group.category} className="about__skill-group about__stagger">
                <h3 className="about__skill-title">{group.category}</h3>
                <div className="about__skill-pills">
                  {group.items.map((item) => (
                    <span key={item} className="about__skill-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Structured Education & Experience + Research Achievements Row */}
        <div className="about__edu-exp-grid">
          {about.education && (
            <article id="about-education" className="about__detail-card about__bottom-reveal">
              <div className="about__detail-head">
                <span className="about__bg-kicker">
                  <GraduationCap size={15} /> EDUCATION
                </span>
                <span className="about__bg-period">{about.education.meta}</span>
              </div>

              <div className="about__detail-main">
                <h3 className="about__bg-title">{about.education.institution}</h3>
                <p className="about__bg-sub">{about.education.degree}</p>
                <p className="about__bg-meta">
                  {about.education.expectedGraduation} • {about.education.location}
                </p>
              </div>

              {about.education.recognitions?.length > 0 && (
                <div className="about__recognitions">
                  <span className="about__rec-label">CERTIFICATIONS &amp; RESEARCH</span>
                  <ul className="about__rec-list">
                    {about.education.recognitions.map((item, idx) => {
                      const preview = getRecognitionPreview(item);
                      return (
                        <li key={idx}>
                          {preview ? (
                            <CertificateHoverTrigger preview={preview} theme="light">
                              {item}
                            </CertificateHoverTrigger>
                          ) : (
                            item
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </article>
          )}

          {about.experience?.map((exp) => (
            <article key={exp.role} className="about__detail-card about__bottom-reveal">
              <div className="about__detail-head">
                <span className="about__bg-kicker">
                  <Briefcase size={15} /> EXPERIENCE
                </span>
                <span className="about__bg-period">{exp.period}</span>
              </div>

              <div className="about__detail-main">
                <h3 className="about__bg-title">
                  <CertificateHoverTrigger preview={exp.certificatePreview} theme="light">
                    {exp.role}
                  </CertificateHoverTrigger>
                </h3>
                <p className="about__bg-sub">{exp.company}</p>
              </div>

              <ul className="about__exp-list">
                {exp.highlights.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Professional Links Strip */}
        <div className="about__links-bar about__bottom-reveal">
          <span className="about__links-label">PROFILES &amp; CREDENTIALS</span>
          <div className="about__links-list">
            {profileLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="about__link-pill"
                data-cursor="OPEN"
              >
                {link.label} <ArrowUpRight size={13} />
              </a>
            ))}
            <a
              href={assetUrl('/SUBHASH_B_Resume.pdf')}
              target="_blank"
              rel="noreferrer"
              className="about__link-pill about__link-pill--resume"
              data-cursor="RESUME"
            >
              <FileText size={13} /> RESUME
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
