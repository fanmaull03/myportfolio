import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { useTheme } from '../context/ThemeContext';
import { social } from '../data/social';
import { useScrolled } from '../hooks/useScrolled';
import { vinylAudio } from '../lib/vinylAudio';

const CHAPTERS = [
  { id: 'about', num: '01', en: 'ABOUT', idLabel: 'TENTANG' },
  { id: 'works', num: '02', en: 'WORKS', idLabel: 'KARYA' },
  { id: 'index', num: '03', en: 'INDEX', idLabel: 'INDEKS' },
  { id: 'contact', num: '04', en: 'CONTACT', idLabel: 'KONTAK' },
];

export default function Navbar() {
  const { lang, t, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const scrolled = useScrolled(24);
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [isPlaying, setIsPlaying] = useState(() => vinylAudio.isPlaying());

  useEffect(() => vinylAudio.subscribe(setIsPlaying), []);

  // Observe active chapter on homepage
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveId(location.pathname === '/works' ? 'works' : 'index');
      return;
    }

    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [location.pathname]);

  // Lock body scroll & close mobile drawer on Escape
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[200] transition-colors duration-200"
        style={{
          backgroundColor: scrolled ? 'var(--paper)' : 'transparent',
          borderBottom: scrolled ? '1px solid var(--ink)' : '1px solid transparent',
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-8">
          {/* Left: Editorial Masthead */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-2.5 whitespace-nowrap"
          >
            <span className="font-display-serif text-xl font-black tracking-tight sm:text-2xl">
              M.
            </span>
            <span
              className="hidden font-mono text-[10px] font-medium tracking-[0.14em] uppercase sm:inline xl:text-[11px]"
              style={{ color: 'var(--ink)' }}
            >
              VOL. 2026 //{' '}
              <span className="hidden lg:inline">MUHAMMAD IFAN SIDIQ MAULANA</span>
              <span className="lg:hidden">MAULL IFANKA</span>
            </span>
          </Link>

          {/* Center: Chapter Index */}
          <nav
            aria-label="Chapter Index"
            className="hidden items-center gap-1 md:flex lg:gap-2"
          >
            {CHAPTERS.map((ch) => {
              const isActive = activeId === ch.id;
              return (
                <a
                  key={ch.id}
                  href={`/#${ch.id}`}
                  onClick={(e) => handleNavClick(e, ch.id)}
                  className="group relative px-2.5 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors"
                  style={{
                    color: isActive ? 'var(--accent)' : 'var(--ink)',
                  }}
                >
                  <span
                    className="mr-1 font-semibold"
                    style={{ color: isActive ? 'var(--accent)' : 'var(--ink-muted)' }}
                  >
                    {ch.num}.
                  </span>
                  <span className="underline-offset-4 group-hover:underline">
                    {lang === 'id' ? ch.idLabel : ch.en}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right: Vinyl Audio Toggle, Darkroom Toggle, Bilingual Toggle & CV Download */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => vinylAudio.toggle()}
              aria-label={isPlaying ? 'Pause vinyl audio' : 'Play vinyl audio'}
              title={isPlaying ? 'Pause Vinyl Audio' : 'Play Vinyl Audio'}
              className={`flex h-9 w-9 items-center justify-center ${isPlaying ? 'ink-btn-accent' : 'ink-btn'}`}
            >
              {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'paper' ? 'Switch to Darkroom theme' : 'Switch to Paper theme'}
              title={theme === 'paper' ? 'Darkroom Mode' : 'Paper Mode'}
              className="ink-btn flex h-9 w-9 items-center justify-center"
            >
              {theme === 'paper' ? <Moon size={15} /> : <Sun size={15} />}
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle language ID or EN"
              className="ink-btn flex h-9 items-center px-2.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase"
            >
              <span style={{ opacity: lang === 'id' ? 1 : 0.45 }}>ID</span>
              <span className="mx-1 opacity-40">/</span>
              <span style={{ opacity: lang === 'en' ? 1 : 0.45 }}>EN</span>
            </button>

            <a
              href={social.cv}
              download="CV_MuhammadIfanSidiqMaulanaa_ATS.pdf"
              className="ink-btn-accent hidden h-9 items-center gap-1.5 px-3.5 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase sm:inline-flex"
            >
              <Download size={13} />
              <span>{t.cta3}</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="ink-btn flex h-9 w-9 items-center justify-center md:hidden"
            >
              <Menu size={17} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Index Drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[400] flex flex-col justify-between p-6"
          style={{ backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
        >
          <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--ink)' }}>
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase">
              VOL. 2026 // TABLE OF CONTENTS
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="ink-btn flex h-10 w-10 items-center justify-center"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="my-auto flex flex-col">
            {CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`/#${ch.id}`}
                onClick={(e) => handleNavClick(e, ch.id)}
                className="flex items-baseline justify-between border-b py-5 transition-colors hover:text-[var(--accent)]"
                style={{ borderColor: 'var(--ink)' }}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                    {ch.num}
                  </span>
                  <span className="font-display-serif text-4xl font-bold">
                    {lang === 'id' ? ch.idLabel : ch.en}
                  </span>
                </div>
                <span className="font-mono text-xs uppercase" style={{ color: 'var(--ink-muted)' }}>
                  P. {ch.num}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5" style={{ borderColor: 'var(--ink)' }}>
            <a
              href={social.cv}
              download="CV_MuhammadIfanSidiqMaulanaa_ATS.pdf"
              className="ink-btn-accent inline-flex h-11 items-center gap-2 px-5 font-mono text-xs font-semibold tracking-[0.14em] uppercase"
            >
              <Download size={14} />
              <span>{t.cta3}</span>
            </a>
            <div className="flex gap-4 font-mono text-xs uppercase">
              <a href={social.github} target="_blank" rel="noopener noreferrer" className="underline">
                GitHub
              </a>
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="underline">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
