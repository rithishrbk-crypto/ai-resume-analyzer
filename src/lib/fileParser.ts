import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';
import type { ParsedFile } from '@/types';
import { ACCEPTED_TYPES, MAX_FILE_SIZE_MB } from '@/lib/fileConstants';
import { FileParseError } from '@/lib/fileParseError';

// Vite-friendly worker setup for pdfjs-dist
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

export { ACCEPTED_TYPES, MAX_FILE_SIZE_MB, FileParseError };

function validateFile(file: File) {
  const nameLower = file.name.toLowerCase();
  const isValidType = ACCEPTED_TYPES.some((ext) => nameLower.endsWith(ext));
  if (!isValidType) {
    throw new FileParseError('Only PDF or DOCX files are supported.');
  }
  const sizeMb = file.size / (1024 * 1024);
  if (sizeMb > MAX_FILE_SIZE_MB) {
    throw new FileParseError(`File is too large. Max size is ${MAX_FILE_SIZE_MB}MB.`);
  }
  if (file.size === 0) {
    throw new FileParseError('This file appears to be empty.');
  }
}

async function extractPdfText(arrayBuffer: ArrayBuffer): Promise<string> {
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;
  const pageTexts: string[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    let lastY: number | null = null;
    let currentLine = '';
    const lines: string[] = [];

    for (const item of content.items as any[]) {
      if (!('str' in item)) continue;
      const y = item.transform?.[5] ?? null;

      if (lastY !== null && y !== null && Math.abs(y - lastY) > 2) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        currentLine = '';
      }
      currentLine += item.str + ' ';
      lastY = y;
    }
    if (currentLine.trim()) lines.push(currentLine.trim());

    pageTexts.push(lines.join('\n'));
  }

  return pageTexts.join('\n\n');
}

async function extractDocxText(arrayBuffer: ArrayBuffer): Promise<string> {
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

export async function parseResumeFile(file: File): Promise<ParsedFile> {
  validateFile(file);
  const arrayBuffer = await file.arrayBuffer();
  const nameLower = file.name.toLowerCase();

  let text: string;
  let fileType: 'pdf' | 'docx';

  try {
    if (nameLower.endsWith('.pdf')) {
      fileType = 'pdf';
      text = await extractPdfText(arrayBuffer);
    } else {
      fileType = 'docx';
      text = await extractDocxText(arrayBuffer);
    }
  } catch (err) {
    throw new FileParseError(
      'We could not read this file. It may be corrupted, scanned as an image, or password-protected.'
    );
  }

  const cleaned = text
    .replace(/[^\S\n]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .split('\n')
    .map((line) => line.trim())
    .join('\n')
    .trim();

  if (cleaned.length < 50) {
    throw new FileParseError(
      'This document has too little readable text. If it is a scanned image, try uploading a text-based export instead.'
    );
  }

  return { fileName: file.name, text: cleaned, fileType };
}
