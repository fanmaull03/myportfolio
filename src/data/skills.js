// Electric palette — violet, hot pink, cyan, lime, sky blue, orange
export const palette = ['#A78BFA', '#F472B6', '#22D3EE', '#A3E635', '#60A5FA', '#FB923C'];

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
  { label: 'React.js', color: '#22D3EE' },
  { label: 'FastAPI', color: '#A78BFA' },
  { label: 'PostgreSQL', color: '#60A5FA' },
  { label: 'EasyOCR', color: '#F472B6' },
  { label: 'Laravel', color: '#FB923C' },
  { label: 'Tailwind', color: '#22D3EE' },
  { label: 'OpenCV', color: '#A3E635' },
  { label: 'Streamlit', color: '#F472B6' },
];

export const stats = [
  { value: '7+', labelKey: 'stat0', color: '#A78BFA' },
  { value: '15+', labelKey: 'stat1', color: '#22D3EE' },
  { value: '1', labelKey: 'stat2', color: '#F472B6' },
  { value: '∞', labelKey: 'stat3', color: '#FB923C' },
];

export const techCategories = [
  {
    titleKey: 'catFront',
    accent: '#22D3EE',
    iconKey: 'frontend',
    items: ['React', 'Vue.js', 'Nuxt.js', 'Tailwind CSS', 'Figma'],
  },
  {
    titleKey: 'catBack',
    accent: '#A78BFA',
    iconKey: 'backend',
    items: ['FastAPI', 'Laravel', 'Node.js/Express', 'PostgreSQL', 'MySQL', 'Supabase'],
  },
  {
    titleKey: 'catAI',
    accent: '#F472B6',
    iconKey: 'ai',
    items: ['EasyOCR', 'OpenCV', 'RapidFuzz', 'ARIMA', 'Prophet', 'K-Means', 'CRISP-DM'],
  },
  {
    titleKey: 'catTools',
    accent: '#A3E635',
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
