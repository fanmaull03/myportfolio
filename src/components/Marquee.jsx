import * as ReactFastMarquee from 'react-fast-marquee';
import {
  SiReact,
  SiVuedotjs,
  SiNuxt,
  SiFastapi,
  SiLaravel,
  SiNodedotjs,
  SiPostgresql,
  SiSupabase,
  SiOpencv,
  SiStreamlit,
  SiTailwindcss,
  SiDocker,
  SiFigma,
  SiGit,
  SiCpanel,
} from 'react-icons/si';
import { ScanText } from 'lucide-react';
import { palette } from '../data/skills';
import { rgba } from '../lib/color';

// react-fast-marquee ships a CJS-only build; depending on the bundler's
// interop, the default export can land one level deeper than expected.
const FastMarquee = ReactFastMarquee.default?.default ?? ReactFastMarquee.default;

const TECH_ICONS = {
  React: SiReact,
  'Vue.js': SiVuedotjs,
  'Nuxt.js': SiNuxt,
  FastAPI: SiFastapi,
  Laravel: SiLaravel,
  'Node.js/Express': SiNodedotjs,
  PostgreSQL: SiPostgresql,
  Supabase: SiSupabase,
  EasyOCR: ScanText,
  OpenCV: SiOpencv,
  Streamlit: SiStreamlit,
  'Tailwind CSS': SiTailwindcss,
  Docker: SiDocker,
  Figma: SiFigma,
  Git: SiGit,
  cPanel: SiCpanel,
};

export default function Marquee({ items, showIcons = false, speed = 45, direction = 'left' }) {
  return (
    <div
      className="relative z-[2] my-5 overflow-hidden py-6"
      style={{
        maskImage: 'linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)',
        WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)',
      }}
    >
      <FastMarquee gradient={false} speed={speed} direction={direction} pauseOnHover autoFill>
        {items.map((label, i) => {
          const c = palette[i % palette.length];
          const Icon = showIcons ? TECH_ICONS[label] : null;
          return (
            <div key={label} className="flex flex-shrink-0 items-center">
              <div
                className="mx-1.5 flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap backdrop-blur-md"
                style={{
                  color: 'var(--text-h)',
                  background: rgba(c, 0.08),
                  border: `1px solid ${rgba(c, 0.28)}`,
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,.06), 0 0 24px ${rgba(c, 0.08)}`,
                }}
              >
                {Icon && <Icon size={15} style={{ color: c }} />}
                {label}
              </div>
              <span aria-hidden="true" className="mx-2 text-[8px]" style={{ color: 'var(--accent-brd)' }}>
                ✦
              </span>
            </div>
          );
        })}
      </FastMarquee>
    </div>
  );
}
