import MetricsRow    from './MetricsRow';
import NarrativeCard  from './NarrativeCard';
import FaultChart     from './FaultChart';
import TimelineChart  from './TimelineChart';
import TamperAlert    from './TamperAlert';

export default function AnalysisPanel({ result }) {
  return (
    <div className="analysis-panel">
      <MetricsRow   result={result} />
      <NarrativeCard result={result} />
      <FaultChart   result={result} />
      <TimelineChart result={result} />
      <TamperAlert  result={result} />
    </div>
  );
}
