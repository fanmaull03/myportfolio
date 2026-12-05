import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '../context/LangContext';
import { vinylAudio } from '../lib/vinylAudio';

export default function Hero({ onReplayIntro }) {
  const { t } = useLang();
  const sectionRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const [imgOk, setImgOk] = useState(true);
  const [hoverPortrait, setHoverPortrait] = useState(false);
  const [audioOn, setAudioOn] = useState(() => vinylAudio.isPlaying());

  useEffect(() => vinylAudio.subscribe(setAudioOn), []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Update CSS custom properties directly on DOM node (no React re-render per pointermove)
  const handlePortraitMove = (e) => {
    const el = portraitWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  };

  return (
    <section
      ref={sectionRef}
      id="cover"
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden border-b px-4 pt-20 pb-6 sm:px-8 lg:px-10"
      style={{ backgroundColor: 'var(--paper)', borderColor: 'var(--line)', color: 'var(--ink)' }}
    >
      {/* Top Corner Editorial Metadata */}
      <div className="hero-stagger mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase" style={{ borderColor: 'var(--line-soft)' }}>
        <span>{t.heroCampusTag}</span>
        <span style={{ color: 'var(--accent-text)' }}>{t.heroRoleTag}</span>
      </div>

      {/* Center Stage: Giant High-Contrast Serif (z-10) behind Cutout Portrait (z-20) */}
      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center py-4">
        <div className="hero-stagger relative z-10 w-full select-none text-center">
          <h1
            className="font-editorial font-black uppercase"
            style={{
              fontSize: 'clamp(3.1rem, 12.2vw, 11.4rem)',
              lineHeight: 0.88,
              color: 'var(--ink)',
            }}
          >
            MAULL IFANKA
          </h1>
        </div>

        {/* Portrait Cutout overlapping the giant masthead letters */}
        <div
          ref={portraitWrapRef}
          onPointerMove={handlePortraitMove}
          onPointerEnter={() => setHoverPortrait(true)}
          onPointerLeave={() => setHoverPortrait(false)}
          style={{ '--mx': '50%', '--my': '42%' }}
          className="hero-stagger relative z-20 -mt-6 flex items-end justify-center sm:-mt-16 md:-mt-24 lg:-mt-32"
        >
          {imgOk ? (
            <div className="relative inline-block overflow-hidden">
              {/* Base high-contrast monochrome print portrait */}
              <img
                src="/ifan.png"
                alt="Muhammad Ifan Sidiq Maulana"
                onError={() => setImgOk(false)}
                className="block max-h-[50vh] w-auto object-contain object-bottom sm:max-h-[58vh] lg:max-h-[63vh]"
                style={{ filter: 'grayscale(100%) contrast(1.12)' }}
              />

              {/* Interactive cursor halftone + orange-red duotone spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                style={{
                  opacity: hoverPortrait ? 1 : 0,
                  clipPath: 'circle(105px at var(--mx) var(--my))',
                }}
              >
                <img
                  src="/ifan.png"
                  alt=""
                  className="block h-full w-full object-contain object-bottom"
                  style={{ filter: 'grayscale(100%) contrast(1.45) sepia(100%) hue-rotate(-36deg) saturate(4.5)' }}
                />
                <div className="halftone-dots absolute inset-0 mix-blend-multiply opacity-75" />
              </div>
            </div>
          ) : (
            <div
              className="print-border print-shadow flex h-[280px] w-[220px] items-center justify-center font-editorial text-3xl font-bold"
              style={{ backgroundColor: 'var(--paper-alt)' }}
            >
              M. IFAN
            </div>
          )}
        </div>
      </div>

      {/* Bottom Corner Metadata + Primary Actions */}
      <div
        className="hero-stagger relative z-30 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-end gap-5 border-t pt-4 md:grid-cols-12"
        style={{ borderColor: 'var(--line)' }}
      >
        {/* Bottom-Left: Coordinates + Audio/Turntable Controls */}
        <div className="flex flex-wrap items-center gap-3 md:col-span-5">
          <span className="font-mono text-[10.5px] font-medium tracking-[0.1em] uppercase" style={{ color: 'var(--ink-muted)' }}>
            {t.heroCoordTag}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => vinylAudio.toggle()}
              aria-label={audioOn ? 'Mute vinyl ambient audio' : 'Play vinyl ambient audio'}
              className="print-border inline-flex min-h-[44px] items-center gap-1.5 px-3 font-mono text-[10.5px] font-medium uppercase transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
              style={{ backgroundColor: 'var(--paper-alt)' }}
            >
              {audioOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span>{audioOn ? 'LP ON' : 'LP OFF'}</span>
            </button>

            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="print-border inline-flex min-h-[44px] items-center px-3 font-mono text-[10.5px] font-medium uppercase transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
              >
                TURNTABLE
              </button>
            )}
          </div>
        </div>

        {/* Center scroll cue */}
        <div className="hidden justify-center md:col-span-2 md:flex">
          <a
            href="#about"
            className="inline-flex min-h-[44px] items-center font-mono text-[10px] tracking-[0.14em] uppercase transition-colors hover:text-[var(--accent-text)]"
            style={{ color: 'var(--ink-muted)' }}
          >
            ↓ {t.heroScrollCue.split(' ')[0]}
          </a>
        </div>

        {/* Bottom-Right: Editorial Bio Snippet + Direct Actions */}
        <div className="flex flex-col items-start gap-3 md:col-span-5 md:items-end">
          <p
            className="max-w-[44ch] text-sm leading-relaxed md:text-right"
            style={{ color: 'var(--ink-muted)' }}
          >
            {t.heroDesc}
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="#works"
              className="print-border print-shadow inline-flex min-h-[44px] items-center px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-transform hover:-translate-y-0.5 active:translate-y-0"
              style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
            >
              {t.cta1}
            </a>
            <a
              href="#contact"
              className="print-border inline-flex min-h-[44px] items-center px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
            >
              {t.cta2}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
