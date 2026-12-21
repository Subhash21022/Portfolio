import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, Database, Table2, Terminal } from 'lucide-react';
import SectionBackdrop from './SectionBackdrop';
import './DatasetsSection.css';

gsap.registerPlugin(ScrollTrigger);

function KaggleBronzeMedal({ idSuffix }) {
  return (
    <svg
      className="dataset-medal__coin"
      width="26"
      height="26"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bronze-rim-${idSuffix}`} x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f3c18c" />
          <stop offset="45%" stopColor="#cd7f32" />
          <stop offset="100%" stopColor="#7a3e11" />
        </linearGradient>
        <radialGradient id={`bronze-face-${idSuffix}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#f0b97a" />
          <stop offset="55%" stopColor="#c9792b" />
          <stop offset="100%" stopColor="#6e380e" />
        </radialGradient>
      </defs>
      {/* Top ribbon clasp */}
      <path d="M12 2H24L21.5 7.5H14.5L12 2Z" fill="#9c531b" stroke="#f3c18c" strokeWidth="0.9" />
      {/* Outer sculpted bronze ring */}
      <circle cx="18" cy="20" r="13.5" fill={`url(#bronze-rim-${idSuffix})`} stroke="#f7d2a8" strokeWidth="1" />
      {/* Inner recessed coin face */}
      <circle cx="18" cy="20" r="10.2" fill={`url(#bronze-face-${idSuffix})`} stroke="rgba(17,17,18,0.35)" strokeWidth="0.9" />
      {/* Crisp star crest */}
      <path
        d="M18 12.9L19.9 16.9L24.3 17.5L21.1 20.6L21.9 25L18 22.9L14.1 25L14.9 20.6L11.7 17.5L16.1 16.9L18 12.9Z"
        fill="#ffe8cc"
        stroke="#783d10"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function DatasetsSection({ data }) {
  const sectionRef = useRef(null);
  const [selectedTables, setSelectedTables] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.datasets__reveal', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  if (!data) return null;

  const { profile, featured = [], more = [] } = data;

  const handleCopyCli = async (id, command) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 2000);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  return (
    <section id="datasets" ref={sectionRef} className="datasets">
      <SectionBackdrop variant="datasets" />
      <div className="container datasets__container">
        <div className="datasets__header datasets__reveal">
          <div className="datasets__title-group">
            <span className="section-label">04 // OPEN DATA ENGINEERING</span>
            <h2 className="display-heading datasets__title">KAGGLE DATASETS</h2>
          </div>

          {profile && (
            <a
              href={profile.url}
              target="_blank"
              rel="noreferrer"
              className="datasets__profile-card"
              data-cursor="KAGGLE"
            >
              <div className="datasets__profile-top">
                <span className="datasets__profile-kicker">
                  <Database size={13} aria-hidden="true" /> KAGGLE PROFILE
                </span>
                <span className="datasets__profile-link">
                  {profile.handle} <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </div>
              <div className="datasets__profile-stats">
                <span>
                  <strong>{profile.totalDatasets}</strong> PUBLIC DATASETS
                </span>
                <span className="datasets__dot" aria-hidden="true">
                  •
                </span>
                <span>
                  <strong>{profile.totalUpvotes}</strong> TOTAL UPVOTES
                </span>
                <span className="datasets__dot" aria-hidden="true">
                  •
                </span>
                <span>
                  <strong>10.0</strong> USABILITY
                </span>
              </div>
            </a>
          )}
        </div>

        {/* Side-by-side Flagship Columns: UEFA Nations League & CMRL Metro */}
        <div className="datasets__grid">
          {featured.map((ds) => {
            const activeIdx = selectedTables[ds.id] ?? 0;
            const activeTable = ds.tables[activeIdx] || ds.tables[0];

            return (
              <article key={ds.id} className="dataset-card datasets__reveal">
                <div className="dataset-card__bronze-aura" aria-hidden="true" />

                <div className="dataset-card__top">
                  <span className="dataset-card__badge">{ds.badge}</span>
                  {ds.medal && (
                    <div className="dataset-medal" aria-label={`Kaggle ${ds.medal.label}`}>
                      <div className="dataset-medal__coin-wrap">
                        <KaggleBronzeMedal idSuffix={ds.id} />
                        <span className="dataset-medal__sheen" aria-hidden="true" />
                      </div>
                      <div className="dataset-medal__copy">
                        <span className="dataset-medal__tier">{ds.medal.label}</span>
                        <span className="dataset-medal__detail">{ds.medal.detail}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="dataset-card__head">
                  <h3 className="display-heading dataset-card__title">{ds.title}</h3>
                  <p className="dataset-card__subtitle">{ds.subtitle}</p>
                  <p className="dataset-card__desc">{ds.description}</p>
                </div>

                <div className="dataset-card__metrics">
                  {ds.metrics.map((m) => (
                    <div key={m.label} className="dataset-card__metric">
                      <span className="dataset-card__metric-val">{m.value}</span>
                      <span className="dataset-card__metric-label">{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* Interactive Schema & Column Explorer */}
                {activeTable && (
                  <div className="dataset-card__schema">
                    <div className="dataset-card__schema-head">
                      <span className="dataset-card__schema-label">
                        <Table2 size={13} aria-hidden="true" /> SCHEMA &amp; COLUMNS ({ds.fileSummary})
                      </span>
                      <span className="dataset-card__schema-shape">{activeTable.shape}</span>
                    </div>

                    <div className="dataset-card__tabs" role="tablist" aria-label={`${ds.title} files`}>
                      {ds.tables.map((tbl, idx) => (
                        <button
                          key={tbl.file}
                          type="button"
                          role="tab"
                          aria-selected={idx === activeIdx}
                          className={`dataset-card__tab ${idx === activeIdx ? 'is-active' : ''}`}
                          onClick={() =>
                            setSelectedTables((prev) => ({
                              ...prev,
                              [ds.id]: idx,
                            }))
                          }
                        >
                          {tbl.file}
                        </button>
                      ))}
                    </div>

                    <p className="dataset-card__table-note">{activeTable.note}</p>

                    <div className="dataset-card__cols">
                      {activeTable.columns.map((col) => (
                        <span key={col} className="dataset-card__col-pill">
                          {col}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Copyable Kaggle CLI Command */}
                <div className="dataset-card__cli">
                  <div className="dataset-card__cli-code">
                    <Terminal size={13} aria-hidden="true" />
                    <code>{ds.cliCommand}</code>
                  </div>
                  <button
                    type="button"
                    className="dataset-card__cli-copy"
                    onClick={() => handleCopyCli(ds.id, ds.cliCommand)}
                    aria-label={`Copy CLI command for ${ds.title}`}
                  >
                    {copiedId === ds.id ? (
                      <>
                        COPIED <Check size={12} aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        COPY CLI <Copy size={12} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>

                <div className="dataset-card__footer">
                  <a
                    href={ds.kaggleUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="dataset-card__cta"
                    data-cursor="KAGGLE"
                  >
                    OPEN ON KAGGLE <ArrowUpRight size={15} aria-hidden="true" />
                  </a>

                  {ds.repoUrl && (
                    <a
                      href={ds.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="dataset-card__repo"
                      data-cursor="CODE"
                    >
                      PIPELINE REPO <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Compact Strip for Additional 10.0-Usability Benchmarks */}
        {more.length > 0 && (
          <div className="datasets__more datasets__reveal">
            <div className="datasets__more-head">
              <span className="datasets__more-label">
                MORE 10.0-USABILITY BENCHMARKS ON {profile?.handle}
              </span>
              <a
                href={profile?.url}
                target="_blank"
                rel="noreferrer"
                className="datasets__more-all"
              >
                ALL {profile?.totalDatasets} DATASETS <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            <div className="datasets__more-grid">
              {more.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="dataset-mini"
                  data-cursor="OPEN"
                >
                  <div className="dataset-mini__top">
                    <span className="dataset-mini__meta">{item.meta}</span>
                    <ArrowUpRight size={15} className="dataset-mini__arrow" aria-hidden="true" />
                  </div>
                  <h4 className="dataset-mini__title">{item.title}</h4>
                  <p className="dataset-mini__sub">{item.subtitle}</p>
                  <span className="dataset-mini__stats">{item.stats}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
