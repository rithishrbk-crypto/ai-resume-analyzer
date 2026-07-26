import { useLocation, useNavigate } from 'react-router-dom';
import type { HistoryEntry } from '@/types';
import AnalysisResults from '@/components/analysis/AnalysisResults';
import Button from '@/components/ui/Button';

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const entry = (location.state as { entry?: HistoryEntry } | null)?.entry;

  if (!entry) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <h1 className="text-2xl font-display font-bold mb-3">No analysis selected</h1>
        <p className="text-slate-400 mb-8">
          Choose an entry from your history, or run a new scan.
        </p>
        <Button variant="primary" onClick={() => navigate('/upload')}>
          Go to analyzer
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <AnalysisResults
        fileName={entry.fileName}
        resumeText={entry.resumeText}
        analysis={entry.analysis}
        jobMatch={entry.jobMatch}
        interviewQuestions={entry.interviewQuestions}
        onRestart={() => navigate('/upload')}
      />
    </div>
  );
}
