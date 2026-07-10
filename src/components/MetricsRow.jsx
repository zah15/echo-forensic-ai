const metrics = (result) => [
  {
    label: 'Peak Speed',
    value: result.peak_speed ?? '—',
    unit: 'km/h',
    color: 'var(--driver)',
  },
  {
    label: 'Peak Brake',
    value: result.peak_brake != null ? Math.round(result.peak_brake * 100) : '—',
    unit: '%',
    color: 'var(--vehicle)',
  },
  {
    label: 'Max Steering',
    value: result.max_steering ?? '—',
    unit: '°',
    color: 'var(--road)',
  },
  {
    label: 'AI Confidence',
    value: result.confidence ?? '—',
    unit: '%',
    color: 'var(--accent)',
  },
];

export default function MetricsRow({ result }) {
  return (
    <div className="metrics-row">
      {metrics(result).map(m => (
        <div
          key={m.label}
          className="metric-card"
          style={{ '--metric-color': m.color }}
        >
          <div className="metric-label">{m.label}</div>
          <div className="metric-value">
            {m.value}
            <span className="metric-unit">{m.unit}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
