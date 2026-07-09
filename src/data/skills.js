export const palette = ['#3B82F6', '#8B5CF6', '#EC4899', '#22D3EE', '#FBBF24', '#22C55E'];

export const marqueeItems = [
  'React',
  'Vue.js',
  'Nuxt.js',
  'FastAPI',
  'Laravel',
  'Node.js/Express',
  'PostgreSQL',
  'Supabase',
  'EasyOCR',
  'OpenCV',
  'Streamlit',
  'Tailwind CSS',
  'Docker',
  'Figma',
  'Git',
  'cPanel',
];

export const traits = [
  'No Code Developer',
  'AI Assisted Development',
  'Growth Mindset',
  'Melancholic Soul',
  'Coffee Addict',
  'Fullstack Engineer',
  'Prompt Engineer',
  'Project Manager',
];

export const skillPills = [
  { label: 'React.js', color: '#3B82F6' },
  { label: 'FastAPI', color: '#8B5CF6' },
  { label: 'PostgreSQL', color: '#EC4899' },
  { label: 'EasyOCR', color: '#22D3EE' },
  { label: 'Laravel', color: '#FBBF24' },
  { label: 'Tailwind', color: '#22C55E' },
  { label: 'OpenCV', color: '#3B82F6' },
  { label: 'Streamlit', color: '#EC4899' },
];

export const stats = [
  { value: '7+', labelKey: 'stat0', color: '#3B82F6' },
  { value: '15+', labelKey: 'stat1', color: '#8B5CF6' },
  { value: '1', labelKey: 'stat2', color: '#EC4899' },
  { value: '∞', labelKey: 'stat3', color: '#FBBF24' },
];

export const techCategories = [
  {
    titleKey: 'catFront',
    accent: '#3B82F6',
    iconKey: 'frontend',
    items: ['React', 'Vue.js', 'Nuxt.js', 'Tailwind CSS', 'Figma'],
  },
  {
    titleKey: 'catBack',
    accent: '#8B5CF6',
    iconKey: 'backend',
    items: ['FastAPI', 'Laravel', 'Node.js/Express', 'PostgreSQL', 'MySQL', 'Supabase'],
  },
  {
    titleKey: 'catAI',
    accent: '#EC4899',
    iconKey: 'ai',
    items: ['EasyOCR', 'OpenCV', 'RapidFuzz', 'ARIMA', 'Prophet', 'K-Means', 'CRISP-DM'],
  },
  {
    titleKey: 'catTools',
    accent: '#22D3EE',
    iconKey: 'tools',
    items: ['Streamlit', 'Git', 'Docker', 'cPanel', 'Ionic', 'Angular', 'Capacitor'],
  },
];

// Keys match the `category` slugs stored in Supabase's `projects.category`.
export const worksFilters = [
  { key: 'all', labelKey: 'fAll' },
  { key: 'web', labelKey: 'fWeb' },
  { key: 'ai-ml', labelKey: 'fAiml' },
  { key: 'data-science', labelKey: 'fData' },
  { key: 'certification', labelKey: 'fCert' },
];
