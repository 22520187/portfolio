export interface NavItem {
  id: string;
  label: string;
  icon: 'home' | 'about' | 'architecture' | 'experience' | 'projects' | 'skills' | 'contact';
}

export interface SocialLink {
  label: string;
  url: string;
  icon: 'linkedin' | 'github' | 'email';
  isEmail?: boolean;
}

export interface HeroData {
  eyebrow: string;
  name: string;
  role: string;
  tagline: string;
  email: string;
  location: string;
  availability: string;
  cvUrl: string;
  avatarUrl: string;
  avatarName: string;
  avatarTitle: string;
}

export interface AboutBlock {
  title: string;
  paragraphs: string[];
}

export interface AboutKpi {
  value: string;
  label: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  gpa?: string;
  highlights: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  scoreOrLevel: string;
  year: string;
  note?: string;
}

export interface AboutData {
  tag: string;
  title: string;
  blocks: AboutBlock[];
  education: EducationItem[];
  certifications: CertificationItem[];
  kpis: AboutKpi[];
}

export interface WorkflowStep {
  title: string;
  description: string;
  icon: 'search' | 'layers' | 'code' | 'shield' | 'rocket';
}

export interface ArchitecturePattern {
  id: string;
  title: string;
  badge: string;
  summary: string;
  layers: { name: string; detail: string }[];
  principles: string[];
  tags: string[];
}

export interface ArchitectureData {
  tag: string;
  title: string;
  description: string;
  workflowSteps: WorkflowStep[];
  patterns: ArchitecturePattern[];
}

export interface TechBadge {
  name: string;
  color: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  technologies: TechBadge[];
}

export interface ExperienceData {
  tag: string;
  title: string;
  description: string;
  items: ExperienceItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Backend' | 'Full Stack' | 'Frontend';
  year: string;
  description: string;
  contribution: string;
  accentFrom: string;
  accentTo: string;
  previewLabel: string;
  previewMetrics: string[];
  tags: TechBadge[];
  demoUrl?: string;
  githubUrl: string;
}

export interface ProjectsData {
  tag: string;
  title: string;
  description: string;
  items: ProjectItem[];
}

export interface SkillItem {
  id: string;
  name: string;
  color: string;
  level: 'Core' | 'Proficient' | 'Working';
  detail: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface SkillsData {
  tag: string;
  title: string;
  description: string;
  categories: SkillCategory[];
}

export interface ContactData {
  tag: string;
  title: string;
  headline: string;
  description: string;
  email: string;
  phone: string;
  location: string;
  availability: string;
  responseTime: string;
  web3formsAccessKey?: string;
}

export interface PortfolioData {
  brandTitle: string;
  navItems: NavItem[];
  socialLinks: SocialLink[];
  hero: HeroData;
  about: AboutData;
  architecture: ArchitectureData;
  experience: ExperienceData;
  projects: ProjectsData;
  skills: SkillsData;
  contact: ContactData;
}
