import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Flame, GitCommitHorizontal, Trophy, Zap } from 'lucide-react';
import { generateHeatmapData, getContestHistory } from '../data/portfolioData';
import RatingGraph from './RatingGraph';
import SectionBackdrop from './SectionBackdrop';
import './CodingStreaksSection.css';

gsap.registerPlugin(ScrollTrigger);

function getIntensityOpacity(count) {
  if (count <= 0) return 0;
  if (count === 1) return 0.32;
  if (count <= 3) return 0.56;
  if (count <= 6) return 0.8;
  return 1;
}

function computeMaxStreak(days, key) {
  let max = 0;
  let cur = 0;
  for (const d of days) {
    if ((d[key] || 0) > 0) {
      cur += 1;
      if (cur > max) max = cur;
    } else {
      cur = 0;
    }
  }
  return max;
}

export default function CodingStreaksSection({ streaks, theme = 'dark' }) {
  const isLight = theme === 'light';
  const sectionRef = useRef(null);
  const [hoveredCell, setHoveredCell] = useState(null);
  const [liveDays, setLiveDays] = useState(() => generateHeatmapData());
  const [liveGhMeta, setLiveGhMeta] = useState(null);
  const [liveAcSolved, setLiveAcSolved] = useState(null);
  const acHistory = useMemo(() => getContestHistory().atcoder, []);
  const lcHistory = useMemo(() => getContestHistory().leetcode, []);

  // Live refresh from public CORS-friendly GitHub & Kenkoooo AtCoder endpoints on mount
  useEffect(() => {
    let cancelled = false;

    async function fetchLiveTelemetry() {
      try {
        const [ghUserRes, ghCalRes, acRankRes] = await Promise.allSettled([
          fetch('https://api.github.com/users/Subhash21022'),
          fetch('https://github-contributions-api.jogruber.de/v4/Subhash21022?y=last'),
          fetch('https://kenkoooo.com/atcoder/atcoder-api/v3/user/ac_rank?user=Subhashb21022'),
        ]);

        if (cancelled) return;

        if (ghUserRes.status === 'fulfilled' && ghUserRes.value.ok) {
          const user = await ghUserRes.value.json();
          setLiveGhMeta((prev) => ({ ...prev, publicRepos: user.public_repos, followers: user.followers }));
        }

        if (ghCalRes.status === 'fulfilled' && ghCalRes.value.ok) {
          const cal = await ghCalRes.value.json();
          const contributions = Array.isArray(cal?.contributions) ? cal.contributions : [];
          if (contributions.length > 0) {
            const contribMap = new Map(contributions.map((c) => [c.date, Number(c.count) || 0]));
            const activeDays = contributions.filter((c) => c.count > 0).length;
            const maxStreak = computeMaxStreak(contributions, 'count');
            const totalYear = cal?.total?.lastYear;

            setLiveGhMeta((prev) => ({
              ...prev,
              totalYear,
              activeDays,
              maxStreak,
            }));

            setLiveDays((prevDays) =>
              prevDays.map((day) =>
                contribMap.has(day.date)
                  ? { ...day, github: contribMap.get(day.date) }
                  : day
              )
            );
          }
        }

        if (acRankRes.status === 'fulfilled' && acRankRes.value.ok) {
          const ac = await acRankRes.value.json();
          if (typeof ac?.count === 'number') {
            setLiveAcSolved(ac.count);
          }
        }
      } catch {
        // Keep cached snapshot on network failure
      }
    }

    fetchLiveTelemetry();
    return () => {
      cancelled = true;
    };
  }, []);

  const platformsWithLive = useMemo(() => {
    return streaks.platforms.map((platform) => {
      if (platform.key === 'github' && liveGhMeta) {
        return {
          ...platform,
          rankBadge: liveGhMeta.publicRepos
            ? `OPEN SOURCE • ${liveGhMeta.publicRepos} REPOS`
            : platform.rankBadge,
          metrics: [
            {
              label: 'YEAR CONTRIBS',
              value: String(liveGhMeta.totalYear ?? 689),
              sub: `${liveGhMeta.activeDays ?? 144} Active Days`,
            },
            {
              label: 'MAX STREAK',
              value: String(liveGhMeta.maxStreak ?? 35),
              sub: 'DAYS THIS YEAR',
              highlight: true,
            },
            {
              label: 'REPOSITORIES',
              value: String(liveGhMeta.publicRepos ?? 79),
              sub: `${liveGhMeta.followers ?? 9} Followers`,
            },
          ],
        };
      }

      if (platform.key === 'atcoder' && liveAcSolved !== null) {
        return {
          ...platform,
          metrics: platform.metrics.map((m) =>
            m.label === 'AC SOLVED' ? { ...m, value: String(liveAcSolved) } : m
          ),
        };
      }

      return platform;
    });
  }, [streaks.platforms, liveGhMeta, liveAcSolved]);

  const summaryStatsLive = useMemo(() => {
    return streaks.summaryStats.map((item) => {
      if (item.label === 'GITHUB CONTRIBS' && liveGhMeta?.totalYear) {
        return { ...item, value: String(liveGhMeta.totalYear) };
      }
      if (item.label === 'CP SOLVED' && liveAcSolved !== null) {
        return { ...item, value: String(281 + liveAcSolved) };
      }
      return item;
    });
  }, [streaks.summaryStats, liveGhMeta, liveAcSolved]);

  const weekColumns = useMemo(() => {
    const cols = [];
    for (let i = 0; i < liveDays.length; i += 7) {
      cols.push(liveDays.slice(i, i + 7));
    }
    return cols;
  }, [liveDays]);

  const ghWeeklyPoints = useMemo(() => {
    return weekColumns.map((week, idx) => {
      const total = week.reduce((acc, day) => acc + (day.github || 0), 0);
      return {
        contest: `Week ${idx + 1}`,
        date: week[week.length - 1]?.date || '',
        rating: total,
      };
    });
  }, [weekColumns]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.streaks__summary-card', {
        y: 22,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.streaks__summary-grid',
          start: 'top 92%',
          once: true,
        },
      });

      gsap.utils.toArray('.streaks__platform-card').forEach((card, idx) => {
        gsap.from(card, {
          y: 24,
          opacity: 0,
          duration: 0.52,
          delay: window.innerWidth > 760 ? idx * 0.08 : 0,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            once: true,
          },
        });
      });

      gsap.from('.streaks__bar-fill', {
        scaleX: 0,
        duration: 0.65,
        stagger: 0.04,
        ease: 'expo.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.streaks__platforms',
          start: 'top 90%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderSummaryIcon = (idx) => {
    if (idx === 0) return <Flame size={16} />;
    if (idx === 1) return <Zap size={16} />;
    if (idx === 2) return <Trophy size={16} />;
    return <GitCommitHorizontal size={16} />;
  };

  const handleCardSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="streaks" ref={sectionRef} className="streaks">
      <SectionBackdrop variant="streaks" />
      <div className="container">
        <div className="streaks__header">
          <div>
            <span className="section-label">02 // CODING TELEMETRY</span>
            <h2 className="display-heading streaks__title">LEETCODE, ATCODER &amp; GITHUB</h2>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="streaks__summary-grid">
          {summaryStatsLive.map((item, idx) => (
            <div key={item.label} className="streaks__summary-card">
              <div className="streaks__summary-icon">
                {renderSummaryIcon(idx)}
                <span>{item.label}</span>
              </div>
              <div className="streaks__summary-num">
                {item.value}
                <span className="streaks__summary-unit">{item.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 3 Separate Platform Cards (LeetCode, AtCoder, GitHub), each with its own Heatmap */}
        <div className="streaks__platforms">
          {platformsWithLive.map((platform) => {
            const activeHover = hoveredCell?.key === platform.key ? hoveredCell : null;
            const LIGHT_ACCENTS = {
              leetcode: '#4d6800',
              atcoder: '#0369a1',
              github: '#15803d',
            };
            const LIGHT_BAR_COLORS = {
              '#86efac': '#16a34a',
              '#d2ff00': '#5a7800',
              '#fb923c': '#c2410c',
              '#38bdf8': '#0369a1',
              '#a78bfa': '#6d28d9',
              '#4ade80': '#15803d',
            };
            const effectiveAccent = isLight
              ? LIGHT_ACCENTS[platform.key] || platform.accentColor
              : platform.accentColor;

            return (
              <article
                key={platform.key}
                className="streaks__platform-card"
                style={{ '--card-accent': effectiveAccent }}
                onMouseMove={handleCardSpotlight}
              >
                <div className="streaks__platform-top">
                  <div>
                    <span className="streaks__platform-badge">{platform.rankBadge}</span>
                    <h3 className="display-heading streaks__platform-name">{platform.name}</h3>
                    <span className="streaks__platform-handle">{platform.handle}</span>
                  </div>

                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noreferrer"
                    className="streaks__ext-link"
                    data-cursor="OPEN"
                    aria-label={`Open ${platform.name} profile`}
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>

                <div className="streaks__metrics-row">
                  {platform.metrics.map((metric) => (
                    <div key={metric.label} className="streaks__metric">
                      <span className="streaks__metric-label">{metric.label}</span>
                      <span
                        className={`streaks__metric-val ${
                          metric.highlight ? 'streaks__metric-val--accent' : ''
                        }`}
                      >
                        {metric.value}
                      </span>
                      <span className="streaks__metric-sub">{metric.sub}</span>
                    </div>
                  ))}
                </div>

                <div className="streaks__bars">
                  {platform.breakdown.map((row) => {
                    const pct = Math.min(Math.round((row.solved / row.total) * 100), 100);
                    return (
                      <div key={row.label} className="streaks__bar-row">
                        <div className="streaks__bar-meta">
                          <span>{row.label}</span>
                          <span>
                            {row.solved} / {row.total}
                          </span>
                        </div>
                        <div className="streaks__bar-track">
                          <div
                            className="streaks__bar-fill"
                            style={{
                              width: `${pct}%`,
                              background: isLight
                                ? LIGHT_BAR_COLORS[row.color] || row.color
                                : row.color,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Dedicated Contest Rating / Weekly Commit Graph */}
                {platform.key === 'leetcode' && (
                  <RatingGraph
                    title={`RATING GRAPH (${lcHistory.length} CONTESTS)`}
                    points={lcHistory}
                    accentColor={effectiveAccent}
                  />
                )}
                {platform.key === 'atcoder' && (
                  <RatingGraph
                    title={`RATING GRAPH (${acHistory.length} CONTESTS)`}
                    points={acHistory}
                    accentColor={effectiveAccent}
                  />
                )}
                {platform.key === 'github' && (
                  <RatingGraph
                    title="20-WEEK COMMIT TREND"
                    points={ghWeeklyPoints}
                    accentColor={effectiveAccent}
                    unitLabel="Weekly Commits"
                  />
                )}

                {/* Dedicated Card Heatmap */}
                <div className="streaks__card-heatmap">
                  <div className="streaks__card-heatmap-head">
                    <span className="streaks__card-heatmap-title">
                      {streaks.heatmapWeeks}-WEEK ACTIVITY
                    </span>
                    <span className="streaks__card-heatmap-readout">
                      {activeHover
                        ? `${activeHover.date}: ${activeHover.count} ${platform.activityUnit}`
                        : 'Hover cell'}
                    </span>
                  </div>

                  <div className="streaks__card-heatmap-grid">
                    {weekColumns.map((week, wIdx) => (
                      <div key={wIdx} className="streaks__card-heatmap-col">
                        {week.map((day) => {
                          const count = day[platform.key] ?? 0;
                          const opacity = getIntensityOpacity(count);
                          return (
                            <button
                              key={day.date}
                              type="button"
                              className="streaks__card-cell"
                              style={
                                opacity > 0
                                  ? { backgroundColor: effectiveAccent, opacity }
                                  : undefined
                              }
                              onMouseEnter={() =>
                                setHoveredCell({ key: platform.key, date: day.date, count })
                              }
                              onFocus={() =>
                                setHoveredCell({ key: platform.key, date: day.date, count })
                              }
                              onMouseLeave={() => setHoveredCell(null)}
                              aria-label={`${platform.name} ${day.date}: ${count} ${platform.activityUnit}`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>

                  <div className="streaks__card-legend">
                    <span>LESS</span>
                    {[0, 1, 2, 4, 7].map((lvl) => (
                      <span
                        key={lvl}
                        className="streaks__card-legend-cell"
                        style={
                          lvl > 0
                            ? {
                                backgroundColor: effectiveAccent,
                                opacity: getIntensityOpacity(lvl),
                              }
                            : undefined
                        }
                      />
                    ))}
                    <span>MORE</span>
                  </div>
                </div>

                <div className="streaks__topics">
                  {platform.recentTopics.map((topic) => (
                    <span key={topic} className="streaks__topic-chip">
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
