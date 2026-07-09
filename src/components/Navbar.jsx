import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLang } from '../context/LangContext';
import { useScrolled } from '../hooks/useScrolled';
import Magnetic from './Magnetic';
import { FlagID, FlagUS } from './FlagIcon';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { lang, t, toggleLang } = useLang();
  const scrolled = useScrolled(40);

  const links = [
    ['about', t.navAbout],
    ['works', t.navWorks],
    ['contact', t.navContact],
  ];

  return (
    <motion.nav
      animate={{
        padding: scrolled ? '9px 18px' : '13px 20px',
        top: scrolled ? 10 : 16,
        scale: scrolled ? 0.97 : 1,
        boxShadow: scrolled ? '0 12px 40px rgba(0,0,0,.28)' : '0 0 0 0 rgba(0,0,0,0)',
      }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="glass fixed left-1/2 z-[200] flex -translate-x-1/2 items-center justify-between rounded-[20px]"
      style={{ width: 'min(1180px,92vw)' }}
    >
      <div className="flex items-center gap-2.5 font-heading font-bold">
        <span className="text-[19px] tracking-[.5px]" style={{ color: 'var(--text-h)' }}>
          MISM
        </span>
        <span className="h-4 w-px" style={{ background: 'var(--glass-brd)' }} />
        <span className="font-mono text-xs tracking-[3px] text-violet-500">IVANKA</span>
      </div>

      <div className="hidden items-center gap-2 min-[861px]:flex">
        {links.map(([id, label]) => (
          <a
            key={id}
            data-cursor-hover
            href={`#${id}`}
            className="rounded-xl px-[15px] py-2 text-sm font-medium transition-colors hover:!text-white"
            style={{ color: 'var(--text-b)' }}
          >
            {label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2.5">
        <button
          data-cursor-hover
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="glass flex h-[38px] w-[38px] items-center justify-center rounded-xl transition-transform hover:scale-105"
          style={{ color: 'var(--text-h)' }}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button
          data-cursor-hover
          onClick={toggleLang}
          aria-label="Toggle language"
          className="glass flex h-[38px] w-[38px] items-center justify-center rounded-xl transition-transform hover:scale-105"
        >
          {lang === 'id' ? <FlagID size={20} /> : <FlagUS size={20} />}
        </button>
        <Magnetic
          as="button"
          data-cursor-hover
          className="h-[38px] cursor-pointer rounded-xl border-none px-[18px] text-sm font-semibold text-white shadow-[0_6px_20px_rgba(139,92,246,.4)]"
          style={{ background: 'linear-gradient(120deg,#3B82F6,#8B5CF6,#EC4899)' }}
        >
          {t.hireMe}
        </Magnetic>
      </div>
    </motion.nav>
  );
}
