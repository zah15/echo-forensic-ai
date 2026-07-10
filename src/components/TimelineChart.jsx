const SEVERITY_COLOR = {
  low:    'var(--road)',
  medium: 'var(--vehicle)',
  high:   'var(--driver)',
};

export default function TimelineChart({ result }) {
  const events = result.key_events ?? [];
  if (!events.length) return null;

  // seconds_before_crash is negative; sort by that ascending (most negative = earliest)
  const sorted = [...events].sort((a, b) => a.seconds_before_crash - b.seconds_before_crash);

  const earliest = sorted[0].seconds_before_crash;   // most negative, e.g. -60
  const latest   = 0;
  const span     = latest - earliest;

  const W = 800; // SVG internal width
  const PADDING = 40;
  const TRACK_Y = 64;
  const usable = W - PADDING * 2;

  function xFor(s) {
    return PADDING + ((s - earliest) / span) * usable;
  }

  return (
    <div className="timeline-card">
      <div className="card-title">Event Timeline</div>
      <svg
        viewBox={`0 0 ${W} 130`}
        style={{ width: '100%', overflow: 'visible' }}
        aria-label="Event timeline"
      >
        {/* Track line */}
        <line
          x1={PADDING} y1={TRACK_Y}
          x2={W - PADDING} y2={TRACK_Y}
          stroke="var(--border-mid)"
          strokeWidth={2}
        />

        {/* T-0 impact marker */}
        <line
          x1={xFor(0)} y1={TRACK_Y - 18}
          x2={xFor(0)} y2={TRACK_Y + 10}
          stroke="var(--driver)"
          strokeWidth={2}
          strokeDasharray="4 3"
        />
        <text
          x={xFor(0)}
          y={TRACK_Y + 24}
          textAnchor="middle"
          fill="var(--driver)"
          fontSize={10}
          fontFamily="JetBrains Mono"
        >
          IMPACT
        </text>

        {/* Axis labels */}
        <text x={PADDING} y={TRACK_Y + 38} textAnchor="middle" fill="var(--text-dim)" fontSize={10} fontFamily="JetBrains Mono">
          T{earliest}s
        </text>
        <text x={W - PADDING} y={TRACK_Y + 38} textAnchor="middle" fill="var(--text-dim)" fontSize={10} fontFamily="JetBrains Mono">
          T0
        </text>

        {/* Events */}
        {sorted.map((ev, i) => {
          const x = xFor(ev.seconds_before_crash);
          const above = i % 2 === 0;
          const dotY = TRACK_Y;
          const lineEndY = above ? TRACK_Y - 18 : TRACK_Y + 18;
          const textY = above ? TRACK_Y - 28 : TRACK_Y + 30;
          const color = SEVERITY_COLOR[ev.severity] ?? 'var(--accent)';

          return (
            <g key={i}>
              <line x1={x} y1={dotY} x2={x} y2={lineEndY} stroke={color} strokeWidth={1.5} />
              <circle cx={x} cy={dotY} r={6} fill={color} fillOpacity={0.85} />
              <text
                x={x}
                y={textY}
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize={9.5}
                fontFamily="Inter"
                style={{ maxWidth: 80 }}
              >
                {ev.event.length > 22 ? ev.event.slice(0, 20) + '…' : ev.event}
              </text>
              <text
                x={x}
                y={above ? textY - 11 : textY + 11}
                textAnchor="middle"
                fill="var(--text-dim)"
                fontSize={8.5}
                fontFamily="JetBrains Mono"
              >
                T{ev.seconds_before_crash}s
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 20, marginTop: 4 }}>
        {['low', 'medium', 'high'].map(s => (
          <span key={s} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: SEVERITY_COLOR[s], display: 'inline-block' }} />
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </span>
        ))}
      </div>
    </div>
  );
}
