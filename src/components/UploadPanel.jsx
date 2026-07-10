import { useRef, useState, useEffect } from 'react';
import { SAMPLE_CSV_DRIVER, SAMPLE_CSV_MECHANICAL, SAMPLE_CSV_ROAD } from '../data/sampleData';

const STATUS_MESSAGES = [
  'Parsing telemetry channels...',
  'Running kinematic reconstruction...',
  'Calculating fault probability...',
  'Scanning for data anomalies...',
  'Generating forensic narrative...',
  'Compiling legal report...',
];

export default function UploadPanel({ csvText, setCsvText, onAnalyze, status, errorMsg }) {
  const fileRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);

  // Cycle loading messages
  useEffect(() => {
    if (status !== 'loading') return;
    const id = setInterval(() => {
      setMsgIndex(i => (i + 1) % STATUS_MESSAGES.length);
    }, 2500);
    return () => clearInterval(id);
  }, [status]);

  function handleFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => setCsvText(e.target.result);
    reader.readAsText(file);
  }

  function onDrop(e) {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  }

  const isLoading = status === 'loading';

  return (
    <div className="upload-panel">
      {/* Drop zone */}
      <div
        className={`upload-area ${dragOver ? 'drag-over' : ''}`}
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => !csvText && fileRef.current?.click()}
      >
        <div className="upload-area-icon">📁</div>
        {csvText ? (
          <>
            <div className="upload-area-title">CSV loaded — ready to analyze</div>
            <div className="upload-area-sub">
              {csvText.trim().split('\n').length - 1} data rows &nbsp;·&nbsp;{' '}
              <span onClick={() => { setCsvText(''); fileRef.current?.click(); }}>
                Replace file
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="upload-area-title">Drop a vehicle telemetry CSV here</div>
            <div className="upload-area-sub">
              or <span>click to browse</span>
            </div>
          </>
        )}
      </div>

      <input
        ref={fileRef}
        type="file"
        accept=".csv,text/csv"
        style={{ display: 'none' }}
        onChange={e => handleFile(e.target.files[0])}
      />

      {/* CSV preview */}
      {csvText && (
        <pre className="csv-preview">
          {csvText.trim().split('\n').slice(0, 8).join('\n')}
          {csvText.trim().split('\n').length > 8 ? '\n…' : ''}
        </pre>
      )}

      {/* Sample scenarios */}
      <div>
        <div className="settings-label" style={{ marginBottom: 8 }}>Load a demo scenario:</div>
        <div className="scenario-row">
          <button className="btn-scenario driver" onClick={() => setCsvText(SAMPLE_CSV_DRIVER)}>
            🔴 Driver Fault
          </button>
          <button className="btn-scenario mechanical" onClick={() => setCsvText(SAMPLE_CSV_MECHANICAL)}>
            🟡 Mechanical Failure
          </button>
          <button className="btn-scenario road" onClick={() => setCsvText(SAMPLE_CSV_ROAD)}>
            🔵 Road Condition
          </button>
        </div>
      </div>

      {/* Loading block */}
      {isLoading && (
        <div className="loading-block">
          <div className="spinner" />
          <div className="loading-msg">{STATUS_MESSAGES[msgIndex]}</div>
        </div>
      )}

      {/* Error */}
      {status === 'error' && errorMsg && (
        <div className="error-block">
          <span>⚠</span>
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Analyze button */}
      <div className="upload-actions">
        <button
          className="btn-primary"
          onClick={() => onAnalyze(csvText)}
          disabled={!csvText || isLoading}
        >
          {isLoading ? (
            <>
              <span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
              Analyzing...
            </>
          ) : (
            '🔍 Analyze Black Box Data'
          )}
        </button>

        {csvText && !isLoading && (
          <button className="btn-secondary" onClick={() => setCsvText('')}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
