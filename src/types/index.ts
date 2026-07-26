export type SectionKey =
  | 'formatting'
  | 'grammar'
  | 'skills'
  | 'experience'
  | 'education'
  | 'projects'
  | 'keywords';

export interface SectionScore {
  key: SectionKey;
  label: string;
  score: number; // 0-100
  summary: string;
  suggestions: string[];
}

export interface ResumeAnalysis {
  atsScore: number; // 0-100
  sections: SectionScore[];
  strengths: string[];
  weaknesses: string[];
  wordCount: number;
  detectedSkills: string[];
  detectedKeywords: string[];
}

export interface JobMatchResult {
  matchPercent: number;
  missingKeywords: string[];
  missingSkills: string[];
  matchedKeywords: string[];
  strengths: string[];
  weaknesses: string[];
}

export interface InterviewQuestion {
  id: string;
  category: 'behavioral' | 'technical' | 'situational' | 'role-specific';
  question: string;
  tip: string;
}

export interface HistoryEntry {
  id: string;
  fileName: string;
  createdAt: string;
  atsScore: number;
  matchPercent: number | null;
  analysis: ResumeAnalysis;
  jobMatch: JobMatchResult | null;
  interviewQuestions: InterviewQuestion[];
  resumeText: string;
}

export interface ParsedFile {
  fileName: string;
  text: string;
  fileType: 'pdf' | 'docx';
}

export type UploadStatus = 'idle' | 'parsing' | 'analyzing' | 'done' | 'error';
