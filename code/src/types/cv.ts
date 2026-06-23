export interface ParsedCV {
  name?: string;
  email?: string;
  phone?: string;

  summary?: string;

  skills: string[];

  education: {
    institution?: string;
    degree?: string;
    year?: string;
  }[];

  experience: {
    company?: string;
    role?: string;
    duration?: string;
  }[];
}