export default function SettingsPanel({ apiKey, setApiKey, onClose }) {
  return (
    <div className="settings-panel">
      <h3>API Configuration</h3>

      <div className="settings-row">
        <span className="settings-label">Anthropic API Key</span>
        <input
          className="settings-input"
          type="password"
          placeholder="AIza..."
          value={apiKey}
          onChange={e => setApiKey(e.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
        <button className="btn-secondary" onClick={onClose}>
          Done
        </button>
      </div>

      <p className="settings-hint">
        🔒 Your key is used only for direct calls to Anthropic's API. It is never stored or sent anywhere else.
      </p>
    </div>
  );
}
