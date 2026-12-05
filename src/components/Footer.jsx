import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';

export default function Footer() {
  const { t } = useLang();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="border-t px-5 pt-10 pb-8 sm:px-10"
      style={{ backgroundColor: 'var(--paper)', borderColor: 'var(--line)', color: 'var(--ink)' }}
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase">
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/works" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-[var(--accent-text)]">
              /WORKS
            </Link>
            <Link to="/certifications" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-[var(--accent-text)]">
              /CERTIFICATIONS
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollTop}
            className="print-border inline-flex min-h-[44px] items-center gap-2 px-4 transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
            style={{ backgroundColor: 'var(--paper-alt)' }}
          >
            <span>TOP</span>
            <ArrowUp size={14} />
          </button>
        </div>

        {/* Full-bleed closing masthead */}
        <p
          className="font-editorial text-center font-black uppercase select-none"
          style={{
            fontSize: 'clamp(2.8rem, 11.4vw, 10.6rem)',
            lineHeight: 0.88,
            color: 'var(--ink)',
          }}
        >
          MAULL IFANKA
        </p>

        <p
          className="mt-4 text-center font-mono text-[10px] tracking-[0.14em] uppercase"
          style={{ color: 'var(--ink-muted)' }}
        >
          © 2026 MUHAMMAD IFAN SIDIQ MAULANA · {t.footerRights}
        </p>
      </div>
    </footer>
  );
}
