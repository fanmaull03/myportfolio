import { useLang } from '../context/LangContext';
import { social } from '../data/social';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer
      className="relative z-[2] mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-6 pt-10 pb-[60px]"
      style={{ borderTop: '1px solid var(--glass-brd)' }}
    >
      <div className="text-[13px]" style={{ color: 'var(--text-b)' }}>
        © 2026 Muhamad Ifan Sidiq Maulana ·{' '}
        <span className="font-mono text-violet-500">MISM / IVANKA</span> · {t.footerRights}
      </div>
      <div className="flex gap-4 text-[13px]">
        <a
          data-cursor-hover
          href={social.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--text-b)' }}
        >
          GitHub
        </a>
        <a
          data-cursor-hover
          href={social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--text-b)' }}
        >
          LinkedIn
        </a>
        <a data-cursor-hover href={`mailto:${social.email}`} style={{ color: 'var(--text-b)' }}>
          Email
        </a>
      </div>
    </footer>
  );
}
