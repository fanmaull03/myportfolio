import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { useLang } from '../context/LangContext';

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_SEGMENTS = [
  {
    word: 'ARCHITECT',
    code: '01 // STRUCTURE',
    note: 'Clean APIs & data models',
    bg: 'var(--sticky)',
    color: '#111111',
    rotate: '-3deg',
  },
  {
    word: 'TRAIN',
    code: '02 // AI & ML',
    note: 'OCR, CV & time-series models',
    bg: 'var(--accent)',
    color: '#111111',
    rotate: '3deg',
  },
  {
    word: 'BUILD',
    code: '03 // FULL-STACK',
    note: 'React, Nuxt, Laravel & FastAPI',
    bg: 'var(--paper)',
    color: 'var(--ink)',
    rotate: '-2deg',
  },
  {
    word: 'SHIP',
    code: '04 // PRODUCTION',
    note: 'Tested & live for real users',
    bg: 'var(--ink)',
    color: 'var(--paper)',
    rotate: '2deg',
  },
];

export default function TextMarquee() {
  const { t } = useLang();
  const wrapRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !wrapRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    // Desktop (>= 768px): pinned horizontal scrollytelling
    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        const getDistance = () =>
          Math.max(0, (trackRef.current?.scrollWidth ?? 0) - window.innerWidth + 64);

        gsap.to(trackRef.current, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top top',
            end: () => `+=${Math.max(700, getDistance())}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      }, wrapRef);

      // Recalculate once web fonts finish loading so track scrollWidth is exact
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={wrapRef}
      aria-label={t.manifestoEyebrow}
      className="relative z-10 overflow-hidden border-b"
      style={{
        backgroundColor: 'var(--paper-alt)',
        borderColor: 'var(--line)',
        color: 'var(--ink)',
      }}
    >
      {/* Desktop Pinned Horizontal Track (clean clearance below 64px fixed Navbar) */}
      <div className="hidden h-[100dvh] flex-col justify-between pt-24 pb-8 md:flex">
        <div className="mx-auto flex w-full max-w-[1400px] shrink-0 items-center justify-between gap-4 px-8 lg:px-10">
          <p
            className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
            style={{ color: 'var(--accent-text)' }}
          >
            {t.manifestoEyebrow}
          </p>
          <p
            className="font-mono text-[11px] tracking-[0.1em] uppercase"
            style={{ color: 'var(--ink-muted)' }}
          >
            {t.manifestoSub}
          </p>
        </div>

        <div className="flex flex-1 items-center overflow-hidden">
          <div
            ref={trackRef}
            className="flex w-max items-center gap-12 px-10 will-change-transform lg:px-14"
          >
            {MANIFESTO_SEGMENTS.map((seg) => (
              <div key={seg.word} className="flex shrink-0 items-center gap-10">
                <span
                  className="font-editorial font-black uppercase select-none whitespace-nowrap"
                  style={{
                    fontSize: 'clamp(6rem, 15vw, 13.5rem)',
                    lineHeight: 0.92,
                    color: 'var(--ink)',
                  }}
                >
                  {seg.word}
                </span>

                {/* Monospace editorial sticker & small note between giant words */}
                <div
                  className="print-border print-shadow flex w-[210px] shrink-0 flex-col gap-2 p-4"
                  style={{
                    backgroundColor: seg.bg,
                    color: seg.color,
                    transform: `rotate(${seg.rotate})`,
                  }}
                >
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase opacity-80">
                    {seg.code}
                  </span>
                  <span className="font-editorial text-lg leading-snug font-bold italic">
                    {seg.note}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="font-editorial leading-none font-light select-none"
                  style={{
                    fontSize: 'clamp(4rem, 9vw, 8rem)',
                    color: 'var(--accent)',
                  }}
                >
                  /
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mx-auto flex w-full max-w-[1400px] shrink-0 items-center justify-between px-8 font-mono text-[10px] tracking-[0.14em] uppercase lg:px-10"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span>PRESS PROOF // 03</span>
          <span>KEEP SCROLLING →</span>
        </div>
      </div>

      {/* Mobile Reflow (< 768px): Comfortable vertical print stack, zero scroll-hijack */}
      <div className="px-5 py-16 md:hidden">
        <p
          className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
          style={{ color: 'var(--accent-text)' }}
        >
          {t.manifestoEyebrow}
        </p>
        <p className="mt-2 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
          {t.manifestoSub}
        </p>

        <div className="mt-8 space-y-6">
          {MANIFESTO_SEGMENTS.map((seg) => (
            <div
              key={seg.word}
              className="border-t pt-5"
              style={{ borderColor: 'var(--line)' }}
            >
              <p
                className="font-editorial font-black uppercase"
                style={{ fontSize: 'clamp(2.8rem, 15vw, 4.4rem)', lineHeight: 0.94 }}
              >
                {seg.word}
              </p>
              <div
                className="print-border print-shadow mt-3 inline-flex flex-col gap-1 px-4 py-3"
                style={{ backgroundColor: seg.bg, color: seg.color }}
              >
                <span className="font-mono text-[10px] font-semibold tracking-[0.12em] uppercase">
                  {seg.code}
                </span>
                <span className="font-editorial text-base font-bold italic">{seg.note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
