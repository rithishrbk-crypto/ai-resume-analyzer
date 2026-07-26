export const SKILL_LIBRARY: string[] = [
  // Languages
  'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'go', 'golang', 'rust', 'ruby',
  'php', 'kotlin', 'swift', 'scala', 'sql', 'r', 'matlab', 'dart', 'perl', 'bash', 'shell',
  // Frontend
  'react', 'react.js', 'vue', 'angular', 'next.js', 'nuxt', 'svelte', 'redux', 'html', 'css',
  'sass', 'tailwind', 'tailwindcss', 'webpack', 'vite', 'jquery', 'bootstrap', 'graphql',
  // Backend
  'node.js', 'nodejs', 'express', 'django', 'flask', 'fastapi', 'spring', 'spring boot',
  '.net', 'asp.net', 'rails', 'laravel', 'nestjs', 'grpc', 'rest', 'restful api', 'microservices',
  // Data / AI
  'machine learning', 'deep learning', 'nlp', 'computer vision', 'tensorflow', 'pytorch',
  'keras', 'scikit-learn', 'pandas', 'numpy', 'data analysis', 'data science', 'llm',
  'generative ai', 'artificial intelligence', 'statistics', 'a/b testing', 'etl',
  'data engineering', 'data visualization', 'tableau', 'power bi', 'excel',
  // Cloud / DevOps
  'aws', 'azure', 'gcp', 'google cloud', 'docker', 'kubernetes', 'terraform', 'ansible',
  'jenkins', 'ci/cd', 'github actions', 'devops', 'linux', 'nginx', 'serverless',
  'cloudformation', 'sre',
  // Databases
  'mysql', 'postgresql', 'postgres', 'mongodb', 'redis', 'elasticsearch', 'dynamodb',
  'firebase', 'sqlite', 'cassandra', 'oracle', 'nosql',
  // Mobile
  'ios', 'android', 'react native', 'flutter', 'swiftui', 'xamarin',
  // PM / Design / Other
  'agile', 'scrum', 'kanban', 'jira', 'confluence', 'figma', 'sketch', 'adobe xd',
  'ui/ux', 'ux research', 'product management', 'product strategy', 'roadmapping',
  'stakeholder management', 'project management', 'wireframing', 'prototyping',
  // Soft skills
  'leadership', 'communication', 'teamwork', 'problem solving', 'critical thinking',
  'collaboration', 'time management', 'adaptability', 'mentoring', 'negotiation',
  'presentation', 'public speaking', 'cross-functional', 'strategic planning',
  // Testing / QA
  'unit testing', 'jest', 'cypress', 'selenium', 'test automation', 'qa', 'tdd', 'bdd',
  // Security
  'cybersecurity', 'penetration testing', 'owasp', 'encryption', 'iam', 'compliance',
  // Marketing / Sales / Business
  'seo', 'sem', 'content marketing', 'email marketing', 'crm', 'salesforce', 'hubspot',
  'digital marketing', 'social media marketing', 'copywriting', 'brand strategy',
  'financial modeling', 'forecasting', 'budgeting', 'accounting', 'gaap',
];

export const ACTION_VERBS: string[] = [
  'achieved', 'accelerated', 'built', 'led', 'launched', 'designed', 'architected',
  'implemented', 'optimized', 'automated', 'reduced', 'increased', 'improved', 'delivered',
  'managed', 'directed', 'spearheaded', 'streamlined', 'developed', 'engineered',
  'coordinated', 'negotiated', 'analyzed', 'scaled', 'mentored', 'championed', 'drove',
  'transformed', 'established', 'pioneered', 'orchestrated', 'executed', 'generated',
  'created', 'devised', 'formulated', 'restructured', 'resolved', 'exceeded',
];

export const WEAK_PHRASES: string[] = [
  'responsible for', 'worked on', 'helped with', 'duties included', 'in charge of',
  'tasked with', 'involved in', 'assisted with',
];

export const SECTION_HEADER_PATTERNS: Record<string, RegExp> = {
  experience: /\b(work experience|professional experience|experience|employment history)\b/i,
  education: /\b(education|academic background|qualifications)\b/i,
  skills: /\b(skills|technical skills|core competencies|proficiencies)\b/i,
  projects: /\b(projects|personal projects|key projects)\b/i,
  summary: /\b(summary|objective|profile|about me)\b/i,
  contact: /\b(contact|email|phone|linkedin)\b/i,
  certifications: /\b(certifications?|licenses?)\b/i,
};

export const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with',
  'by', 'from', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has',
  'had', 'do', 'does', 'did', 'will', 'would', 'should', 'could', 'can', 'this', 'that',
  'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'my', 'your', 'our',
  'their', 'its', 'not', 'no', 'so', 'if', 'than', 'then', 'about', 'into', 'through',
  'during', 'before', 'after', 'above', 'below', 'up', 'down', 'out', 'off', 'over',
  'under', 'again', 'further', 'once', 'here', 'there', 'when', 'where', 'why', 'how',
  'all', 'any', 'both', 'each', 'few', 'more', 'most', 'other', 'some', 'such', 'only',
  'own', 'same', 'too', 'very', 'just', 'also', 'etc',
]);

export const INTERVIEW_QUESTION_BANK: Array<{
  category: 'behavioral' | 'technical' | 'situational' | 'role-specific';
  template: string;
  tip: string;
}> = [
  {
    category: 'behavioral',
    template: 'Tell me about a time you had to {verb} something under a tight deadline.',
    tip: 'Use the STAR method: Situation, Task, Action, Result. Keep the result quantifiable.',
  },
  {
    category: 'behavioral',
    template: 'Describe a conflict you had with a teammate and how you resolved it.',
    tip: 'Focus on the resolution and what you learned, not on assigning blame.',
  },
  {
    category: 'behavioral',
    template: 'What is an achievement from your time at {company} that you are most proud of?',
    tip: 'Pick the story that ties most directly to the role you are interviewing for.',
  },
  {
    category: 'technical',
    template: 'Walk me through how you used {skill} in a recent project.',
    tip: 'Explain the "why" behind your technical choices, not just the "what".',
  },
  {
    category: 'technical',
    template: 'How would you approach debugging a production issue involving {skill}?',
    tip: 'Structure your answer: reproduce, isolate, hypothesize, verify, document.',
  },
  {
    category: 'situational',
    template: 'If two stakeholders disagreed on priorities for a project, how would you handle it?',
    tip: 'Show that you can gather data, facilitate discussion, and drive a decision.',
  },
  {
    category: 'situational',
    template: 'How would you prioritize your work if given three urgent tasks at once?',
    tip: 'Mention a clear framework you use, like impact vs. effort or urgency vs. importance.',
  },
  {
    category: 'role-specific',
    template: 'This role requires strong {skill} experience — what would your first 30 days look like?',
    tip: 'Reference specifics from the job description to show you have done your homework.',
  },
  {
    category: 'role-specific',
    template: 'What interests you specifically about this position and our approach to {domain}?',
    tip: 'Connect a detail from the job description to something concrete in your background.',
  },
  {
    category: 'behavioral',
    template: 'Tell me about a time you received difficult feedback. How did you respond?',
    tip: 'Show self-awareness and a concrete change in behavior that followed.',
  },
];
