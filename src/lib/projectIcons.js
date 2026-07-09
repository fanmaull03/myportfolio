import { Globe, BrainCircuit, BarChart3, Award } from 'lucide-react';

export const CATEGORY_ICON = {
  web: Globe,
  aiml: BrainCircuit,
  data: BarChart3,
  cert: Award,
};

export function categoryIconFor(cats) {
  return CATEGORY_ICON[cats[0]] ?? Globe;
}
