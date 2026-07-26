import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScanLine, AlertCircle } from 'lucide-react';
import ResumeDropzone from '@/components/upload/ResumeDropzone';
import JobDescriptionInput from '@/components/upload/JobDescriptionInput';
import AnalysisResults from '@/components/analysis/AnalysisResults';
import Loader from '@/components/ui/Loader';
import Button from '@/components/ui/Button';
import { useResumeAnalysis } from '@/hooks/useResumeAnalysis';

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const { status, error, fileName, resumeText, analysis, jobMatch, interviewQuestions, runAnalysis, reset } =
    useResumeAnalysis();

  const handleAnalyze = async () => {
    if (!file) {
      setValidationError('Please upload a resume file first.');
      return;
    }
    setValidationError(null);
    await runAnalysis(file, jobDescription);
  };

  const handleRestart = () => {
    setFile(null);
    setJobDescription('');
    setValidationError(null);
    reset();
  };

  if (status === 'done' && analysis && fileName && resumeText) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-16">
        <AnalysisResults
          fileName={fileName}
          resumeText={resumeText}
          analysis={analysis}
          jobMatch={jobMatch}
          interviewQuestions={interviewQuestions}
          onRestart={handleRestart}
        />
      </div>
    );
  }

  if (status === 'parsing' || status === 'analyzing') {
    return (
      <div className="max-w-2xl mx-auto px-6">
        <Loader
          title={status === 'parsing' ? 'Reading your resume…' : 'Running the analysis…'}
          subtitle={
            status === 'parsing'
              ? 'Extracting text from your document'
              : 'Scoring sections and comparing keywords'
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-mono text-cyan-300 mb-5">
          <ScanLine size={14} />
          Step 1 of 1
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Scan your resume</h1>
        <p className="text-slate-400 mt-3">
          Upload your resume and, optionally, a job description to compare against.
        </p>
      </motion.div>

      <div className="space-y-6">
        <ResumeDropzone
          file={file}
          onFileSelected={(f) => {
            setFile(f);
            setValidationError(null);
          }}
          onClear={() => setFile(null)}
          error={validationError}
        />

        <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />

        <AnimatePresence>
          {status === 'error' && error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-start gap-2 text-sm text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3"
            >
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <Button variant="primary" className="w-full" onClick={handleAnalyze}>
          Analyze resume
        </Button>
      </div>
    </div>
  );
}
