import { generateSeed } from '../src/lib/seedGenerator';
import { generateConfig } from '../src/lib/uniquenessEngine';
import { CVData, Theme } from '../src/lib/types';

const mockCV: CVData = {
  name: "Jane Doe",
  email: "jane@example.com",
  headline: "Senior Software Engineer",
  summary: "A passionate engineer building scalable systems.",
  skills: ["TypeScript", "React", "Node.js"],
  experience: [
    {
      title: "Senior Engineer",
      company: "Tech Corp",
      startDate: "2020",
      endDate: "Present",
      description: "Led a team of 5."
    },
    {
      title: "Software Engineer",
      company: "Startup Inc",
      startDate: "2018",
      endDate: "2020",
      description: "Built the MVP."
    },
    {
      title: "Junior Dev",
      company: "Agency LLC",
      startDate: "2016",
      endDate: "2018",
      description: "Maintained legacy code."
    }
  ],
  education: [],
  projects: [
    {
      name: "Portfolio Gen",
      description: "Generates portfolios.",
      technologies: ["Next.js"]
    }
  ]
};

const mockTheme: Theme = {
  industry: 'engineer',
  role: 'senior',
  personality: {
    creativity: 0.8, // High creativity
    technicalDepth: 0.9,
    leadership: 0.7,
    communication: 0.8
  },
  hasProjects: true
};

function runTest() {
  console.log('--- Cedar Uniqueness Engine Test ---\n');
  
  const userId = 'user_12345';
  
  // Test reproducibility
  const seed1 = generateSeed(userId, mockCV, 1000); // Fixed timestamp for test
  const seed2 = generateSeed(userId, mockCV, 1000);
  
  console.log(`Seed 1: ${seed1}`);
  console.log(`Seed 2: ${seed2}`);
  console.log(`Seeds Match? ${seed1 === seed2}\n`);
  
  const config = generateConfig(mockTheme, seed1);
  
  console.log('--- Generated Configuration ---');
  console.log(JSON.stringify({ ...config, generatedCss: '[CSS OMITTED FOR BRIEF OUTPUT]' }, null, 2));
  
  console.log('\n--- Generated CSS (Snippet) ---');
  console.log(config.generatedCss.substring(0, 300) + '\n...\n');
}

runTest();
