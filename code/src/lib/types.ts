export interface CVExperience {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
  highlights?: string[];
}

export interface CVEducation {
  school: string;
  degree: string;
  field: string;
  graduationDate: string;
  details?: string;
}

export interface CVProject {
  name: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface CVData {
  name: string;
  email: string;
  phone?: string;
  headline: string;
  summary: string;
  website?: string;
  linkedin?: string;
  github?: string;
  skills: string[];
  experience: CVExperience[];
  education: CVEducation[];
  projects: CVProject[];
}

export interface PersonalityScore {
  creativity: number; // 0-1
  technicalDepth: number; // 0-1
  leadership: number; // 0-1
  communication: number; // 0-1
}

export interface Theme {
  industry: string; 
  role: string; 
  personality: PersonalityScore;
  hasProjects: boolean;
  experienceCount?: number;
}

export type TonalTheme = 'minimalist-monochrome' | 'high-contrast-bold' | 'soft-editorial';

export interface GenerationConfig {
  layoutOrder: string[];
  tonalTheme: TonalTheme;
  typography: {
    heading: string;
    body: string;
  };
  components: string[];
  animations: {
    duration: string;
    easing: string;
    intensity: number;
  };
  // As requested, the engine generates the CSS payload based on these choices
  generatedCss: string; 
}
