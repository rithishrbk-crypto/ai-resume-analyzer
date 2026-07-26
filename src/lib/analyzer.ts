import { v4 as uuid } from 'uuid';
import type {
  ResumeAnalysis,
  SectionScore,
  SectionKey,
  JobMatchResult,
  InterviewQuestion,
} from '@/types';
import {
  SKILL_LIBRARY,
  ACTION_VERBS,
  WEAK_PHRASES,
  SECTION_HEADER_PATTERNS,
  STOP_WORDS,
  INTERVIEW_QUESTION_BANK,
} from '@/data/dictionaries';

// ---------- low level helpers ----------

function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z][a-z+.#-]*/g) || []).filter((w) => w.length > 1);
}

function clamp(n: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function countMatches(text: string, phrases: string[]): string[] {
  const lower = text.toLowerCase();
  const found = new Set<string>();
  for (const phrase of phrases) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:[^a-z0-9]|$)`, 'i');
    if (re.test(lower)) found.add(phrase);
  }
  return Array.from(found);
}

function extractTopKeywords(text: string, topN = 25): string[] {
  const tokens = tokenize(text).filter((t) => !STOP_WORDS.has(t) && t.length > 2);
  const freq = new Map<string, number>();
  for (const t of tokens) freq.set(t, (freq.get(t) || 0) + 1);
  return Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([word]) => word);
}

function hasSection(text: string, key: keyof typeof SECTION_HEADER_PATTERNS): boolean {
  return SECTION_HEADER_PATTERNS[key].test(text);
}

function countBulletPoints(text: string): number {
  const bulletChars = text.match(/(^|\n)\s*[•▪◦●·‣∙-]\s+/g);
  return bulletChars ? bulletChars.length : 0;
}

function countNumbers(text: string): number {
  const nums = text.match(/\b\d+(\.\d+)?%?\b/g);
  return nums ? nums.length : 0;
}

// ---------- section scorers ----------

function scoreFormatting(text: string): SectionScore {
  const length = text.length;
  const bullets = countBulletPoints(text);
  const hasContact = /@/.test(text) && /\d{3}/.test(text);
  const sectionsFound = ['experience', 'education', 'skills'].filter((s) =>
    hasSection(text, s as keyof typeof SECTION_HEADER_PATTERNS)
  ).length;

  let score = 40;
  if (length > 800 && length < 6000) score += 15;
  else if (length >= 6000) score += 5;
  else score -= 10;
  score += Math.min(bullets, 15) * 2;
  score += sectionsFound * 8;
  score += hasContact ? 10 : -5;

  const suggestions: string[] = [];
  if (bullets < 5) suggestions.push('Use bullet points to break up dense paragraphs of text.');
  if (!hasContact) suggestions.push('Make sure your email and phone number are clearly listed near the top.');
  if (sectionsFound < 3) suggestions.push('Add clear section headers like "Experience", "Education", and "Skills" so ATS parsers can categorize your content.');
  if (length < 800) suggestions.push('Your resume looks thin — most reviewers expect at least 400-600 words of substantive content.');
  if (length >= 6000) suggestions.push('Your resume may be too long. Aim for 1-2 pages of tightly edited content.');
  if (suggestions.length === 0) suggestions.push('Formatting looks clean — keep using consistent fonts, spacing, and bullet styles.');

  return {
    key: 'formatting',
    label: 'Formatting',
    score: clamp(score),
    summary: sectionsFound >= 3 ? 'Well-structured with clear sections.' : 'Structure could be clearer for ATS parsers.',
    suggestions,
  };
}

function scoreGrammar(text: string): SectionScore {
  const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
  const weakPhrases = countMatches(text, WEAK_PHRASES);
  const words = tokenize(text);
  const avgWordLen = words.reduce((a, w) => a + w.length, 0) / Math.max(words.length, 1);

  // repeated consecutive words heuristic
  const repeats = (text.match(/\b(\w+)\s+\1\b/gi) || []).length;

  let score = 85;
  score -= weakPhrases.length * 6;
  score -= repeats * 8;
  if (avgWordLen < 3.5) score -= 10;
  if (sentences.length < 8) score -= 8;

  const suggestions: string[] = [];
  if (weakPhrases.length > 0) {
    suggestions.push(
      `Replace passive phrases like "${weakPhrases[0]}" with strong action verbs (e.g., "led", "built", "delivered").`
    );
  }
  if (repeats > 0) suggestions.push('Check for accidental repeated words — a few were detected.');
  suggestions.push('Read each bullet point aloud; if it does not start with an action verb, rewrite it.');
  if (suggestions.length < 2) suggestions.push('Grammar and phrasing look solid overall.');

  return {
    key: 'grammar',
    label: 'Grammar & Tone',
    score: clamp(score),
    summary: weakPhrases.length === 0 ? 'Confident, active language throughout.' : 'Some passive phrasing detected.',
    suggestions,
  };
}

function scoreSkillsSection(text: string, detectedSkills: string[]): SectionScore {
  const hasSkillsSection = hasSection(text, 'skills');
  let score = 30 + Math.min(detectedSkills.length, 18) * 3.5;
  if (hasSkillsSection) score += 10;
  score = clamp(score);

  const suggestions: string[] = [];
  if (detectedSkills.length < 6) {
    suggestions.push('List more specific tools and technologies rather than only general skills.');
  }
  if (!hasSkillsSection) {
    suggestions.push('Add a dedicated "Skills" section so ATS systems can quickly extract your competencies.');
  }
  suggestions.push('Group skills by category (e.g., Languages, Frameworks, Tools) for readability.');

  return {
    key: 'skills',
    label: 'Skills',
    score,
    summary: `${detectedSkills.length} distinct skills detected.`,
    suggestions,
  };
}

function scoreExperience(text: string): SectionScore {
  const hasExp = hasSection(text, 'experience');
  const verbsUsed = countMatches(text, ACTION_VERBS);
  const numbers = countNumbers(text);
  const dateRanges = (text.match(/\b(19|20)\d{2}\b/g) || []).length;

  let score = 35;
  if (hasExp) score += 15;
  score += Math.min(verbsUsed.length, 12) * 2.5;
  score += Math.min(numbers, 10) * 2;
  score += Math.min(dateRanges, 6) * 1.5;
  score = clamp(score);

  const suggestions: string[] = [];
  if (verbsUsed.length < 5) suggestions.push('Start more bullet points with strong action verbs like "led", "built", or "optimized".');
  if (numbers < 3) suggestions.push('Quantify your impact with numbers — percentages, revenue, time saved, team size.');
  if (!hasExp) suggestions.push('Add a clearly labeled "Experience" section with company names and dates.');
  if (suggestions.length === 0) suggestions.push('Strong use of measurable, action-driven achievements.');

  return {
    key: 'experience',
    label: 'Experience',
    score,
    summary: numbers >= 3 ? 'Achievements are backed by metrics.' : 'Needs more quantifiable results.',
    suggestions,
  };
}

function scoreEducation(text: string): SectionScore {
  const hasEdu = hasSection(text, 'education');
  const degreeWords = countMatches(text, [
    'bachelor', 'master', 'phd', 'b.sc', 'm.sc', 'mba', 'associate degree', 'diploma', 'b.tech', 'm.tech',
  ]);
  let score = 45;
  if (hasEdu) score += 25;
  score += degreeWords.length * 10;
  score = clamp(score);

  const suggestions: string[] = [];
  if (!hasEdu) suggestions.push('Add an "Education" section with degree, institution, and graduation year.');
  if (degreeWords.length === 0) suggestions.push('Spell out your degree type clearly (e.g., "Bachelor of Science").');
  suggestions.push('Include relevant coursework or honors if you are early in your career.');

  return {
    key: 'education',
    label: 'Education',
    score,
    summary: hasEdu ? 'Education section is present.' : 'Education section not clearly detected.',
    suggestions,
  };
}

function scoreProjects(text: string): SectionScore {
  const hasProj = hasSection(text, 'projects');
  const techMentions = countMatches(text, SKILL_LIBRARY).length;
  let score = 40;
  if (hasProj) score += 25;
  score += Math.min(techMentions, 10) * 2;
  score = clamp(score);

  const suggestions: string[] = [];
  if (!hasProj) suggestions.push('Add a "Projects" section, especially useful for showcasing hands-on work outside your job history.');
  suggestions.push('For each project, mention the problem, your role, the tech used, and the outcome.');
  if (suggestions.length < 2) suggestions.push('Consider linking to a live demo or GitHub repo for key projects.');

  return {
    key: 'projects',
    label: 'Projects',
    score,
    summary: hasProj ? 'Projects section detected.' : 'No dedicated projects section found.',
    suggestions,
  };
}

function scoreKeywords(detectedKeywords: string[], detectedSkills: string[]): SectionScore {
  const diversity = new Set([...detectedKeywords, ...detectedSkills]).size;
  let score = clamp(30 + diversity * 2.2);

  const suggestions: string[] = [
    'Mirror language from target job postings — many ATS tools rank resumes by keyword overlap.',
    'Avoid keyword stuffing; keep terms embedded naturally in real sentences.',
  ];
  if (diversity < 15) suggestions.unshift('Broaden your vocabulary of role-relevant terms and tools.');

  return {
    key: 'keywords',
    label: 'Keywords',
    score,
    summary: `${diversity} unique relevant terms found.`,
    suggestions,
  };
}

// ---------- main resume analysis ----------

export function analyzeResume(text: string): ResumeAnalysis {
  const detectedSkills = countMatches(text, SKILL_LIBRARY);
  const detectedKeywords = extractTopKeywords(text, 30);
  const wordCount = tokenize(text).length;

  const sections: SectionScore[] = [
    scoreFormatting(text),
    scoreGrammar(text),
    scoreSkillsSection(text, detectedSkills),
    scoreExperience(text),
    scoreEducation(text),
    scoreProjects(text),
    scoreKeywords(detectedKeywords, detectedSkills),
  ];

  const weights: Record<SectionKey, number> = {
    formatting: 0.12,
    grammar: 0.13,
    skills: 0.18,
    experience: 0.22,
    education: 0.1,
    projects: 0.1,
    keywords: 0.15,
  };

  const atsScore = clamp(
    sections.reduce((sum, s) => sum + s.score * weights[s.key], 0)
  );

  const ranked = [...sections].sort((a, b) => b.score - a.score);
  const strengths = ranked.slice(0, 3).map((s) => `${s.label}: ${s.summary}`);
  const weaknesses = ranked
    .slice(-3)
    .reverse()
    .map((s) => `${s.label}: ${s.suggestions[0]}`);

  return {
    atsScore,
    sections,
    strengths,
    weaknesses,
    wordCount,
    detectedSkills,
    detectedKeywords,
  };
}

// ---------- job description comparison ----------

export function compareWithJobDescription(
  resumeText: string,
  jdText: string,
  analysis: ResumeAnalysis
): JobMatchResult {
  const jdSkills = countMatches(jdText, SKILL_LIBRARY);
  const jdKeywords = extractTopKeywords(jdText, 35);

  const resumeSkillSet = new Set(analysis.detectedSkills);
  const resumeKeywordSet = new Set([
    ...analysis.detectedKeywords,
    ...tokenize(resumeText),
  ]);

  const missingSkills = jdSkills.filter((s) => !resumeSkillSet.has(s));
  const matchedSkills = jdSkills.filter((s) => resumeSkillSet.has(s));

  const missingKeywords = jdKeywords.filter((k) => !resumeKeywordSet.has(k)).slice(0, 15);
  const matchedKeywords = jdKeywords.filter((k) => resumeKeywordSet.has(k));

  const skillCoverage = jdSkills.length > 0 ? matchedSkills.length / jdSkills.length : 0.7;
  const keywordCoverage = jdKeywords.length > 0 ? matchedKeywords.length / jdKeywords.length : 0.7;

  const matchPercent = clamp((skillCoverage * 0.6 + keywordCoverage * 0.4) * 100);

  const strengths: string[] = [];
  const weaknesses: string[] = [];

  if (matchedSkills.length > 0) {
    strengths.push(`Strong overlap on ${matchedSkills.length} key skill${matchedSkills.length === 1 ? '' : 's'}: ${matchedSkills.slice(0, 5).join(', ')}.`);
  }
  if (matchPercent >= 70) strengths.push('Overall alignment with this role is strong.');
  if (analysis.atsScore >= 75) strengths.push('Resume quality is high, which strengthens your candidacy for this role.');
  if (strengths.length === 0) strengths.push('Some foundational overlap exists — tailoring could improve alignment quickly.');

  if (missingSkills.length > 0) {
    weaknesses.push(`Missing ${missingSkills.length} skill${missingSkills.length === 1 ? '' : 's'} mentioned in the job description: ${missingSkills.slice(0, 5).join(', ')}.`);
  }
  if (matchPercent < 50) weaknesses.push('Overall match is low — consider tailoring your resume specifically to this posting.');
  if (missingKeywords.length > 5) weaknesses.push('Several important terms from the job description are absent from your resume.');
  if (weaknesses.length === 0) weaknesses.push('No major gaps detected — minor tailoring could still help.');

  return {
    matchPercent,
    missingKeywords,
    missingSkills,
    matchedKeywords,
    strengths,
    weaknesses,
  };
}

// ---------- interview questions ----------

export function generateInterviewQuestions(
  analysis: ResumeAnalysis,
  jobMatch: JobMatchResult | null
): InterviewQuestion[] {
  const skillPool = analysis.detectedSkills.length ? analysis.detectedSkills : ['your core tools'];
  const skills = skillPool.slice(0, 8);
  const verbs = ACTION_VERBS.slice(0, 8);
  const domain = jobMatch?.missingKeywords[0] || jobMatch?.matchedKeywords[0] || 'this field';

  const shuffledBank = [...INTERVIEW_QUESTION_BANK].sort(() => Math.random() - 0.5);
  const questions: InterviewQuestion[] = [];

  shuffledBank.forEach((item, i) => {
    const skill = skills[i % skills.length];
    const verb = verbs[i % verbs.length];
    const question = item.template
      .replace('{skill}', skill)
      .replace('{verb}', verb)
      .replace('{company}', 'your most recent role')
      .replace('{domain}', domain);
    questions.push({
      id: uuid(),
      category: item.category,
      question,
      tip: item.tip,
    });
  });

  return questions.slice(0, 8);
}
