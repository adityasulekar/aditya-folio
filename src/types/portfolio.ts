export interface SocialLink {
  label: string;
  href: string;
  type: "github" | "linkedin" | "email" | "phone";
}

export interface PersonalInfo {
  name: string;
  firstName: string;
  lastName: string;
  brandName: string;
  title: string;
  eyebrow: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  linkedin: string;
  github: string;
  resumePath: string;
  resumeFilename: string;
  heroImage: string;
  faceImage: string;
  summaryParagraphs: string[];
  primaryTechStack: string[];
  marqueeItems: string[];
}

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  shortLabel: string;
  skills: SkillItem[];
}

export interface ResponsibilityGroup {
  area: string;
  points: string[];
}

export interface ExperienceItem {
  position: string;
  company: string;
  location: string;
  duration: string;
  description: string;
  responsibilities: ResponsibilityGroup[];
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  description: string;
  contributions: string[];
}

export interface EducationItem {
  degree: string;
  university: string;
  location: string;
  statusOrYear: string;
  details: string;
  coursework?: string[];
}

export interface CertificationItem {
  title: string;
  organization: string;
  date: string;
  duration: string;
  technologies: string[];
}
