export default function Header({ onSettingsClick }) {
  return (
    <header className="header">
      <div className="header-logo">
        <div className="header-logo-mark">ECH</div>
        <div>
          <div className="header-title">ECHO</div>
          <div className="header-sub">Vehicle Black Box Forensic AI</div>
        </div>
      </div>

      <div className="header-actions">
        <button className="btn-icon" onClick={onSettingsClick} title="API Key Settings">
          ⚙
        </button>
      </div>
    </header>
  );
}
