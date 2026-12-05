import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { useTheme } from '../context/ThemeContext';
import { social } from '../data/social';

export default function Navbar() {
  const { lang, t, toggleLang, isSwitching } = useLang();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  const chapterLinks = [
    { id: 'about', num: '01.', label: t.navAbout.toUpperCase() },
    { id: 'works', num: '02.', label: t.navWorks.toUpperCase() },
    { id: 'index', num: '03.', label: t.navIndex.toUpperCase() },
    { id: 'contact', num: '04.', label: t.navContact.toUpperCase() },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleJump = (id) => {
    setMenuOpen(false);
    if (!isHome) {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className="fixed top-0 right-0 left-0 z-[200] border-b"
      style={{
        backgroundColor: 'var(--paper)',
        borderColor: 'var(--line)',
        color: 'var(--ink)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left Masthead Metadata */}
        <Link
          to="/"
          onClick={() => {
            if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{ color: 'var(--ink)' }}
          className="inline-flex min-h-[44px] min-w-0 items-center font-mono text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors hover:text-[var(--accent-text)]"
        >
          <span className="hidden xl:inline">VOL. 2026 // MUHAMMAD IFAN SIDIQ MAULANA</span>
          <span className="hidden sm:inline xl:hidden">VOL. 2026 // MAULL IFANKA</span>
          <span className="sm:hidden">VOL.26 // MAULL IFANKA</span>
        </Link>

        {/* Center Editorial Chapter Index */}
        <nav
          aria-label="Chapter navigation"
          className="hidden items-center gap-1 transition-opacity duration-200 lg:flex"
          style={{ opacity: isSwitching ? 0.35 : 1 }}
        >
          {chapterLinks.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleJump(ch.id)}
              className="inline-flex min-h-[44px] items-center gap-1.5 px-3 font-mono text-[11px] font-medium tracking-[0.1em] uppercase transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
            >
              <span style={{ color: 'var(--accent-text)' }}>{ch.num}</span>
              <span>{ch.label}</span>
            </button>
          ))}
        </nav>

        {/* Right Utility Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Paper theme' : 'Switch to Darkroom theme'}
            title={theme === 'dark' ? 'Paper Mode' : 'Darkroom Mode'}
            style={{ color: 'var(--ink)', backgroundColor: 'var(--paper)' }}
            className="print-border inline-flex min-h-[44px] min-w-[44px] items-center justify-center transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
          >
            {theme === 'dark' ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia'}
            style={{ color: 'var(--ink)', backgroundColor: 'var(--paper)' }}
            className="print-border relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center overflow-hidden px-2 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={lang}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {lang === 'id' ? 'EN' : 'ID'}
              </motion.span>
            </AnimatePresence>
          </button>

          <a
            href={social.cv}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="print-border hidden min-h-[44px] items-center gap-2 px-3.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap transition-transform hover:-translate-y-0.5 sm:inline-flex"
            style={{ backgroundColor: 'var(--ink)', color: 'var(--paper)' }}
          >
            <Download size={14} strokeWidth={1.8} />
            <span>{t.cta3}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-editorial-menu"
            aria-label={menuOpen ? t.closeLabel : t.menuLabel}
            className="print-border inline-flex min-h-[44px] items-center gap-1.5 px-3 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase lg:hidden"
            style={{
              backgroundColor: menuOpen ? 'var(--ink)' : 'var(--paper-alt)',
              color: menuOpen ? 'var(--paper)' : 'var(--ink)',
            }}
          >
            {menuOpen ? <X size={15} /> : <Menu size={15} />}
            <span>{menuOpen ? t.closeLabel : t.menuLabel}</span>
          </button>
        </div>
      </div>

      {/* Mobile Editorial Menu Drawer */}
      {menuOpen && (
        <div
          id="mobile-editorial-menu"
          className="border-t px-5 py-6 lg:hidden"
          style={{ backgroundColor: 'var(--paper)', borderColor: 'var(--line)' }}
        >
          <nav aria-label="Mobile chapters" className="divide-y" style={{ borderColor: 'var(--line-soft)' }}>
            {chapterLinks.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleJump(ch.id)}
                className="flex min-h-[48px] w-full items-center justify-between py-2.5 text-left font-mono text-xs font-semibold tracking-[0.12em] uppercase"
              >
                <span>
                  <span className="mr-2" style={{ color: 'var(--accent-text)' }}>
                    {ch.num}
                  </span>
                  {ch.label}
                </span>
                <span>→</span>
              </button>
            ))}
          </nav>

          <div className="mt-5 flex flex-wrap gap-2.5 border-t pt-5" style={{ borderColor: 'var(--line-soft)' }}>
            <Link
              to="/works"
              onClick={() => setMenuOpen(false)}
              className="print-border inline-flex min-h-[44px] items-center px-4 font-mono text-[11px] font-semibold uppercase"
              style={{ backgroundColor: 'var(--paper-alt)' }}
            >
              /WORKS
            </Link>
            <Link
              to="/certifications"
              onClick={() => setMenuOpen(false)}
              className="print-border inline-flex min-h-[44px] items-center px-4 font-mono text-[11px] font-semibold uppercase"
              style={{ backgroundColor: 'var(--paper-alt)' }}
            >
              /CERTIFICATIONS
            </Link>
            <a
              href={social.cv}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="print-border inline-flex min-h-[44px] items-center gap-2 px-4 font-mono text-[11px] font-semibold uppercase"
              style={{ backgroundColor: 'var(--ink)', color: 'var(--paper)' }}
            >
              <Download size={14} />
              <span>{t.cta3}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
