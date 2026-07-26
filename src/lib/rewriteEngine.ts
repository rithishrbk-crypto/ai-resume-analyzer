import { ACTION_VERBS, WEAK_PHRASES } from '@/data/dictionaries';

export interface LineAnalysis {
  isBullet: boolean;
  status: 'strong' | 'needs-work' | 'neutral';
  issues: string[];
  suggestion: string | null;
}

const MIN_BULLET_LENGTH = 25;

// Context -> verb mapping so suggestions feel relevant rather than random.
const CONTEXT_VERB_MAP: Array<[RegExp, string]> = [
  [/\bteam\b|\bstaff\b|\breports?\b|\bdirect(ed|s)?\b/i, 'led'],
  [/\bcost|\bbudget|\bexpense|\bspend/i, 'reduced'],
  [/\brevenue|\bsales|\bgrowth\b/i, 'accelerated'],
  [/\bprocess|\bworkflow|\bpipeline/i, 'streamlined'],
  [/\bbug|\bissue|\berror|\bincident/i, 'resolved'],
  [/\blaunch|\brelease|\bship(ped)?/i, 'launched'],
  [/\bdesign|\barchitect/i, 'architected'],
  [/\bdata|\banalysis|\breport(ed|s|ing)?/i, 'analyzed'],
  [/\btrain|\bmentor|\bcoach/i, 'mentored'],
  [/\bautomat/i, 'automated'],
  [/\bmigrat|\brebuilt|\brefactor/i, 'engineered'],
];

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function pickVerb(text: string): string {
  for (const [pattern, verb] of CONTEXT_VERB_MAP) {
    if (pattern.test(text)) return verb;
  }
  return ACTION_VERBS[hashString(text) % ACTION_VERBS.length];
}

function capitalizeFirst(s: string): string {
  return s.length ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

function detectWeakPhrase(line: string): string | null {
  const lower = line.toLowerCase();
  for (const phrase of WEAK_PHRASES) {
    if (lower.startsWith(phrase) || lower.includes(` ${phrase}`)) return phrase;
  }
  return null;
}

function hasActionVerbStart(line: string): boolean {
  const firstWord = line
    .replace(/^[•▪◦●·‣∙-]\s*/, '')
    .trim()
    .split(/\s+/)[0]
    ?.toLowerCase()
    .replace(/[^a-z]/g, '');
  return ACTION_VERBS.some((v) => v.toLowerCase() === firstWord);
}

function hasNumber(line: string): boolean {
  return /\d/.test(line);
}

/** Pure, deterministic per-line analysis: same input always yields the same suggestion. */
export function analyzeLine(rawLine: string): LineAnalysis {
  const text = rawLine.trim();
  const isBullet = /^[•▪◦●·‣∙-]/.test(text) || text.length >= MIN_BULLET_LENGTH;

  if (!isBullet || text.length < 8) {
    return { isBullet: false, status: 'neutral', issues: [], suggestion: null };
  }

  const issues: string[] = [];
  const weakPhrase = detectWeakPhrase(text);
  const hasVerb = hasActionVerbStart(text);
  const hasMetric = hasNumber(text);

  if (weakPhrase) issues.push(`Starts with a passive phrase ("${weakPhrase}")`);
  else if (!hasVerb) issues.push('Does not open with a strong action verb');
  if (!hasMetric) issues.push('No quantifiable metric (%, number, timeframe)');

  if (issues.length === 0) {
    return { isBullet: true, status: 'strong', issues: [], suggestion: null };
  }

  const bulletMarkerMatch = text.match(/^[•▪◦●·‣∙-]\s*/);
  const marker = bulletMarkerMatch ? bulletMarkerMatch[0] : '';
  let body = text.slice(marker.length);

  if (weakPhrase) {
    const re = new RegExp(`^(${weakPhrase})\\s*`, 'i');
    body = body.replace(re, '');
    body = capitalizeFirst(`${pickVerb(body)} ${body}`);
  } else if (!hasVerb) {
    body = capitalizeFirst(`${pickVerb(body)} ${body.charAt(0).toLowerCase()}${body.slice(1)}`);
  }

  if (!hasMetric) {
    body = body.replace(/[.\s]*$/, '') + ', boosting [metric] by [X]%.';
  }

  return {
    isBullet: true,
    status: 'needs-work',
    issues,
    suggestion: marker + body,
  };
}

export function splitIntoLines(fullText: string): string[] {
  return fullText.split('\n');
}
