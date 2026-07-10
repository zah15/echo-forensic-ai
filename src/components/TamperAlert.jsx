export default function TamperAlert({ result }) {
  const t = result.tampering;
  const clean = !t?.detected;

  return (
    <div className={`tamper-alert ${clean ? 'tamper-clean' : 'tamper-dirty'}`}>
      <span className="tamper-icon">{clean ? '🛡️' : '⚠️'}</span>
      <div>
        <div className="tamper-title">
          {clean ? 'Data Integrity Verified' : 'Tampering Detected'}
        </div>
        {t?.detail && <div className="tamper-detail">{t.detail}</div>}
      </div>
    </div>
  );
}
