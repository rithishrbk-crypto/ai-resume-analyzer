import { useCallback, useState } from 'react';
import { v4 as uuid } from 'uuid';
import { FileParseError } from '@/lib/fileParseError';
import { analyzeResume, compareWithJobDescription, generateInterviewQuestions } from '@/lib/analyzer';
import { saveHistoryEntry } from '@/lib/storage';
import type {
  UploadStatus,
  ResumeAnalysis,
  JobMatchResult,
  InterviewQuestion,
  HistoryEntry,
} from '@/types';

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

interface AnalysisState {
  status: UploadStatus;
  error: string | null;
  fileName: string | null;
  resumeText: string | null;
  analysis: ResumeAnalysis | null;
  jobMatch: JobMatchResult | null;
  interviewQuestions: InterviewQuestion[];
}

const initialState: AnalysisState = {
  status: 'idle',
  error: null,
  fileName: null,
  resumeText: null,
  analysis: null,
  jobMatch: null,
  interviewQuestions: [],
};

export function useResumeAnalysis() {
  const [state, setState] = useState<AnalysisState>(initialState);

  const runAnalysis = useCallback(async (file: File, jobDescription: string) => {
    setState({ ...initialState, status: 'parsing' });
    try {
      const { parseResumeFile } = await import('@/lib/fileParser');
      const parsed = await parseResumeFile(file);
      await wait(500);

      setState((prev) => ({ ...prev, status: 'analyzing', fileName: parsed.fileName, resumeText: parsed.text }));
      await wait(900);

      const analysis = analyzeResume(parsed.text);
      const jobMatch = jobDescription.trim().length > 40
        ? compareWithJobDescription(parsed.text, jobDescription, analysis)
        : null;
      const interviewQuestions = generateInterviewQuestions(analysis, jobMatch);

      await wait(400);

      const entry: HistoryEntry = {
        id: uuid(),
        fileName: parsed.fileName,
        createdAt: new Date().toISOString(),
        atsScore: analysis.atsScore,
        matchPercent: jobMatch?.matchPercent ?? null,
        analysis,
        jobMatch,
        interviewQuestions,
        resumeText: parsed.text,
      };
      saveHistoryEntry(entry);

      setState({
        status: 'done',
        error: null,
        fileName: parsed.fileName,
        resumeText: parsed.text,
        analysis,
        jobMatch,
        interviewQuestions,
      });

      return entry;
    } catch (err) {
      const message =
        err instanceof FileParseError
          ? err.message
          : 'Something went wrong while analyzing your resume. Please try again.';
      setState({ ...initialState, status: 'error', error: message });
      return null;
    }
  }, []);

  const reset = useCallback(() => setState(initialState), []);

  return { ...state, runAnalysis, reset };
}
