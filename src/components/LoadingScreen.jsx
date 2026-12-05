import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { vinylAudio } from '../lib/vinylAudio';

export default function LoadingScreen({ onEnter }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // 'loading' | 'ready' | 'welcome' | 'done'
  const overlayRef = useRef(null);
  const curtainTopRef = useRef(null);
  const tonearmRef = useRef(null);
  const vinylRef = useRef(null);

  // Preload vinyl track while turntable spins up
  useEffect(() => {
    vinylAudio.ensureAudio();
  }, []);

  // Lock page scroll while preloader is visible
  useEffect(() => {
    if (phase === 'done') {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  // Smooth simulated technical asset check 0% -> 100%
  useEffect(() => {
    let rafId;
    const start = performance.now();
    const duration = 1250;

    const tick = (now) => {
      const elapsed = now - start;
      const raw = Math.min(1, elapsed / duration);
      // Ease-out curve for crisp analog meter feel
      const eased = 1 - Math.pow(1 - raw, 2.4);
      const nextVal = Math.round(eased * 100);
      setProgress(nextVal);

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase('ready');
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Animate tonearm rotating onto the vinyl once READY
  useEffect(() => {
    if (phase !== 'ready' || !tonearmRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(tonearmRef.current, {
        rotate: 22,
        duration: 0.75,
        ease: 'power3.out',
        transformOrigin: '82% 16%',
      });
    }, overlayRef);
    return () => ctx.revert();
  }, [phase]);

  const handleEnter = useCallback(() => {
    if (phase !== 'ready') return;
    vinylAudio.start();
    setPhase('welcome');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setPhase('done');
          onEnter?.();
        },
      });

      tl.to(vinylRef.current, {
        scale: 0.92,
        opacity: 0,
        duration: 0.32,
        ease: 'power2.in',
      })
        .to({}, { duration: 0.38 })
        .to(curtainTopRef.current, {
          yPercent: -100,
          duration: 0.85,
          ease: 'power4.inOut',
        });
    }, overlayRef);

    return () => ctx.revert();
  }, [phase, onEnter]);

  // Allow Enter or Space key once READY
  useEffect(() => {
    if (phase !== 'ready') return;
    const onKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, handleEnter]);

  if (phase === 'done') return null;

  const tickMarks = Array.from({ length: 24 }, (_, i) => i * 15);
  const grooveRadii = [148, 134, 120, 106, 92, 78, 66];

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Edition Preloader"
      className="fixed inset-0 z-[9000]"
    >
      <div
        ref={curtainTopRef}
        className="relative flex h-full w-full flex-col justify-between px-6 py-6 sm:px-10 sm:py-8"
        style={{ backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
      >
        {/* Top Technical Status Row */}
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase">
          <div className="flex items-center gap-3">
            <span
              className="inline-block h-2 w-2"
              style={{ backgroundColor: phase === 'ready' || phase === 'welcome' ? 'var(--accent)' : 'var(--ink)' }}
            />
            <span>
              {phase === 'loading'
                ? `SYSTEM CHECK // LOADING ASSETS... ${String(progress).padStart(2, '0')}%`
                : phase === 'ready'
                  ? 'SYSTEM CHECK // 100% — READY'
                  : 'READY // OPENING EDITION'}
            </span>
          </div>
          <span className="hidden sm:inline" style={{ color: 'var(--ink-muted)' }}>
            33⅓ RPM // ANALOG PRESS
          </span>
        </div>

        {/* Center Vinyl Turntable */}
        <div className="relative flex flex-1 flex-col items-center justify-center">
          {phase === 'welcome' && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-sm tracking-[0.35em] uppercase sm:text-base">
                WELCOME
              </span>
            </div>
          )}

          <div
            ref={vinylRef}
            className="relative flex flex-col items-center justify-center"
          >
            <button
              type="button"
              onClick={handleEnter}
              disabled={phase !== 'ready'}
              aria-label="Play and enter portfolio edition"
              className="group relative flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-8 disabled:cursor-wait"
            >
              <svg
                viewBox="0 0 360 360"
                className="h-[260px] w-[260px] overflow-visible sm:h-[340px] sm:w-[340px]"
              >
                {/* Outer orange ring when READY */}
                <circle
                  cx="170"
                  cy="180"
                  r="158"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={phase === 'ready' ? '1.5' : '0'}
                  opacity={phase === 'ready' ? '0.9' : '0'}
                  className="transition-all duration-500"
                />

                {/* Rotating vinyl disc group */}
                <g
                  className={phase === 'ready' ? 'animate-vinyl-spin' : ''}
                  style={{ transformOrigin: '170px 180px' }}
                >
                  {/* Outer vinyl boundary */}
                  <circle
                    cx="170"
                    cy="180"
                    r="150"
                    fill="var(--paper)"
                    stroke="var(--ink)"
                    strokeWidth="1.25"
                  />

                  {/* Concentric analog grooves */}
                  {grooveRadii.map((r, idx) => (
                    <circle
                      key={r}
                      cx="170"
                      cy="180"
                      r={r}
                      fill="none"
                      stroke="var(--ink)"
                      strokeWidth="0.6"
                      opacity={idx % 2 === 0 ? '0.32' : '0.18'}
                    />
                  ))}

                  {/* Orange Center Record Label */}
                  <circle
                    cx="170"
                    cy="180"
                    r="52"
                    fill="var(--accent)"
                    stroke="var(--ink)"
                    strokeWidth="1"
                  />

                  {/* Precision radial tick marks on orange label */}
                  {tickMarks.map((deg) => (
                    <line
                      key={deg}
                      x1="170"
                      y1="133"
                      x2="170"
                      y2="138"
                      stroke="var(--ink)"
                      strokeWidth="1"
                      opacity="0.7"
                      transform={`rotate(${deg} 170 180)`}
                    />
                  ))}

                  {/* Center spindle */}
                  <circle cx="170" cy="180" r="4" fill="var(--ink)" />
                </g>

                {/* Label text (stays upright, does not spin) */}
                {phase === 'ready' ? (
                  <text
                    x="170"
                    y="184"
                    textAnchor="middle"
                    className="fill-[#FAF8F3] font-mono text-[13px] font-semibold tracking-[0.28em] uppercase transition-transform group-hover:scale-105"
                  >
                    PLAY
                  </text>
                ) : (
                  <text
                    x="170"
                    y="184"
                    textAnchor="middle"
                    className="fill-[#FAF8F3] font-mono text-[12px] font-medium tracking-[0.16em]"
                  >
                    {String(progress).padStart(2, '0')}%
                  </text>
                )}

                {/* Turntable Tonearm (pivots into groove on READY) */}
                <g
                  ref={tonearmRef}
                  style={{
                    transformOrigin: '82% 16%',
                    transform: 'rotate(0deg)',
                  }}
                >
                  {/* Pivot base */}
                  <circle
                    cx="296"
                    cy="58"
                    r="11"
                    fill="var(--paper)"
                    stroke="var(--ink)"
                    strokeWidth="1.25"
                  />
                  <circle cx="296" cy="58" r="3.5" fill="var(--ink)" />

                  {/* Arm rod */}
                  <path
                    d="M 296 69 L 308 198 L 282 246"
                    fill="none"
                    stroke="var(--ink)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Cartridge headshell */}
                  <polygon
                    points="286,240 274,254 282,260 293,245"
                    fill="var(--ink)"
                  />
                </g>
              </svg>
            </button>

            {/* Enter Edition CTA Button */}
            <div className="mt-8 flex min-h-[48px] flex-col items-center gap-2">
              {phase === 'ready' ? (
                <>
                  <button
                    type="button"
                    onClick={handleEnter}
                    className="ink-btn-accent px-6 py-2.5 font-mono text-xs font-semibold tracking-[0.2em] uppercase"
                  >
                    ENTER EDITION // PLAY
                  </button>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                    CLICK VINYL OR PRESS ENTER
                  </span>
                </>
              ) : (
                <div className="w-48 overflow-hidden border border-[var(--ink)] bg-[var(--paper-alt)] p-[2px]">
                  <div
                    className="h-1.5 transition-all duration-75"
                    style={{ width: `${progress}%`, backgroundColor: 'var(--ink)' }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Editorial Metadata Row */}
        <div
          className="flex flex-wrap items-end justify-between gap-4 border-t pt-4 font-mono text-[10px] leading-relaxed tracking-[0.12em] uppercase sm:text-[11px]"
          style={{ borderColor: 'var(--ink-faint)' }}
        >
          <div className="flex flex-wrap gap-8 sm:gap-14">
            <div>
              <div className="font-semibold">MAULL IFANKA</div>
              <div style={{ color: 'var(--ink-muted)' }}>PERSONAL ARCHIVE</div>
            </div>
            <div>
              <div className="font-semibold">INDEX</div>
              <div style={{ color: 'var(--ink-muted)' }}>05 CHAPTERS</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[var(--ink)] text-[9px]">
              ◎
            </span>
            <span>V-2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
