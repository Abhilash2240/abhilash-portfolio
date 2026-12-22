export const PROFILE = {
  name: 'Gundelli Abhilash',
  initials: 'GA',
  role: 'Backend & AI/ML Developer',
  location: 'Warangal, Telangana, India',
  shortLocation: 'Warangal, India',
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'SR University',
    period: '2023–2027',
    cgpa: '9.1 / 10',
  },
  about:
    'Computer Science undergraduate (class of 2027) who builds Python backend, AI/ML and automation projects, with a strong foundation in DSA, OOP, SQL, REST APIs and applied machine learning.',
  foundations: ['DSA', 'OOP', 'SQL', 'REST APIs', 'Applied ML'],
  email: 'abhilashgundelli830@gmail.com',
  github: 'https://github.com/Abhilash2240',
  linkedin: 'https://www.linkedin.com/in/gundelli-abhilash-81427b343/',
  leetcode: 'https://leetcode.com/u/Abhigundelli/',
  photoSources: [
    '/photo.jpg',
    'https://drive.google.com/thumbnail?id=1G9B2RV7JtsUp8hn03csLsbfzUWBJb0Fg&sz=w600',
  ],
  resumePath: '/resume.pdf',
  resumeFilename: 'Gundelli_Abhilash_Resume.pdf',
} as const;

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: PROFILE.github, handle: '@Abhilash2240' },
  { label: 'LinkedIn', href: PROFILE.linkedin, handle: 'gundelli-abhilash' },
  { label: 'LeetCode', href: PROFILE.leetcode, handle: 'Abhigundelli' },
] as const;

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    description: 'Core programming & querying',
    items: ['Python', 'Java', 'SQL', 'JavaScript'],
  },
  {
    category: 'Backend',
    description: 'APIs, services & relational stores',
    items: ['FastAPI', 'REST APIs', 'Node.js', 'SQLite', 'PostgreSQL'],
  },
  {
    category: 'AI / ML',
    description: 'Applied ML, retrieval & agent systems',
    items: ['Machine Learning', 'RAG', 'Sentence-BERT', 'AI Agents', 'Gemini API', 'OpenRouter'],
  },
  {
    category: 'Tools',
    description: 'Version control, testing & cloud',
    items: ['Git', 'GitHub', 'Docker', 'Pytest', 'Playwright', 'AWS', 'Azure'],
  },
];

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  badge?: string;
  description: string;
  stack: string[];
  codeUrl: string;
  liveUrl?: string;
  highlights: string[];
  metrics?: ProjectMetric[];
  diagramSteps: { label: string; detail: string; accent?: boolean }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'repocontinuum',
    index: '01',
    name: 'RepoContinuum',
    tagline: 'Repository-aware AI agent framework',
    description:
      'Multi-step software maintenance with dependency-aware execution, checkpoints, human approval gates, structured output validation, prompt-injection boundaries and SHA-256 patch integrity checks.',
    stack: ['Python', 'Gemini', 'OpenRouter', 'Pydantic', 'Docker'],
    liveUrl: 'https://repocontinuum.vercel.app',
    codeUrl: 'https://github.com/Abhilash2240/RepoContinuum',
    highlights: [
      'Dependency-aware execution & checkpoints',
      'Prompt-injection boundaries & Pydantic validation',
      'SHA-256 patch integrity & human approval gates',
    ],
    diagramSteps: [
      { label: '01 · Plan', detail: 'Dependency-aware graph' },
      { label: '02 · Checkpoint', detail: 'State snapshot & boundary' },
      { label: '03 · Validate', detail: 'Pydantic + SHA-256 check' },
      { label: '04 · Approve', detail: 'Human gate before apply', accent: true },
    ],
  },
  {
    id: 'autointernshipai',
    index: '02',
    name: 'AutoInternshipAI',
    tagline: 'Multi-agent job search automation',
    badge: 'Antigravity Plugin',
    description:
      'Eight-module system using sources such as Greenhouse, Lever, Ashby and Remotive. Tailors one-page LaTeX resumes from verified facts and stops for human approval before anything is submitted. Processed 17,508 job postings across 17 runs, with a 12-table database and 39 Pytest tests.',
    stack: ['Python', 'SQLite', 'Playwright', 'Pytest'],
    codeUrl: 'https://github.com/Abhilash2240/AutoInternshipAI',
    highlights: [
      '8-module architecture (Greenhouse, Lever, Ashby, Remotive)',
      'One-page LaTeX resume tailoring from verified facts',
      'Stops for human approval before any submission',
    ],
    metrics: [
      { value: '17,508', label: 'Postings processed' },
      { value: '17', label: 'Recorded runs' },
      { value: '12', label: 'Database tables' },
      { value: '39', label: 'Pytest tests' },
    ],
    diagramSteps: [
      { label: 'Sources', detail: 'Greenhouse · Lever · Ashby · Remotive' },
      { label: 'SQLite', detail: '12-table structured store' },
      { label: 'LaTeX', detail: 'Verified 1-page resume tailoring' },
      { label: 'Gate', detail: 'Human approval before submit', accent: true },
    ],
  },
  {
    id: 'ai-job-search-agent',
    index: '03',
    name: 'AI Job Search Agent',
    tagline: 'Full-stack job discovery and ranking',
    description:
      'Validates PDF/DOCX resumes, removes duplicate postings, filters senior roles for freshers and ranks jobs with fine-tuned Sentence-BERT embeddings.',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Sentence-BERT', 'Tailwind CSS'],
    liveUrl: 'https://ai-job-search-agent-delta.vercel.app',
    codeUrl: 'https://github.com/Abhilash2240/AI_Job_Search_Agent',
    highlights: [
      'PDF/DOCX resume validation pipeline',
      'Duplicate posting removal & fresher-level filtering',
      'Semantic ranking with fine-tuned Sentence-BERT',
    ],
    diagramSteps: [
      { label: 'Ingest', detail: 'PDF / DOCX resume check' },
      { label: 'Clean', detail: 'Deduplicate postings' },
      { label: 'Filter', detail: 'Remove senior roles' },
      { label: 'Rank', detail: 'Fine-tuned Sentence-BERT', accent: true },
    ],
  },
  {
    id: 'customer-360',
    index: '04',
    name: 'Customer 360',
    tagline: 'Master Data Management platform',
    description:
      'Consolidates 3,115 records from banking, credit card and loan systems. Matches identities by email, phone and fuzzy name similarity (0.85 threshold), evaluated against 63 ground-truth mappings.',
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    liveUrl: 'https://customer-360-backend.vercel.app',
    codeUrl: 'https://github.com/Abhilash2240/Customer_360',
    highlights: [
      'Unifies banking, credit card & loan records',
      'Email, phone & fuzzy name matching (0.85 threshold)',
      'Evaluated against 63 ground-truth mappings',
    ],
    metrics: [
      { value: '3,115', label: 'Records unified' },
      { value: '0.85', label: 'Fuzzy threshold' },
      { value: '63', label: 'Ground-truth maps' },
    ],
    diagramSteps: [
      { label: 'Banking', detail: 'Source records' },
      { label: 'Cards & Loans', detail: 'Source records' },
      { label: 'Identity Match', detail: 'Email · phone · 0.85 fuzzy' },
      { label: 'Golden Record', detail: 'PostgreSQL MDM', accent: true },
    ],
  },
  {
    id: 'adaptive-stock-trading',
    index: '05',
    name: 'Adaptive Stock Trading',
    tagline: 'Paper-trading web app',
    description:
      'Full-stack app with secure sign-in and paper trading by default (no real money).',
    stack: ['FastAPI', 'React', 'TypeScript', 'Vite', 'PostgreSQL', 'Clerk authentication'],
    liveUrl: 'https://adaptive-stock-trading.vercel.app',
    codeUrl: 'https://github.com/Abhilash2240/Adaptive-Stock-Trading',
    highlights: [
      'Secure sign-in powered by Clerk authentication',
      'Paper trading by default (no real money)',
      'Full-stack FastAPI, React, TypeScript & PostgreSQL',
    ],
    diagramSteps: [
      { label: 'Auth', detail: 'Clerk secure sign-in' },
      { label: 'API', detail: 'FastAPI backend' },
      { label: 'Store', detail: 'PostgreSQL database' },
      { label: 'Mode', detail: 'Paper trading default', accent: true },
    ],
  },
];

