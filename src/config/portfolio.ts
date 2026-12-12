import {
  CertificateItem,
  ProfileConfig,
  ProjectItem,
  SkillItem,
  TimelineEntry,
} from '../types/portfolio';

/**
 * Central configurable portfolio data.
 * All external URLs (GitHub, LinkedIn, Email, Project Links, Resume) can be configured
 * via environment variables or updated directly here. No fabricated URLs or credentials.
 */
export const PROFILE_CONFIG: ProfileConfig = {
  name: 'Chandrabhan',
  roleHeadline: 'Full-Stack Developer.',
  subHeadline: 'Building Modern Web Experiences.',
  aiHeadline: 'Exploring Generative AI and AI Agents.',
  education: 'Bachelor of Computer Applications (BCA)',
  university: 'IFTM University, Moradabad',
  location: 'Uttar Pradesh, India',
  careerGoals: [
    'Full-Stack Developer',
    'Frontend Developer',
    'Generative AI Developer',
  ],
  aboutParagraphs: [
    'I am a Bachelor of Computer Applications (BCA) graduate from IFTM University, Moradabad, Uttar Pradesh, India, with a strong passion for modern web development and interactive user interfaces.',
    'My focus lies in crafting responsive, accessible, and high-performance frontend applications using React, TypeScript, and modern CSS architectures, while expanding my backend engineering skills with Node.js, Express, and databases.',
    'Alongside full-stack engineering, I am actively learning Generative AI, AI Agents, and Prompt Engineering to build intelligent, real-world web applications.',
  ],
  // Configure a hosted PDF path or URL via VITE_RESUME_URL if available; otherwise uses the built-in printable/downloadable verified summary.
  resumeUrl: import.meta.env.VITE_RESUME_URL || null,
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact',
  social: {
    github: import.meta.env.VITE_GITHUB_URL || null,
    linkedin: import.meta.env.VITE_LINKEDIN_URL || null,
    email: import.meta.env.VITE_CONTACT_EMAIL || null,
  },
};

