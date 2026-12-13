import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Award, CheckCircle2, Code2 } from 'lucide-react';
import SectionBackdrop from './SectionBackdrop';
import CertificateHoverTrigger from './CertificateHoverTrigger';
import './CertificationsSection.css';

gsap.registerPlugin(ScrollTrigger);

function IssuerBadgeIcon({ issuerKey }) {
  if (issuerKey === 'meta') {
    return (
      <svg
        className="cert-card__issuer-svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6.8 7.5C4.5 7.5 3 9.7 3 12.2C3 14.9 4.7 16.5 6.8 16.5C9.2 16.5 10.9 13.7 12 12C13.1 10.3 14.8 7.5 17.2 7.5C19.3 7.5 21 9.1 21 11.8C21 14.3 19.5 16.5 17.2 16.5C14.8 16.5 13.1 13.7 12 12C10.9 10.3 9.2 7.5 6.8 7.5Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (issuerKey === 'gssoc') {
    return <Code2 size={15} strokeWidth={2.2} aria-hidden="true" />;
  }

  return <Award size={15} strokeWidth={2.1} aria-hidden="true" />;
}

export default function CertificationsSection({ certifications }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.certs__header-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.certs__header',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.cert-card', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.certs__grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="certifications" ref={sectionRef} className="certs">
      <SectionBackdrop variant="certs" />
      <div className="container certs__container">
        <div className="certs__header">
          <div className="certs__header-reveal">
            <span className="section-label section-label--on-light">04 // CREDENTIALS</span>
            <h2 className="display-heading certs__title">CERTIFICATIONS &amp; PROGRAMS</h2>
          </div>
          <p className="certs__count certs__header-reveal">02 VERIFIED CREDENTIALS</p>
        </div>

        <div className="certs__grid">
          {certifications.map((cert) => (
            <article key={cert.id} className="cert-card">
              <div className="cert-card__top">
                <div className="cert-card__top-left">
                  <span className="cert-card__id">{cert.id}</span>
                  <span className="cert-card__issuer">
                    <IssuerBadgeIcon issuerKey={cert.issuerKey} />
                    <span>{cert.issuer}</span>
                  </span>
                </div>
                <span className="cert-card__year">{cert.issuedDate || cert.year}</span>
              </div>

              <div className="cert-card__body">
                <span className="cert-card__platform">{cert.platform}</span>
                <h3 className="cert-card__title">
                  <CertificateHoverTrigger preview={cert.certificatePreview} theme="light">
                    {cert.title}
                  </CertificateHoverTrigger>
                </h3>
                <p className="cert-card__summary">{cert.summary}</p>

                <div className="cert-card__skills">
                  {cert.skills.map((skill) => (
                    <span key={skill} className="cert-card__skill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="cert-card__footer">
                <span className="cert-card__cred">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>{cert.credentialLabel}</span>
                </span>

                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cert-card__verify"
                >
                  <span>{cert.verifyLabel || 'VERIFY CREDENTIAL'}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
