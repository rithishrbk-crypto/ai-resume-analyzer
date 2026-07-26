import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, RotateCcw, Wrench, LayoutDashboard } from 'lucide-react';
import type { ResumeAnalysis, JobMatchResult, InterviewQuestion } from '@/types';
import ScoreCircle from '@/components/analysis/ScoreCircle';
import SectionScoreCard from '@/components/analysis/SectionScoreCard';
import SuggestionsList from '@/components/analysis/SuggestionsList';
import KeywordComparison from '@/components/analysis/KeywordComparison';
import InterviewQuestionsView from '@/components/analysis/InterviewQuestions';
import Button from '@/components/ui/Button';
import FixModeEditor from '@/components/fixmode/FixModeEditor';

interface AnalysisResultsProps {
  fileName: string;
  resumeText: string;
  analysis: ResumeAnalysis;
  jobMatch: JobMatchResult | null;
  interviewQuestions: InterviewQuestion[];
  onRestart: () => void;
}

export default function AnalysisResults({
  fileName,
  resumeText,
  analysis,
  jobMatch,
  interviewQuestions,
  onRestart,
}: AnalysisResultsProps) {
  const [tab, setTab] = useState<'overview' | 'fix'>('overview');

  return (
    <div className="space-y-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 flex flex-col md:flex-row items-center gap-8"
      >
        <ScoreCircle score={analysis.atsScore} label="ATS Score" size={168} />
        <div className="flex-1 text-center md:text-left">
          <p className="card-label mb-2">{fileName}</p>
          <h2 className="text-2xl font-display font-bold">
            {analysis.atsScore >= 75
              ? 'Strong resume overall'
              : analysis.atsScore >= 50
              ? 'Solid foundation, room to improve'
              : 'Several key gaps to address'}
          </h2>
          <p className="text-slate-400 mt-2 text-sm max-w-lg">
            Scored across formatting, grammar, skills, experience, education, projects, and
            keyword coverage. Expand each section below for specific fixes.
          </p>
          <div className="flex flex-wrap gap-3 mt-6 justify-center md:justify-start">
            <Button
              variant="primary"
              icon={<Download size={16} />}
              onClick={async () => {
                const { generatePdfReport } = await import('@/lib/pdfReport');
                generatePdfReport({ fileName, analysis, jobMatch, interviewQuestions });
              }}
            >
              Download PDF report
            </Button>
            <Button variant="secondary" icon={<RotateCcw size={16} />} onClick={onRestart}>
              Analyze another
            </Button>
          </div>
        </div>
      </motion.div>

      <div className="flex glass rounded-full p-1 w-fit mx-auto">
        <TabButton
          active={tab === 'overview'}
          onClick={() => setTab('overview')}
          icon={<LayoutDashboard size={14} />}
          label="Overview"
        />
        <TabButton
          active={tab === 'fix'}
          onClick={() => setTab('fix')}
          icon={<Wrench size={14} />}
          label="Fix Mode"
        />
      </div>

      <AnimatePresence mode="wait">
        {tab === 'overview' ? (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-14"
          >
            <section>
              <h3 className="font-display font-semibold text-lg mb-5">Section Breakdown</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {analysis.sections.map((s, i) => (
                  <SectionScoreCard key={s.key} section={s} delay={i * 0.05} />
                ))}
              </div>
            </section>

            <section>
              <SuggestionsList strengths={analysis.strengths} weaknesses={analysis.weaknesses} />
            </section>

            {jobMatch && (
              <section>
                <KeywordComparison jobMatch={jobMatch} />
              </section>
            )}

            <section>
              <InterviewQuestionsView questions={interviewQuestions} />
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="fix"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-8 max-w-lg mx-auto">
              <h3 className="font-display font-semibold text-lg">Live Fix Mode</h3>
              <p className="text-sm text-slate-400 mt-1.5">
                Edit flagged lines directly or apply a suggested rewrite — your ATS score updates
                in real time as you go.
              </p>
            </div>
            <FixModeEditor initialText={resumeText} baselineScore={analysis.atsScore} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
        active ? 'text-base-950' : 'text-slate-400 hover:text-slate-200'
      }`}
    >
      {active && (
        <motion.span
          layoutId="fix-tab-bg"
          className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
      <span className="relative flex items-center gap-1.5">
        {icon}
        {label}
      </span>
    </button>
  );
}
