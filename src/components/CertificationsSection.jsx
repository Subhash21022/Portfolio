import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Award, CheckCircle2 } from 'lucide-react';
import './CertificationsSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function CertificationsSection({ certifications }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cert-row', {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.certs__list',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="certifications" ref={sectionRef} className="certs">
      <div className="container">
        <div className="certs__header">
          <div>
            <span className="section-label section-label--on-light">04 // CREDENTIALS</span>
            <h2 className="display-heading certs__title">CERTIFICATIONS COMPLETED</h2>
          </div>
          <span className="certs__count">{certifications.length} VERIFIED CREDENTIALS</span>
        </div>

        <div className="certs__list">
          {certifications.map((cert) => (
            <article key={cert.id} className="cert-row">
              <div className="cert-row__left">
                <div className="cert-row__meta">
                  <span className="cert-row__id">{cert.id}</span>
                  <span className="cert-row__issuer">
                    <Award size={14} /> {cert.issuer}
                  </span>
                  <span className="cert-row__year">{cert.year}</span>
                </div>

                <h3 className="cert-row__title">{cert.title}</h3>

                <div className="cert-row__skills">
                  {cert.skills.map((s) => (
                    <span key={s} className="cert-row__skill">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="cert-row__right">
                <span className="cert-row__cred">
                  <CheckCircle2 size={14} /> ID: {cert.credentialId}
                </span>

                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-kinetic btn-kinetic--dark"
                  data-cursor="VERIFY"
                >
                  VERIFY CREDENTIAL <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
