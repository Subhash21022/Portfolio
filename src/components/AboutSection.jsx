import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection({ about }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Lando-style scroll-scrubbed word illumination
      gsap.fromTo(
        '.about__word',
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about__headline',
            start: 'top 82%',
            end: 'bottom 48%',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.about__stagger', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about__grid',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const words = about.headline.split(' ');

  return (
    <section id="about" ref={sectionRef} className="about">
      <div className="container">
        <div className="about__header">
          <span className="section-label section-label--on-light">01 // ABOUT ME</span>
          <span className="about__index">PROFILE TELEMETRY</span>
        </div>

        <h2 className="display-heading about__headline">
          {words.map((word, idx) => (
            <span key={`${word}-${idx}`} className="about__word">
              {word}{' '}
            </span>
          ))}
        </h2>

        <div className="about__grid">
          <div className="about__bio">
            {about.paragraphs.map((text, idx) => (
              <p key={idx} className="about__paragraph about__stagger">
                {text}
              </p>
            ))}

            <div className="about__stats about__stagger">
              {about.quickStats.map((stat) => (
                <div key={stat.label} className="about__stat-card">
                  <span className="about__stat-label">{stat.label}</span>
                  <span className="about__stat-value">{stat.value}</span>
                </div>
              ))}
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
      </div>
    </section>
  );
}