export interface ExperienceItem {
  title: string;
  organization: string;
  year: string;
  summary: string;
  tags: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: 'Innoversite Hackathon',
    organization: 'BNP Paribas',
    year: '2026',
    summary:
      'Collaborated in a team on the Customer 360 MDM solution, working on customer identity matching.',
    tags: ['Team Collaboration', 'MDM', 'Identity Matching'],
  },
  {
    title: 'Google for Developers AI-ML Virtual Internship',
    organization: 'AICTE–EduSkills',
    year: '2026',
    summary:
      'Python ML workflows, supervised learning, data preprocessing, model training and evaluation.',
    tags: ['Python', 'Supervised Learning', 'Data Preprocessing', 'Evaluation'],
  },
];

export const OPEN_SOURCE = {
  repo: 'supabase-py',
  reference: 'PR #1573',
  status: 'Closed · Upstream Fix',
  summary:
    'Submitted a fix for asynchronous Storage error handling; maintainers addressed the issue through a broader upstream fix.',
  repoUrl: 'https://github.com/supabase/supabase-py/pull/1573',
} as const;

export const CERTIFICATIONS = [
  {
    title: 'Microsoft Azure AI Fundamentals',
    issuer: 'Microsoft',
    code: 'AI',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    code: 'CLF',
  },
  {
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco',
    code: 'NET',
  },
] as const;

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const;
