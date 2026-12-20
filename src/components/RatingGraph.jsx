import { useId, useMemo, useState } from 'react';

export default function RatingGraph({
  title,
  points,
  accentColor = '#d2ff00',
  unitLabel = 'Rating',
  emptyText = 'No data',
}) {
  const gradId = useId();
  const [hoverIdx, setHoverIdx] = useState(null);

  const chart = useMemo(() => {
    if (!points || points.length === 0) return null;

    const width = 340;
    const height = 104;
    const padX = 10;
    const padTop = 14;
    const padBottom = 14;
    const innerW = width - padX * 2;
    const innerH = height - padTop - padBottom;

    const values = points.map((p) => p.rating);
    const rawMin = Math.min(...values);
    const rawMax = Math.max(...values);
    const span = Math.max(rawMax - rawMin, 20);
    const minVal = Math.floor(rawMin - span * 0.15);
    const maxVal = Math.ceil(rawMax + span * 0.15);
    const range = Math.max(maxVal - minVal, 1);

    const coords = points.map((p, idx) => {
      const x =
        points.length === 1
          ? padX + innerW / 2
          : padX + (idx / (points.length - 1)) * innerW;
      const y = padTop + innerH - ((p.rating - minVal) / range) * innerH;
      return { ...p, x, y, idx };
    });

    const linePath = coords
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
      .join(' ');

    const first = coords[0];
    const last = coords[coords.length - 1];
    const areaPath = `${linePath} L ${last.x.toFixed(1)} ${(height - padBottom).toFixed(1)} L ${first.x.toFixed(1)} ${(height - padBottom).toFixed(1)} Z`;

    const peakPoint = coords.reduce((best, cur) => (cur.rating > best.rating ? cur : best), coords[0]);

    return {
      width,
      height,
      padTop,
      padBottom,
      coords,
      linePath,
      areaPath,
      peakPoint,
      latestPoint: last,
      minVal,
      maxVal,
    };
  }, [points]);

  if (!chart) {
    return (
      <div className="streaks__graph-box">
        <div className="streaks__graph-head">
          <span className="streaks__graph-title">{title}</span>
          <span className="streaks__graph-readout">{emptyText}</span>
        </div>
      </div>
    );
  }

  const activePoint =
    hoverIdx !== null && chart.coords[hoverIdx] ? chart.coords[hoverIdx] : chart.latestPoint;

  return (
    <div className="streaks__graph-box">
      <div className="streaks__graph-head">
        <span className="streaks__graph-title">{title}</span>
        <span className="streaks__graph-readout">
          {activePoint.contest} • <strong>{activePoint.rating}</strong> ({activePoint.date})
        </span>
      </div>

      <svg
        className="streaks__graph-svg"
        viewBox={`0 0 ${chart.width} ${chart.height}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`${title} ${unitLabel} chart`}
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.32" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Subtle horizontal reference lines */}
        {[0.2, 0.5, 0.8].map((ratio) => {
          const y = chart.padTop + (chart.height - chart.padTop - chart.padBottom) * ratio;
          return (
            <line
              key={ratio}
              x1="0"
              y1={y}
              x2={chart.width}
              y2={y}
              stroke="var(--graph-grid)"
              strokeDasharray="3 4"
              strokeWidth="1"
            />
          );
        })}

        {/* Area & Line */}
        <path d={chart.areaPath} fill={`url(#${gradId})`} />
        <path
          d={chart.linePath}
          fill="none"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="streaks__graph-line"
        />

        {/* Active hover guide line */}
        <line
          x1={activePoint.x}
          y1={chart.padTop}
          x2={activePoint.x}
          y2={chart.height - chart.padBottom}
          stroke="var(--graph-guide)"
          strokeDasharray="2 3"
          strokeWidth="1"
        />

        {/* Peak & Active Markers */}
        <circle
          cx={chart.peakPoint.x}
          cy={chart.peakPoint.y}
          r="3"
          fill="var(--surface-inset)"
          stroke={accentColor}
          strokeWidth="1.5"
        />

        <circle
          cx={activePoint.x}
          cy={activePoint.y}
          r="4.2"
          fill={accentColor}
          stroke="var(--surface-inset)"
          strokeWidth="1.5"
        />

        {/* Invisible hit targets for smooth scrubbing across every contest point */}
        {chart.coords.map((pt) => {
          const sliceW = chart.width / Math.max(chart.coords.length, 1);
          return (
            <rect
              key={`${pt.date}-${pt.idx}`}
              x={Math.max(0, pt.x - sliceW / 2)}
              y="0"
              width={sliceW}
              height={chart.height}
              fill="transparent"
              onMouseEnter={() => setHoverIdx(pt.idx)}
            />
          );
        })}
      </svg>

      <div className="streaks__graph-foot">
        <span>{chart.coords[0].date.slice(0, 7)}</span>
        <span>PEAK: {chart.peakPoint.rating}</span>
        <span>LATEST: {chart.latestPoint.rating}</span>
      </div>
    </div>
  );
}