export const SKILLS_DATA: SkillItem[] = [
  // Frontend
  {
    name: 'HTML5',
    category: 'Frontend',
    focusLabel: 'Core Web',
    levelIndicator: 5,
    description: 'Semantic markup, accessibility landmarks, and SEO-friendly document structure.',
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    focusLabel: 'Core Web',
    levelIndicator: 5,
    description: 'Flexbox, Grid, custom properties, keyframe animations, and responsive layouts.',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    focusLabel: 'Core Stack',
    levelIndicator: 4,
    description: 'Modern ES6+ syntax, async/await, DOM APIs, and modular application logic.',
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    focusLabel: 'Core Stack',
    levelIndicator: 4,
    description: 'Strict static typing, interfaces, generics, and type-safe React components.',
  },
  {
    name: 'React.js',
    category: 'Frontend',
    focusLabel: 'Core Stack',
    levelIndicator: 4,
    description: 'Component architecture, hooks, state management, and React Router navigation.',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    focusLabel: 'Core Stack',
    levelIndicator: 5,
    description: 'Utility-first styling, custom design tokens, glassmorphism, and responsive UI.',
  },

  // Backend
  {
    name: 'Node.js',
    category: 'Backend',
    focusLabel: 'Learning & Building',
    levelIndicator: 3,
    description: 'Server-side JavaScript runtime, async I/O, and backend project architecture.',
  },
  {
    name: 'Express.js',
    category: 'Backend',
    focusLabel: 'Learning & Building',
    levelIndicator: 3,
    description: 'Routing, middleware pipelines, request validation, and API controllers.',
  },
  {
    name: 'REST APIs',
    category: 'Backend',
    focusLabel: 'Learning & Building',
    levelIndicator: 4,
    description: 'RESTful endpoint design, HTTP status semantics, and JSON data integration.',
  },

  // Database
  {
    name: 'MongoDB',
    category: 'Database',
    focusLabel: 'Project Stack',
    levelIndicator: 3,
    description: 'Document-based data modeling, CRUD operations, and Mongoose schemas.',
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    focusLabel: 'Exploring',
    levelIndicator: 3,
    description: 'Relational database design, structured schemas, and transactional queries.',
  },
  {
    name: 'SQL',
    category: 'Database',
    focusLabel: 'Foundations',
    levelIndicator: 4,
    description: 'Joins, aggregations, filtering, and relational data querying.',
  },

  // Tools
  {
    name: 'Git',
    category: 'Tools',
    focusLabel: 'Daily Workflow',
    levelIndicator: 4,
    description: 'Version control, branching workflows, commits, and conflict resolution.',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    focusLabel: 'Daily Workflow',
    levelIndicator: 4,
    description: 'Remote repositories, pull requests, and collaborative code hosting.',
  },
  {
    name: 'VS Code',
    category: 'Tools',
    focusLabel: 'Daily Workflow',
    levelIndicator: 5,
    description: 'Primary IDE with TypeScript tooling, debugging, and productivity extensions.',
  },
  {
    name: 'Postman',
    category: 'Tools',
    focusLabel: 'API Testing',
    levelIndicator: 4,
    description: 'Testing REST endpoints, inspecting headers, payloads, and auth flows.',
  },

  // AI
  {
    name: 'Generative AI',
    category: 'AI',
    focusLabel: 'Active Exploration',
    levelIndicator: 3,
    description: 'Understanding LLM capabilities, API integrations, and AI-powered web UX.',
  },
  {
    name: 'AI Agents',
    category: 'AI',
    focusLabel: 'Active Exploration',
    levelIndicator: 3,
    description: 'Exploring tool-calling workflows, autonomous task execution, and agent patterns.',
  },
  {
    name: 'Prompt Engineering',
    category: 'AI',
    focusLabel: 'Active Exploration',
    levelIndicator: 4,
    description: 'Structuring clear instructions, constraints, and context for reliable outputs.',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'foodie-express',
    title: 'FoodieExpress',
    subtitle: 'Full-Stack Food Delivery Application',
    description:
      'A full-stack food delivery web application engineered with React, TypeScript, Node.js, Express, and MongoDB. Supports user authentication, restaurant browsing, dynamic menus, cart management, and order workflows.',
    highlights: [
      'User authentication flow for customers',
      'Restaurant discovery and categorized menu listings',
      'Interactive shopping cart with quantity and total updates',
      'Order placement and order tracking structure',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    githubUrl: import.meta.env.VITE_PROJECT_FOODIE_GITHUB || null,
    liveDemoUrl: import.meta.env.VITE_PROJECT_FOODIE_DEMO || null,
    accentGradient: 'from-orange-500/30 via-amber-500/15 to-transparent',
    previewTheme: 'food',
  },
  {
    id: 'apex-store',
    title: 'ApexStore',
    subtitle: 'Modern E-Commerce Application',
    description:
      'An e-commerce platform designed around clean product discovery, structured product management, persistent shopping cart interactions, and user authentication.',
    highlights: [
      'Product catalog and product management views',
      'Shopping cart state with add, remove, and quantity controls',
      'User authentication integration',
      'Responsive storefront layout across desktop and mobile',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    githubUrl: import.meta.env.VITE_PROJECT_APEX_GITHUB || null,
    liveDemoUrl: import.meta.env.VITE_PROJECT_APEX_DEMO || null,
    accentGradient: 'from-amber-500/25 via-orange-600/15 to-transparent',
    previewTheme: 'commerce',
  },
  {
    id: 'luxe-voyage',
    title: 'LuxeVoyage',
    subtitle: 'Modern Travel Discovery Interface',
    description:
      'A sleek travel discovery website focused on visual storytelling, destination exploration, and smooth interactive transitions for modern travelers.',
    highlights: [
      'Modern travel discovery interface with curated destination cards',
      'Fluid animations and responsive layout architecture',
      'Clean typography and visual hierarchy',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: import.meta.env.VITE_PROJECT_LUXE_GITHUB || null,
    liveDemoUrl: import.meta.env.VITE_PROJECT_LUXE_DEMO || null,
    accentGradient: 'from-orange-400/25 via-rose-500/15 to-transparent',
    previewTheme: 'travel',
  },
  {
    id: 'smart-resume',
    title: 'Smart Resume',
    subtitle: 'Resume Builder & Structured Profile App',
    description:
      'A resume-focused web application built to organize personal profile, education, skills, and project details into a clean, structured resume format.',
    highlights: [
      'Structured sections for personal info, education, skills, and projects',
      'Live form-to-preview layout organization',
      'Clean, readable typography optimized for resume presentation',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    githubUrl: import.meta.env.VITE_PROJECT_RESUME_GITHUB || null,
    liveDemoUrl: import.meta.env.VITE_PROJECT_RESUME_DEMO || null,
    accentGradient: 'from-orange-500/25 via-yellow-500/10 to-transparent',
    previewTheme: 'resume',
  },
];

export const TIMELINE_DATA: TimelineEntry[] = [
  {
    id: 'bca-degree',
    type: 'education',
    title: 'Bachelor of Computer Applications (BCA)',
    institutionOrFocus: 'IFTM University, Moradabad',
    location: 'Uttar Pradesh, India',
    statusLabel: 'Education',
    description:
      'Completed undergraduate studies in computer applications, building a foundation in programming, database management (SQL), web technologies, and software engineering principles.',
    tags: ['Computer Applications', 'SQL & Databases', 'Programming Foundations', 'Web Technologies'],
  },
  {
    id: 'fullstack-learning',
    type: 'learning',
    title: 'Full-Stack Web Development Journey',
    institutionOrFocus: 'Self-Directed Engineering & Real-World Projects',
    statusLabel: 'Learning Journey',
    description:
      'Focused on building end-to-end web applications with React, TypeScript, Tailwind CSS, Node.js, Express.js, and MongoDB—turning concepts into functional projects like FoodieExpress and ApexStore.',
    tags: ['React & TypeScript', 'Node.js & Express', 'MongoDB & PostgreSQL', 'Three.js & R3F'],
  },
  {
    id: 'genai-learning',
    type: 'learning',
    title: 'Generative AI & AI Agents Exploration',
    institutionOrFocus: 'Applied AI Engineering',
    statusLabel: 'Current Focus',
    description:
      'Actively learning Generative AI concepts, Prompt Engineering, and AI Agent architectures to integrate intelligent workflows into modern web experiences.',
    tags: ['Generative AI', 'AI Agents', 'Prompt Engineering'],
  },
];

/**
 * Certificates Gallery Data.
 * Per portfolio integrity rules, only display certificates when actual certificate
 * files or verified details are supplied. Add verified entries here when available.
 */
export const CERTIFICATES_DATA: CertificateItem[] = [];
