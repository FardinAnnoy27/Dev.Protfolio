export type RoleKey = "pm" | "web" | "ai" | "res" | "swe";
export type LearningStepStatus = "completed" | "current" | "upcoming";

export interface ThemeConfig {
  paper: string;
  card: string;
  cream: string;
  ink: string;
  accent: string;
  footerBg: string;
  footerText: string;
  grid: boolean;
}

export interface RoleItem {
  key: string;
  title: string;
  name: string;
  shortCode: string;
  tag: string;
  color: string;
  textColor: string;
  icon: string;
  summary: string;
  copy: string;
}

export interface HeroConfig {
  status: string;
  ctas: Array<{ label: string; url: string }>;
  headline: string;
  bio: string;
  cvUrl?: string;
  stats: Array<{ value: string; label: string }>;
  pass: IdCardConfig;
}

export interface IdCardConfig {
  name: string;
  role: string;
  location: string;
  status: string;
  signature: string;
  focus: string;
  idCode: string;
  frontText: string;
  backText: string;
  mission: string;
  strapText: string;
  photo: string;
}

export interface ProjectItem {
  title: string;
  category: string;
  discipline: RoleKey;
  tone: RoleKey;
  art: string;
  summary: string;
  description: string;
  problem: string;
  solution: string;
  outcomes: string;
  tags: string[];
  live: string;
  github: string;
  cover?: string;
  badgeColor?: string;
  metrics?: string[];
}

export interface ResearchPaper {
  title: string;
  venue: string;
  year: string;
  status: string;
  abstract: string;
  methodology: string;
  findings: string;
  url: string;
  citation: string;
  tags?: string[];
  statusColor?: string;
}

export interface LearningPath {
  title: string;
  focus: string;
  description: string;
  steps: Array<{ title: string; status: LearningStepStatus }>;
  color?: string;
}

export interface SkillCategory {
  name: string;
  category: string;
  level: number;
  detail: string;
  color?: string;
}

export interface ExperienceItem {
  date: string;
  role: string;
  company: string;
  description: string;
  highlights: string[];
  color?: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
  hoverColor?: string;
}

export interface ContactConfig {
  email: string;
  location: string;
  responseSla: string;
  inquiryOptions: string[];
  web3formsKey: string;
  headline?: string;
}

export interface InboxMessage {
  name: string;
  email: string;
  type: string;
  message: string;
  date: string;
  read: boolean;
}

export interface AppState {
  header: {
    brand: "FARDIN.DEV";
    timezone: "Asia/Dhaka";
    timezoneLabel: "UTC+6";
    navLabels: string[];
    marquee: string[];
  };
  hero: HeroConfig;
  about: string;
  theme: ThemeConfig;
  roles: RoleItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  papers: ResearchPaper[];
  experience: ExperienceItem[];
  learning: LearningPath[];
  contact: ContactConfig;
  footer: {
    headline: string;
    bio: string;
    pill: string;
    copyright: string;
    socials: SocialLink[];
  };
  inbox: InboxMessage[];
  passwordHash: string;
  passwordSalt: string;
  adminPassword: string;
}


