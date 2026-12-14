import { useState } from 'react';
import { ArrowUp, Check, Copy, FileText } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';
import SectionBackdrop from './SectionBackdrop';
import './ContactFooter.css';

export default function ContactFooter({ profile, onNavigate }) {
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
      <SectionBackdrop variant="contact" />
      <div className="container">
        <div className="footer__top">
          <span className="section-label">06 // CONTACT</span>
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

            <a
              href={assetUrl('/SUBHASH_B_Resume.pdf')}
              target="_blank"
              rel="noreferrer"
              className="btn-kinetic btn-kinetic--ghost"
              data-cursor="RESUME"
            >
              <FileText size={15} /> VIEW RESUME
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
