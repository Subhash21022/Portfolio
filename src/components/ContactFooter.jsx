import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import './ContactFooter.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function ContactFooter({ profile, socials, onNavigate }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer__top">
          <span className="section-label">05 // CONTACT</span>
          <button
            type="button"
            className="footer__back-top"
            onClick={() => onNavigate('hero')}
            data-cursor="TOP"
          >
            BACK TO TOP <ArrowUp size={15} />
          </button>
        </div>

        <div className="footer__cta-block">
          <h2 className="display-heading footer__title">
            LET&apos;S BUILD
            <br />
            <span className="footer__title-accent">SOMETHING FAST.</span>
          </h2>

          <div className="footer__actions">
            <button
              type="button"
              className="btn-kinetic"
              onClick={handleCopyEmail}
              data-cursor="COPY"
            >
              {copied ? (
                <>
                  COPIED TO CLIPBOARD <Check size={16} />
                </>
              ) : (
                <>
                  {profile.email} <Copy size={15} />
                </>
              )}
            </button>

            <a href={`mailto:${profile.email}`} className="btn-kinetic btn-kinetic--ghost">
              OPEN MAIL APP <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__socials">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="footer__social-link"
                data-cursor="OPEN"
              >
                {item.label} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>

          <p className="footer__copy">
            {profile.monogram} — {profile.firstName} {profile.lastName} &copy; {CURRENT_YEAR}
          </p>
        </div>
      </div>
    </footer>
  );
}
