import { jsPDF } from 'jspdf';
import type { ResumeAnalysis, JobMatchResult, InterviewQuestion } from '@/types';

const MARGIN = 44;
const PAGE_WIDTH = 595.28; // A4 pt
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;

function newDoc() {
  return new jsPDF({ unit: 'pt', format: 'a4' });
}

function ensureSpace(doc: jsPDF, y: number, needed = 60): number {
  const pageHeight = doc.internal.pageSize.getHeight();
  if (y + needed > pageHeight - MARGIN) {
    doc.addPage();
    return MARGIN;
  }
  return y;
}

function drawHeading(doc: jsPDF, text: string, y: number): number {
  y = ensureSpace(doc, y, 40);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(20, 20, 30);
  doc.text(text, MARGIN, y);
  doc.setDrawColor(99, 102, 241);
  doc.setLineWidth(1.5);
  doc.line(MARGIN, y + 6, MARGIN + 60, y + 6);
  return y + 28;
}

function drawSubheading(doc: jsPDF, text: string, y: number): number {
  y = ensureSpace(doc, y, 26);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(40, 40, 55);
  doc.text(text, MARGIN, y);
  return y + 18;
}

function drawParagraph(doc: jsPDF, text: string, y: number, fontSize = 10.5): number {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(fontSize);
  doc.setTextColor(70, 70, 85);
  const lines = doc.splitTextToSize(text, CONTENT_WIDTH);
  for (const line of lines) {
    y = ensureSpace(doc, y, 16);
    doc.text(line, MARGIN, y);
    y += 15;
  }
  return y + 4;
}

function drawBulletList(doc: jsPDF, items: string[], y: number): number {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(70, 70, 85);
  for (const item of items) {
    const lines = doc.splitTextToSize(`•  ${item}`, CONTENT_WIDTH - 10);
    for (const line of lines) {
      y = ensureSpace(doc, y, 16);
      doc.text(line, MARGIN + 6, y);
      y += 15;
    }
  }
  return y + 6;
}

function drawScoreRow(doc: jsPDF, label: string, score: number, y: number): number {
  y = ensureSpace(doc, y, 20);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(50, 50, 65);
  doc.text(label, MARGIN, y);

  const barX = MARGIN + 160;
  const barWidth = CONTENT_WIDTH - 200;
  const barHeight = 8;

  doc.setFillColor(230, 230, 240);
  doc.roundedRect(barX, y - 8, barWidth, barHeight, 3, 3, 'F');

  const filled = Math.max(6, (score / 100) * barWidth);
  const color =
    score >= 75 ? [16, 185, 129] : score >= 50 ? [245, 158, 11] : [244, 63, 94];
  doc.setFillColor(color[0], color[1], color[2]);
  doc.roundedRect(barX, y - 8, filled, barHeight, 3, 3, 'F');

  doc.setFont('helvetica', 'bold');
  doc.text(`${score}`, barX + barWidth + 12, y);

  return y + 20;
}

export function generatePdfReport(params: {
  fileName: string;
  analysis: ResumeAnalysis;
  jobMatch: JobMatchResult | null;
  interviewQuestions: InterviewQuestion[];
}): void {
  const { fileName, analysis, jobMatch, interviewQuestions } = params;
  const doc = newDoc();
  let y = MARGIN;

  // Title block
  doc.setFillColor(10, 13, 22);
  doc.rect(0, 0, PAGE_WIDTH, 90, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text('Scanline Resume Report', MARGIN, 45);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(180, 190, 220);
  doc.text(`${fileName}  ·  Generated ${new Date().toLocaleDateString()}`, MARGIN, 65);

  y = 120;

  // ATS score
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(34);
  doc.setTextColor(20, 20, 30);
  doc.text(`${analysis.atsScore}`, MARGIN, y);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(90, 90, 105);
  doc.text('/ 100 ATS Score', MARGIN + 60, y);
  y += 30;

  y = drawHeading(doc, 'Section Scores', y);
  for (const section of analysis.sections) {
    y = drawScoreRow(doc, section.label, section.score, y);
  }
  y += 10;

  y = drawHeading(doc, 'Strengths', y);
  y = drawBulletList(doc, analysis.strengths, y);

  y = drawHeading(doc, 'Areas to Improve', y);
  y = drawBulletList(doc, analysis.weaknesses, y);

  y = drawHeading(doc, 'Suggestions by Section', y);
  for (const section of analysis.sections) {
    y = drawSubheading(doc, section.label, y);
    y = drawBulletList(doc, section.suggestions, y);
  }

  if (jobMatch) {
    y = drawHeading(doc, 'Job Description Match', y);
    y = drawParagraph(doc, `Match score: ${jobMatch.matchPercent}%`, y, 12);
    y = drawSubheading(doc, 'Missing Skills', y);
    y = drawBulletList(
      doc,
      jobMatch.missingSkills.length ? jobMatch.missingSkills : ['None detected'],
      y
    );
    y = drawSubheading(doc, 'Missing Keywords', y);
    y = drawBulletList(
      doc,
      jobMatch.missingKeywords.length ? jobMatch.missingKeywords : ['None detected'],
      y
    );
  }

  if (interviewQuestions.length) {
    y = drawHeading(doc, 'Personalized Interview Prep', y);
    interviewQuestions.forEach((q, i) => {
      y = drawSubheading(doc, `${i + 1}. [${q.category}] ${q.question}`, y);
      y = drawParagraph(doc, `Tip: ${q.tip}`, y, 9.5);
    });
  }

  doc.save(`${fileName.replace(/\.[^/.]+$/, '')}-scanline-report.pdf`);
}
