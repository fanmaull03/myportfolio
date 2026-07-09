import { Globe, BrainCircuit, BarChart3, Award } from 'lucide-react';

// Keys match the `category` slugs stored in Supabase's `projects.category`.
export const CATEGORY_ICON = {
  web: Globe,
  'ai-ml': BrainCircuit,
  'data-science': BarChart3,
  certification: Award,
};

export function categoryIconFor(cats) {
  return CATEGORY_ICON[cats[0]] ?? Globe;
}
