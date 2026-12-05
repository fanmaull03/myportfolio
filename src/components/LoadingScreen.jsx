import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '../context/LangContext';
import { vinylAudio } from '../lib/vinylAudio';

export default function LoadingScreen({ visible, onComplete }) {
  const { t } = useLang();
  const rootRef = useRef(null);
  const armRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setProgress(0);
    setReady(false);
    setExiting(false);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setReady(true);
      return;
    }

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: 100,
        duration: 1.35,
        ease: 'power2.out',
        onUpdate: () => setProgress(Math.round(obj.val)),
        onComplete: () => {
          setReady(true);
          if (armRef.current) {
            gsap.to(armRef.current, {
              rotation: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'back.out(1.4)',
              transformOrigin: '234px 48px',
            });
          }
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [visible]);

  const enterEdition = (withAudio) => {
    if (exiting) return;
    setExiting(true);
    if (withAudio) {
      vinylAudio.start();
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) {
      onComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(rootRef.current, {
        yPercent: -100,
        duration: 0.72,
        ease: 'power4.inOut',
        onComplete: () => onComplete?.(),
      });
    }, rootRef);

    return () => ctx.revert();
  };

  useEffect(() => {
    if (!visible) return;
    const onKey = (e) => {
      if (e.key === 'Escape') enterEdition(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!visible) return null;

  const ticks = Array.from({ length: 16 }, (_, i) => i * 22.5);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Vinyl turntable preloader"
      className="fixed inset-0 z-[500] flex flex-col justify-between px-5 py-6 sm:px-10 sm:py-8"
      style={{ backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
    >
      {/* Top technical status bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b pb-3 font-mono text-[11px] tracking-[0.1em] uppercase"
        style={{ borderColor: 'var(--line)' }}
      >
        <div className="flex items-center gap-3">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: ready ? 'var(--accent)' : 'var(--ink)' }}
          />
          <span>
            {ready ? `${t.systemReady}` : `${t.systemCheck} ${progress}%`}
          </span>
        </div>

        <button
          type="button"
          onClick={() => enterEdition(false)}
          className="inline-flex min-h-[44px] items-center px-2 font-mono text-[11px] tracking-[0.12em] uppercase underline underline-offset-4 transition-colors hover:text-[var(--accent-text)]"
        >
          {t.skipIntro}
        </button>
      </div>

      {/* Center Vinyl Turntable SVG */}
      <div className="flex flex-1 flex-col items-center justify-center gap-7 py-6">
        <div className="relative flex items-center justify-center">
          <svg
            viewBox="0 0 280 280"
            className="h-[220px] w-[220px] sm:h-[264px] sm:w-[264px]"
            aria-hidden="true"
          >
            <g className={ready ? 'origin-center animate-vinyl' : 'origin-center'}>
              <circle
                cx="140"
                cy="140"
                r="118"
                fill="var(--paper-alt)"
                stroke="var(--line)"
                strokeWidth="1.5"
              />
              {[102, 87, 73, 60].map((r) => (
                <circle
                  key={r}
                  cx="140"
                  cy="140"
                  r={r}
                  fill="none"
                  stroke="var(--line)"
                  strokeOpacity="0.28"
                  strokeWidth="0.9"
                />
              ))}

              {/* Center label in Editorial Orange-Red */}
              <circle cx="140" cy="140" r="44" fill="var(--accent)" stroke="var(--line)" strokeWidth="1.2" />

              {ticks.map((deg) => (
                <line
                  key={deg}
                  x1="140"
                  y1="100"
                  x2="140"
                  y2="104"
                  stroke="#111111"
                  strokeWidth="1"
                  transform={`rotate(${deg} 140 140)`}
                />
              ))}

              {!ready && (
                <line
                  x1="140"
                  y1="140"
                  x2="140"
                  y2="112"
                  stroke="#111111"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  transform={`rotate(${progress * 3.6} 140 140)`}
                />
              )}

              <circle cx="140" cy="140" r="4" fill="#111111" />
            </g>

            {/* Rotating tonearm */}
            <g
              ref={armRef}
              style={{
                transform: ready ? 'rotate(0deg)' : 'rotate(-28deg)',
                transformOrigin: '234px 48px',
                opacity: ready ? 1 : 0.35,
              }}
            >
              <circle cx="234" cy="48" r="7" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.4" />
              <path
                d="M 234 55 L 240 154 L 214 186"
                fill="none"
                stroke="var(--line)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="208"
                y="181"
                width="10"
                height="18"
                transform="rotate(36 212 189)"
                fill="var(--ink)"
              />
            </g>
          </svg>

          <span className="pointer-events-none absolute font-mono text-[11px] font-semibold tracking-[0.16em] text-[#111111]">
            {ready ? 'READY' : `${String(progress).padStart(2, '0')}%`}
          </span>
        </div>

        {/* Progress rule or ENTER EDITION / PLAY CTA */}
        <div className="flex min-h-[54px] flex-col items-center justify-center">
          {ready ? (
            <button
              type="button"
              onClick={() => enterEdition(true)}
              className="print-border print-shadow inline-flex min-h-[48px] items-center gap-3 px-6 py-3 font-mono text-xs font-semibold tracking-[0.16em] uppercase transition-transform hover:-translate-y-0.5 active:translate-y-0"
              style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
            >
              <span>▶</span>
              <span>{t.enterEdition}</span>
            </button>
          ) : (
            <div className="w-[240px] sm:w-[300px]">
              <div className="print-border h-2.5 w-full overflow-hidden" style={{ backgroundColor: 'var(--paper-alt)' }}>
                <div
                  className="h-full transition-all duration-100"
                  style={{ width: `${progress}%`, backgroundColor: 'var(--ink)' }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom edition colophon */}
      <div
        className="flex flex-wrap items-end justify-between gap-4 border-t pt-3 font-mono text-[10px] tracking-[0.12em] uppercase"
        style={{ borderColor: 'var(--line)', color: 'var(--ink-muted)' }}
      >
        <div>VOL. 2026 // MUHAMMAD IFAN SIDIQ MAULANA</div>
        <div>PRESSING 33⅓ RPM // PURBALINGGA, ID</div>
      </div>
    </div>
  );
}
