import { useState } from 'react';

const SECTIONS = [
  'CASE SUMMARY',
  'TELEMETRY ANALYSIS',
  'ROOT CAUSE DETERMINATION',
  'FAULT ATTRIBUTION',
  'DATA INTEGRITY STATUS',
  'CONCLUSION',
];

function formatReport(text) {
  // Highlight section headings in the display
  return text.split('\n').map((line, i) => {
    const isHead = SECTIONS.some(s => line.trim().startsWith(s));
    return isHead
      ? <span key={i} className="report-section-head">{line}{'\n'}</span>
      : <span key={i}>{line}{'\n'}</span>;
  });
}

export default function ReportPanel({ result }) {
  const [copied, setCopied] = useState(false);
  const text = result.legal_report ?? 'No report generated.';

  function handleDownload() {
    const blob = new Blob([text], { type: 'text/plain' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = 'ECHO_Forensic_Report.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleCopy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="report-panel">
      <div className="report-actions">
        <button className="btn-secondary" onClick={handleCopy}>
          {copied ? '✓ Copied' : '📋 Copy to Clipboard'}
        </button>
        <button className="btn-primary" onClick={handleDownload}>
          ⬇ Download as .TXT
        </button>
      </div>

      <div className="report-body">
        {formatReport(text)}
      </div>
    </div>
  );
}
