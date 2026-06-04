import { Theme, GenerationConfig, TonalTheme } from './types';
import { seededShuffle, seededPick } from './seedGenerator';

const LAYOUT_SECTIONS = ['hero', 'about', 'experience', 'skills', 'projects', 'contact'];

// Map industries to Cedar's tonal themes rather than basic colors
const INDUSTRY_THEME_MAP: Record<string, TonalTheme> = {
  designer: 'soft-editorial',
  engineer: 'minimalist-monochrome',
  'data-scientist': 'minimalist-monochrome',
  manager: 'high-contrast-bold',
  'product-manager': 'soft-editorial',
  marketer: 'high-contrast-bold',
  generalist: 'minimalist-monochrome',
};

const TONAL_THEMES: TonalTheme[] = [
  'minimalist-monochrome',
  'high-contrast-bold',
  'soft-editorial'
];

// Cedar's premium editorial typography pairings
const FONT_PAIRS = [
  { heading: 'Playfair Display', body: 'Inter' },
  { heading: 'Space Grotesk', body: 'Manrope' },
  { heading: 'DM Serif Display', body: 'DM Sans' },
  { heading: 'Cormorant Garamond', body: 'Lato' },
];

const SKILL_COMPONENTS = [
  'cedar-skill-bars',
  'cedar-skill-matrix',
  'cedar-tag-cloud',
];

const TIMELINE_STYLES = [
  'cedar-vertical-timeline',
  'cedar-timeline-cards',
];

const PROJECT_LAYOUTS = [
  'cedar-masonry',
  'cedar-carousel',
  'cedar-featured-list',
];

export function generateConfig(theme: Theme, seed: number): GenerationConfig {
  // Layer 1: Layout Order
  const availableSections = LAYOUT_SECTIONS.filter(s => {
    if (s === 'projects' && !theme.hasProjects) return false;
    return true;
  });
  const layoutOrder = seededShuffle(availableSections, seed);

  // Layer 2: Tonal Theme
  const baseTheme = INDUSTRY_THEME_MAP[theme.industry] || seededPick(TONAL_THEMES, seed, 1);

  // Layer 3: Typography
  const fontPair = seededPick(FONT_PAIRS, seed, 2);

  // Layer 4: Components
  const components: string[] = [];
  
  if (theme.hasProjects) {
    components.push(seededPick(PROJECT_LAYOUTS, seed, 3));
  }
  if (theme.experienceCount && theme.experienceCount > 2) {
    components.push(seededPick(TIMELINE_STYLES, seed, 4));
  }
  if (theme.personality.technicalDepth > 0.5 || theme.personality.creativity > 0.6) {
    components.push(seededPick(SKILL_COMPONENTS, seed, 5));
  }

  // Layer 5: Animation Profile
  const animationDuration = theme.personality.creativity > 0.6 ? '0.3s' : '0.5s';
  const animationEasing = theme.personality.creativity > 0.6 
    ? 'cubic-bezier(0.34, 1.56, 0.64, 1)' 
    : 'ease-in-out';
  const animationIntensity = (seed % 10) / 10;

  const configWithoutCss = {
    layoutOrder,
    tonalTheme: baseTheme,
    typography: fontPair,
    components,
    animations: {
      duration: animationDuration,
      easing: animationEasing,
      intensity: animationIntensity,
    },
    generatedCss: '' // Placeholder
  };

  // Generate CSS inside the engine based on chosen options
  configWithoutCss.generatedCss = generateCSS(configWithoutCss);

  return configWithoutCss;
}

function generateCSS(config: Omit<GenerationConfig, 'generatedCss'>): string {
  let css = '';
  
  // Base Variables based on Tonal Theme
  switch (config.tonalTheme) {
    case 'high-contrast-bold':
      css += `
:root {
  --surface: #0a0a0a;
  --surface-container-low: #1a1a1a;
  --surface-container-high: #2a2a2a;
  --on-surface: #ffffff;
  --on-surface-muted: #a0a0a0;
  --border-color: transparent; /* No-line rule */
  --shadow-soft: 0 8px 32px rgba(0,0,0,0.4);
}
@media (prefers-color-scheme: light) {
  :root {
    --surface: #ffffff;
    --surface-container-low: #f5f5f5;
    --surface-container-high: #e0e0e0;
    --on-surface: #000000;
    --on-surface-muted: #555555;
    --shadow-soft: 0 8px 32px rgba(0,0,0,0.1);
  }
}`;
      break;
    case 'soft-editorial':
      css += `
:root {
  --surface: #fdfaf6;
  --surface-container-low: #f4efe8;
  --surface-container-high: #eae1d6;
  --on-surface: #2c2a27;
  --on-surface-muted: #6b665c;
  --border-color: transparent;
  --shadow-soft: 0 4px 24px rgba(44,42,39,0.08);
}
@media (prefers-color-scheme: dark) {
  :root {
    --surface: #1e1d1b;
    --surface-container-low: #2c2a27;
    --surface-container-high: #3d3a36;
    --on-surface: #fdfaf6;
    --on-surface-muted: #b8b3a8;
    --shadow-soft: 0 4px 24px rgba(0,0,0,0.2);
  }
}`;
      break;
    case 'minimalist-monochrome':
    default:
      css += `
:root {
  --surface: #ffffff;
  --surface-container-low: #fafafa;
  --surface-container-high: #f0f0f0;
  --on-surface: #121212;
  --on-surface-muted: #737373;
  --border-color: transparent;
  --shadow-soft: 0 4px 20px rgba(0,0,0,0.05);
}
@media (prefers-color-scheme: dark) {
  :root {
    --surface: #121212;
    --surface-container-low: #1e1e1e;
    --surface-container-high: #2d2d2d;
    --on-surface: #ffffff;
    --on-surface-muted: #a3a3a3;
    --shadow-soft: 0 4px 20px rgba(0,0,0,0.3);
  }
}`;
      break;
  }

  // Typography
  css += `
body {
  font-family: '${config.typography.body}', sans-serif;
  background-color: var(--surface);
  color: var(--on-surface);
  transition: background-color ${config.animations.duration} ${config.animations.easing},
              color ${config.animations.duration} ${config.animations.easing};
}
h1, h2, h3, h4, h5, h6 {
  font-family: '${config.typography.heading}', serif;
  font-weight: 700;
  color: var(--on-surface);
}
.display-lg {
  font-size: clamp(2.5rem, 5vw, 5rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
}
.body-md {
  font-size: 1rem;
  line-height: 1.6;
  color: var(--on-surface-muted);
}
`;

  // Structural Utilities mapping to Cedar's 'No-Line' rule
  css += `
.cedar-container {
  background-color: var(--surface-container-low);
  border: none;
  box-shadow: var(--shadow-soft);
  border-radius: 12px;
}
.cedar-container-high {
  background-color: var(--surface-container-high);
  border: none;
  box-shadow: var(--shadow-soft);
  border-radius: 16px;
}
`;

  return css;
}
