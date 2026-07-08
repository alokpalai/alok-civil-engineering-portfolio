export interface Competency {
  title: string;
  description: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0-100, used to drive the technical gauge indicator
}

export interface SkillGroup {
  group: string;
  items: SkillItem[];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  overview: string;
  problem: string;
  approach: string;
  technologies: string[];
  outcome: string;
  github?: string;
  caseStudyAvailable: boolean;
}

export interface TimelineEntry {
  year: string;
  title: string;
  place: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface Publication {
  title: string;
  status: "In Progress" | "Draft" | "Planned";
  summary: string;
}
