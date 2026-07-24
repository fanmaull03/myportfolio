import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLang } from '../context/LangContext';
import { useScrolled } from '../hooks/useScrolled';
import { social } from '../data/social';
import Magnetic from './Magnetic';
import { FlagID, FlagUS } from './FlagIcon';

function Logo() {
  return (
    <Link to="/" data-cursor-hover className="flex items-center gap-2.5 font-heading font-bold">
      <span className="text-[19px] tracking-[.5px]" style={{ color: 'var(--text-h)' }}>
        MISM
      </span>
      <span aria-hidden="true" className="text-[9px]" style={{ color: 'var(--accent)' }}>
        ✦
      </span>
      <span className="font-alt text-[15px] tracking-[3px]" style={{ color: 'var(--accent)' }}>
        Ivanka
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { lang, t, toggleLang } = useLang();
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);

  const links = [
    ['about', t.navAbout],
    ['works', t.navWorks],
    ['contact', t.navContact],
  ];

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.nav
        animate={{
          padding: scrolled ? '9px 18px' : '13px 20px',
          top: scrolled ? 10 : 16,
          scale: scrolled ? 0.97 : 1,
        }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="glass-deep fixed left-1/2 z-[200] flex -translate-x-1/2 items-center justify-between rounded-[20px]"
        style={{ width: 'min(1180px,92vw)' }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 bottom-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, var(--accent-brd), transparent)' }}
        />

        <Logo />

        <div className="hidden items-center gap-2 min-[861px]:flex">
          {links.map(([id, label], i) => (
            <a
              key={id}
              data-cursor-hover
              href={`#${id}`}
              className="nav-link rounded-xl px-[15px] py-2 text-sm font-medium transition-colors"
              style={{ color: 'var(--text-b)' }}
            >
              <span className="mr-1.5 font-mono text-[10px]" style={{ color: 'var(--accent)' }}>
                0{i + 1}
              </span>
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
            style={{ color: 'var(--accent)' }}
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
            data-cursor-hover
            href={`mailto:${social.email}`}
            className="btn-pop sheen hidden h-[38px] cursor-pointer rounded-xl px-[18px] text-sm leading-[38px] font-semibold min-[861px]:block"
          >
            {t.hireMe}
          </Magnetic>
          <button
            data-cursor-hover
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="glass flex h-[38px] w-[38px] items-center justify-center rounded-xl min-[861px]:hidden"
            style={{ color: 'var(--text-h)' }}
          >
            <Menu size={17} />
          </button>
        </div>
      </motion.nav>

      {/* fullscreen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[400] flex flex-col px-8 pt-6 pb-10 backdrop-blur-2xl"
            style={{ background: 'var(--card-solid)' }}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                data-cursor-hover
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="glass flex h-[42px] w-[42px] items-center justify-center rounded-xl"
                style={{ color: 'var(--text-h)' }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-16 flex flex-col gap-2">
              {links.map(([id, label], i) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.12 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-baseline gap-4 border-b py-5"
                  style={{ borderColor: 'var(--glass-brd)' }}
                >
                  <span className="font-mono text-[12px]" style={{ color: 'var(--accent)' }}>
                    0{i + 1}
                  </span>
                  <span
                    className="font-heading text-[40px] font-bold tracking-[-1px] transition-colors"
                    style={{ color: 'var(--text-h)' }}
                  >
                    {label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-auto font-alt text-2xl opacity-0 transition-opacity group-hover:opacity-100"
                    style={{ color: 'var(--accent)' }}
                  >
                    →
                  </span>
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="mt-auto flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex gap-5 text-sm" style={{ color: 'var(--text-b)' }}>
                <a href={social.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href={social.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href={`mailto:${social.email}`}>Email</a>
              </div>
              <a href={`mailto:${social.email}`} className="btn-pop sheen rounded-xl px-5 py-3 text-sm font-semibold">
                {t.hireMe}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
