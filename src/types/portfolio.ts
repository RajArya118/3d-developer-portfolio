export type SkillCategory = 'Frontend' | 'Backend' | 'Database' | 'Tools' | 'AI';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  focusLabel: string;
  levelIndicator: number; // Visual bar scale (1-5), representing curriculum/project usage without fabricated percentages
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  accentGradient: string;
  previewTheme: 'food' | 'commerce' | 'travel' | 'resume';
}

export interface TimelineEntry {
  id: string;
  type: 'education' | 'learning';
  title: string;
  institutionOrFocus: string;
  location?: string;
  statusLabel: string;
  description: string;
  tags: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string;
  credentialUrl?: string;
  description?: string;
}

export interface SocialLinks {
  github: string | null;
  linkedin: string | null;
  email: string | null;
}

export interface ProfileConfig {
  name: string;
  roleHeadline: string;
  subHeadline: string;
  aiHeadline: string;
  education: string;
  university: string;
  location: string;
  careerGoals: string[];
  aboutParagraphs: string[];
  resumeUrl: string | null;
  contactEndpoint: string;
  social: SocialLinks;
}
