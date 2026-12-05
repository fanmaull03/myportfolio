import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../context/LangContext';

gsap.registerPlugin(ScrollTrigger);

export default function TextMarquee() {
  const { lang } = useLang();
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Enable GSAP pinned horizontal scroll strictly on md+ (>= 768px)
      mm.add('(min-width: 768px)', () => {
        const track = trackRef.current;
        const wrapper = wrapperRef.current;
        if (!track || !wrapper) return;

        const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth);

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top top',
            end: () => `+=${getScrollAmount() + 260}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });

      return () => mm.revert();
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={wrapperRef}
      aria-label="Horizontal Manifesto"
      className="relative overflow-hidden border-b"
      style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper)' }}
    >
      {/* Desktop Pinned Horizontal Scrollytelling Stage */}
      <div className="hidden md:flex md:min-h-screen md:flex-col md:justify-between md:py-20">
        {/* Top Interlude Header */}
        <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between px-8 font-mono text-[11px] tracking-[0.16em] uppercase">
          <span>CHAPTER 03 — {lang === 'id' ? 'INTERLUDE MANIFESTO' : 'INTERLUDE // WHY I BUILD'}</span>
          <span style={{ color: 'var(--ink-muted)' }}>P. 03 / 05</span>
        </div>

        {/* Lead-in editorial subtitle */}
        <div className="mx-auto w-full max-w-[1380px] px-8 pt-4">
          <p className="font-editorial-serif text-4xl italic lg:text-5xl" style={{ color: 'var(--ink)' }}>
            {lang === 'id' ? 'Fokus pada sistem yang benar-benar berjalan.' : "I'm here for the work that runs."}
          </p>
        </div>

        {/* Horizontal Scrolling Giant Typographic Track */}
        <div className="relative my-auto w-full overflow-visible py-8">
          {/* Typographic Cap-height & Baseline Print Guides */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[24%] h-px"
            style={{ backgroundColor: 'var(--ink-faint)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[24%] h-px"
            style={{ backgroundColor: 'var(--ink-faint)' }}
          />

          <div
            ref={trackRef}
            className="flex w-max items-center gap-12 pr-[18vw] pl-[6vw] will-change-transform"
          >
            {/* WORD 1: ARCHITECT */}
            <span
              className="font-display-serif font-black uppercase leading-[0.86] select-none"
              style={{ fontSize: '18vw', letterSpacing: '-0.04em', color: 'var(--ink)' }}
            >
              ARCHITECT
            </span>

            {/* Taped Sticker 01: Orange Asterisk */}
            <div
              className="ink-shadow relative flex h-[170px] w-[170px] shrink-0 flex-col items-center justify-center p-4 lg:h-[205px] lg:w-[205px]"
              style={{ backgroundColor: 'var(--accent)', transform: 'rotate(-4deg)' }}
            >
              <div className="masking-tape" aria-hidden="true" />
              <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none">
                <path
                  d="M40 8V72M8 40H72M17 17L63 63M63 17L17 63"
                  stroke="#111111"
                  strokeWidth="7.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute bottom-2.5 left-3 font-mono text-[10px] font-bold tracking-[0.14em] text-[#111111]">
                NO. 01
              </span>
            </div>

            <span className="font-display-serif text-[12vw] leading-none" style={{ color: 'var(--accent)' }}>
              —
            </span>

            {/* WORD 2: TRAIN */}
            <span
              className="font-display-serif font-black italic uppercase leading-[0.86] select-none"
              style={{ fontSize: '18vw', letterSpacing: '-0.04em', color: 'var(--ink)' }}
            >
              TRAIN
            </span>

            {/* Editorial Side Note + Taped Sticker 02: Yellow Spiral */}
            <div className="flex shrink-0 flex-col items-center gap-4">
              <span className="font-editorial-serif text-2xl italic" style={{ color: 'var(--ink-muted)' }}>
                {lang === 'id' ? 'substansi di atas sensasi' : 'substance over spectacle'}
              </span>
              <div
                className="ink-shadow relative flex h-[170px] w-[170px] shrink-0 flex-col items-center justify-center p-4 lg:h-[205px] lg:w-[205px]"
                style={{ backgroundColor: 'var(--sticky)', transform: 'rotate(3.5deg)' }}
              >
                <div className="masking-tape" aria-hidden="true" />
                <svg viewBox="0 0 90 90" className="h-20 w-20" fill="none">
                  <path
                    d="M46 46 C46 40, 54 40, 54 46 C54 56, 36 58, 34 46 C31 30, 58 26, 64 44 C70 64, 30 74, 22 48 C16 24, 48 12, 70 26"
                    stroke="#111111"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute bottom-2.5 left-3 font-mono text-[10px] font-bold tracking-[0.14em] text-[#111111]">
                  NO. 02
                </span>
              </div>
            </div>

            <span className="font-display-serif text-[12vw] leading-none" style={{ color: 'var(--accent)' }}>
              —
            </span>

            {/* WORD 3: BUILD */}
            <span
              className="font-display-serif font-black uppercase leading-[0.86] select-none"
              style={{ fontSize: '18vw', letterSpacing: '-0.04em', color: 'var(--ink)' }}
            >
              BUILD
            </span>

            {/* Taped Sticker 03: Archival Blue Stamp */}
            <div
              className="ink-shadow relative flex h-[170px] w-[170px] shrink-0 flex-col items-center justify-center p-4 lg:h-[205px] lg:w-[205px]"
              style={{ backgroundColor: 'var(--sticky-blue)', transform: 'rotate(-3deg)' }}
            >
              <div className="masking-tape" aria-hidden="true" />
              <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none">
                <path
                  d="M27 28 L13 40 L27 52 M53 28 L67 40 L53 52 M45 20 L35 60"
                  stroke="#111111"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="absolute bottom-2.5 left-3 font-mono text-[10px] font-bold tracking-[0.14em] text-[#111111]">
                NO. 03
              </span>
            </div>

            <span className="font-display-serif text-[12vw] leading-none" style={{ color: 'var(--accent)' }}>
              —
            </span>

            {/* WORD 4: SHIP */}
            <span
              className="font-display-serif font-black italic uppercase leading-[0.86] select-none"
              style={{ fontSize: '18vw', letterSpacing: '-0.04em', color: 'var(--ink)' }}
            >
              SHIP
            </span>

            <span className="font-display-serif text-[12vw] leading-none" style={{ color: 'var(--accent)' }}>
              —
            </span>

            {/* Closing Editorial Tag */}
            <div className="ink-shadow shrink-0 px-6 py-5" style={{ backgroundColor: 'var(--paper-alt)' }}>
              <div className="font-mono text-[10px] tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
                SHIPPED TO PRODUCTION
              </div>
              <div className="font-display-serif mt-1 text-2xl font-bold">
                {lang === 'id' ? 'Siap dipakai pengguna nyata.' : 'Built to last in real production.'}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between px-8 font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
          <span>SCROLL DOWN TO ADVANCE ROLL →</span>
          <span>FULL-STACK · AI/ML · DATA</span>
        </div>
      </div>

      {/* Mobile Responsive Version (< 768px — No ScrollTrigger Pin Hijack) */}
      <div className="px-5 py-16 md:hidden">
        <div
          className="mb-8 flex items-center justify-between border-b pb-3 font-mono text-[10px] tracking-[0.16em] uppercase"
          style={{ borderColor: 'var(--ink)' }}
        >
          <span>CHAPTER 03 — MANIFESTO</span>
          <span style={{ color: 'var(--ink-muted)' }}>P. 03 / 05</span>
        </div>

        <p className="font-editorial-serif text-3xl italic" style={{ color: 'var(--ink)' }}>
          {lang === 'id' ? 'Fokus pada sistem yang benar-benar berjalan.' : "I'm here for the work that runs."}
        </p>

        <div className="mt-8 space-y-4">
          {[
            { word: 'ARCHITECT', note: 'NO. 01 // SYSTEM DESIGN', bg: 'var(--accent)', color: '#111111' },
            { word: 'TRAIN', note: 'NO. 02 // AI & FORECASTING', bg: 'var(--sticky)', color: '#111111' },
            { word: 'BUILD', note: 'NO. 03 // FULL-STACK CODE', bg: 'var(--sticky-blue)', color: '#111111' },
            { word: 'SHIP', note: 'NO. 04 // PRODUCTION LIVE', bg: 'var(--paper-alt)', color: 'var(--ink)' },
          ].map((item, idx) => (
            <div
              key={item.word}
              className="ink-shadow flex items-center justify-between px-4 py-4"
              style={{ backgroundColor: idx % 2 === 0 ? 'var(--paper-elevated)' : 'var(--paper-alt)' }}
            >
              <span
                className={`font-display-serif text-4xl font-black uppercase ${idx % 2 === 1 ? 'italic' : ''}`}
              >
                {item.word}
              </span>
              <span
                className="border px-2 py-1 font-mono text-[9px] font-bold tracking-[0.1em] uppercase"
                style={{ borderColor: 'var(--ink)', backgroundColor: item.bg, color: item.color }}
              >
                {item.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
