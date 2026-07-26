# Scanline — AI Resume Analyzer

A premium, dark-themed resume analyzer built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. Upload a PDF or DOCX resume, optionally paste a job description, and get an ATS score, section-by-section breakdown, keyword/skill gap analysis, and personalized interview questions — all downloadable as a PDF report. Everything runs client-side; history is stored in `localStorage`.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    layout/       Navbar, Footer, page transition wrapper
    landing/       Hero, Features, CTA sections
    upload/         Resume dropzone, job description input
    analysis/       Score circle, section cards, keyword comparison,
                    interview questions, composed results view
    history/        History list cards
    ui/             Reusable primitives (GlassCard, Button, ProgressBar, Loader)
  pages/            LandingPage, UploadPage, ResultsPage, HistoryPage
  lib/
    fileParser.ts    PDF/DOCX text extraction (pdf.js + mammoth)
    analyzer.ts       Heuristic ATS scoring, JD matching, interview Q generation
    pdfReport.ts      jsPDF report export
    storage.ts        localStorage history persistence
  hooks/
    useResumeAnalysis.ts   Orchestrates parse -> analyze -> save
    useLocalStorage.ts
  data/
    dictionaries.ts   Skill/keyword libraries, action verbs, question bank
  types/index.ts      Shared TypeScript types
```

## How the analysis works

There is no backend and no API key required — analysis runs entirely in the browser using a deterministic scoring engine (`src/lib/analyzer.ts`):

- **Formatting** — length, bullet usage, section headers, contact info presence
- **Grammar** — passive-phrase detection, repeated words, sentence variety
- **Skills** — coverage against a ~150-term skill library across languages, frameworks, cloud, data, PM, and soft skills
- **Experience** — action-verb usage, quantified achievements, date ranges
- **Education** — section presence, degree keyword detection
- **Projects** — section presence, technology density
- **Keywords** — vocabulary diversity relative to a job description (when provided)

If you want to swap this for a live LLM call, `analyzeResume()`, `compareWithJobDescription()`, and `generateInterviewQuestions()` in `src/lib/analyzer.ts` are the three functions to replace — their input/output shapes (`ResumeAnalysis`, `JobMatchResult`, `InterviewQuestion[]`) are already what the UI consumes, so no component changes would be needed.

## Notes

- Max upload size: 8MB. Accepted formats: `.pdf`, `.docx`.
- Scanned/image-only PDFs won't extract text — a text-based export is required.
- History is capped at 25 entries in `localStorage`.
