import { useState } from 'react';
import Header from './components/Header';
import SettingsPanel from './components/SettingsPanel';
import UploadPanel from './components/UploadPanel';
import AnalysisPanel from './components/AnalysisPanel';
import ReportPanel from './components/ReportPanel';
import { analyzeCSV } from './api/echoApi';
import { parseAndValidate } from './utils/csvParser';
import './styles/main.css';

export default function App() {
  const [apiKey, setApiKey] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [status, setStatus] = useState('idle');       // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [activeTab, setActiveTab] = useState('upload'); // upload | analysis | report
  const [result, setResult] = useState(null);
  const [csvText, setCsvText] = useState('');

  async function handleAnalyze(text) {
    const parsed = parseAndValidate(text);
    if (!parsed.valid) {
      setStatus('error');
      setErrorMsg(parsed.error);
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      const analysis = await analyzeCSV(text, apiKey);
      setResult(analysis);
      setStatus('success');
      setActiveTab('analysis');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message);
    }
  }

  const tabs = [
    { id: 'upload', label: 'Upload Data' },
    { id: 'analysis', label: 'Analysis', disabled: status !== 'success' },
    { id: 'report', label: 'Legal Report', disabled: status !== 'success' },
  ];

  return (
    <div className="app">
      <Header onSettingsClick={() => setShowSettings(s => !s)} />

      {showSettings && (
        <SettingsPanel
          apiKey={apiKey}
          setApiKey={setApiKey}
          onClose={() => setShowSettings(false)}
        />
      )}

      <div className="tab-bar">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''} ${tab.disabled ? 'disabled' : ''}`}
            onClick={() => !tab.disabled && setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <main className="main-content">
        {activeTab === 'upload' && (
          <UploadPanel
            csvText={csvText}
            setCsvText={setCsvText}
            onAnalyze={handleAnalyze}
            status={status}
            errorMsg={errorMsg}
          />
        )}
        {activeTab === 'analysis' && result && <AnalysisPanel result={result} />}
        {activeTab === 'report' && result && <ReportPanel result={result} />}
      </main>
    </div>
  );
}
