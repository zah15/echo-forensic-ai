const PILL_MAP = {
  driver_error:        { cls: 'pill-driver',   icon: '👤', label: 'Driver Error' },
  mechanical_failure:  { cls: 'pill-vehicle',  icon: '⚙️', label: 'Mechanical Failure' },
  road_condition:      { cls: 'pill-road',     icon: '🛣️', label: 'Road Condition' },
  combined:            { cls: 'pill-combined', icon: '⚡', label: 'Combined Factors' },
};

export default function NarrativeCard({ result }) {
  const pill = PILL_MAP[result.root_cause] ?? PILL_MAP.combined;

  return (
    <div className="narrative-card">
      <div className="root-cause-row">
        <span className={`root-cause-pill ${pill.cls}`}>
          {pill.icon} {pill.label}
        </span>
        <span className="confidence-label">
          Confidence:{' '}
          <span className="confidence-value">{result.confidence}%</span>
        </span>
      </div>

      {result.root_cause_detail && (
        <p className="narrative-detail">→ {result.root_cause_detail}</p>
      )}

      <p className="narrative-text" style={{ marginTop: 14 }}>
        {result.narrative}
      </p>
    </div>
  );
}
