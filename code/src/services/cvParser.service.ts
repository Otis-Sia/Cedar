import { ParsedCV } from "@/types/cv";

const KNOWN_SKILLS = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "JavaScript",
  "Python",
  "Java",
  "Docker",
  "AWS",
  "PostgreSQL",
  "Git",
];

export function parseCVText(text: string): ParsedCV {
  const skills: string[] = [];

  for (const skill of KNOWN_SKILLS) {
    if (
      text.toLowerCase().includes(skill.toLowerCase())
    ) {
      skills.push(skill);
    }
  }

  return {
    skills,
    education: [],
    experience: [],
  };
}