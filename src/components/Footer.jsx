import { ArrowUp } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { social } from '../data/social';

export default function Footer() {
  const { t } = useLang();

  const nav = [
    ['about', t.navAbout],
    ['works', t.navWorks],
    ['contact', t.navContact],
  ];
  const socials = [
    ['GitHub', social.github, true],
    ['LinkedIn', social.linkedin, true],
    ['Email', `mailto:${social.email}`, false],
  ];

  return (
    <footer className="relative z-[2] overflow-hidden">
      {/* giant hollow watermark peeking from the bottom */}
      <div
        aria-hidden="true"
        className="text-outline pointer-events-none absolute inset-x-0 -bottom-[0.28em] text-center font-alt font-extrabold whitespace-nowrap select-none"
        style={{ fontSize: 'clamp(90px,17vw,240px)', letterSpacing: '4px', opacity: 0.5, lineHeight: 1 }}
      >
        IVANKA
      </div>

      <div className="relative mx-auto max-w-[1180px] px-6 pb-[90px]">
        <div className="glow-hairline" />

        <div className="grid grid-cols-1 gap-10 pt-12 pb-14 min-[861px]:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 font-heading font-bold">
              <span className="text-[21px]" style={{ color: 'var(--text-h)' }}>
                MISM
              </span>
              <span aria-hidden="true" className="text-[9px]" style={{ color: 'var(--accent)' }}>
                ✦
              </span>
              <span className="font-alt text-[16px] tracking-[3px]" style={{ color: 'var(--accent)' }}>
                Ivanka
              </span>
            </div>
            <p className="mt-4 max-w-[280px] text-[13.5px] leading-[1.7]" style={{ color: 'var(--text-b)' }}>
              {t.heroDesc}
            </p>
          </div>

          <div>
            <div className="mb-4 font-mono text-[11px] tracking-[2.5px] uppercase" style={{ color: 'var(--accent)' }}>
              Menu
            </div>
            <div className="flex flex-col gap-2.5">
              {nav.map(([id, label]) => (
                <a
                  key={id}
                  data-cursor-hover
                  href={`#${id}`}
                  className="w-fit text-[14px] transition-colors hover:!text-[var(--accent)]"
                  style={{ color: 'var(--text-b)' }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 font-mono text-[11px] tracking-[2.5px] uppercase" style={{ color: 'var(--accent)' }}>
              Connect
            </div>
            <div className="flex flex-col gap-2.5">
              {socials.map(([label, href, external]) => (
                <a
                  key={label}
                  data-cursor-hover
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="w-fit text-[14px] transition-colors hover:!text-[var(--accent)]"
                  style={{ color: 'var(--text-b)' }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-4 pt-6"
          style={{ borderTop: '1px solid var(--glass-brd)' }}
        >
          <div className="text-[12.5px]" style={{ color: 'var(--text-dim)' }}>
            © 2026 Muhammad Ifan Sidiq Maulana · {t.footerRights}
          </div>
          <button
            data-cursor-hover
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="glass flex h-11 w-11 items-center justify-center rounded-full transition-transform hover:scale-105"
            style={{ color: 'var(--accent)' }}
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
