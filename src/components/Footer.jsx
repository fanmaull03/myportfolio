import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { social } from '../data/social';

export default function Footer() {
  const { lang } = useLang();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative overflow-hidden border-t pt-8 pb-4"
      style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Colophon Utility Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 font-mono text-[10px] tracking-[0.14em] uppercase sm:text-[11px]">
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/" className="hover:text-[var(--accent)] hover:underline">
              HOME
            </Link>
            <Link to="/works" className="hover:text-[var(--accent)] hover:underline">
              {lang === 'id' ? 'SEMUA KARYA' : 'ALL WORKS'}
            </Link>
            <Link to="/certifications" className="hover:text-[var(--accent)] hover:underline">
              {lang === 'id' ? 'SERTIFIKASI' : 'CERTIFICATIONS'}
            </Link>
            <a
              href={social.cv}
              download="CV_MuhammadIfanSidiqMaulanaa_ATS.pdf"
              className="hover:text-[var(--accent)] hover:underline"
            >
              CV (.PDF)
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="ink-btn inline-flex h-9 items-center gap-1.5 px-3 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
          >
            <span>{lang === 'id' ? 'KE ATAS' : 'BACK TO TOP'}</span>
            <ArrowUp size={13} />
          </button>
        </div>

        {/* Giant Full-Width Editorial Wordmark Colophon (mirrors alhadad.dev video 00:50-00:54) */}
        <div
          aria-hidden="true"
          className="font-display-serif w-full text-center font-black uppercase leading-[0.82] select-none"
          style={{
            fontSize: 'clamp(2.9rem, 11.4vw, 10.6rem)',
            letterSpacing: '-0.035em',
            color: 'var(--ink)',
          }}
        >
          MAULL IFANKA
        </div>
      </div>
    </footer>
  );
}
