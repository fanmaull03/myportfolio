import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Disc3, Pause, Play } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { social } from '../data/social';
import { vinylAudio } from '../lib/vinylAudio';

export default function Hero() {
  const { lang, t } = useLang();
  const sectionRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 50, y: 45, active: false });
  const [isPlaying, setIsPlaying] = useState(() => vinylAudio.isPlaying());

  useEffect(() => vinylAudio.subscribe(setIsPlaying), []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-portrait', {
        y: 52,
        opacity: 0,
        duration: 1.05,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e) => {
    const rect = portraitWrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setCursor((prev) => ({ ...prev, active: false }));
  };

  const coverToc = [
    { num: '01', href: '#about', label: lang === 'id' ? 'Manifesto & Profil' : 'The Manifesto' },
    { num: '02', href: '#works', label: lang === 'id' ? 'Karya Pilihan' : 'Selected Works' },
    { num: '03', href: '#index', label: lang === 'id' ? 'Indeks & Sertifikasi' : 'Technical Index' },
    { num: '04', href: '#contact', label: lang === 'id' ? 'Kontak & Tiket' : 'Boarding Pass' },
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b pt-20"
      style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper)' }}
    >
      {/* Top Corner Editorial Metadata Bar */}
      <div className="hero-stagger relative z-30 mx-auto flex w-full max-w-[1380px] flex-wrap items-center justify-between gap-2 px-4 pt-3 font-mono text-[10px] tracking-[0.14em] uppercase sm:px-8 sm:text-[11px]">
        <span>INFORMATICS UNDERGRADUATE — UNSOED</span>
        <span className="hidden md:inline" style={{ color: 'var(--ink-muted)' }}>
          ISSUE 001 // EDITION 2026
        </span>
        <span>FULL-STACK WEB &amp; AI ENGINEER</span>
      </div>

      {/* Main Magazine Cover Stage */}
      <div className="relative mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-end px-4 pt-6 sm:px-8">
        {/* Giant Background Masthead Typography (z-10) */}
        <div
          aria-label="Maull Ifanka"
          className="hero-stagger pointer-events-none relative z-10 w-full select-none text-center"
        >
          <h1
            className="font-display-serif m-0 w-full font-black uppercase leading-[0.84]"
            style={{
              fontSize: 'clamp(3.15rem, 11.4vw, 10.75rem)',
              letterSpacing: '-0.035em',
              color: 'var(--ink)',
            }}
          >
            MAULL IFANKA
          </h1>
        </div>

        {/* Lower Magazine Cover Layout: Left TOC | Center Layered Portrait (z-20) | Right Editorial Deck */}
        <div className="relative mt-2 grid grid-cols-1 items-end gap-8 pb-0 md:mt-[-5.2vw] md:grid-cols-12 md:gap-4">
          {/* Left Column: Magazine Issue Index */}
          <div className="hero-stagger order-2 flex flex-col justify-between gap-6 pb-8 md:order-1 md:col-span-3 md:pb-12">
            <div className="space-y-3">
              {coverToc.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="group block border-b pb-2 transition-colors hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--ink-faint)' }}
                >
                  <div className="font-mono text-[10px] tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
                    {item.num}
                  </div>
                  <div className="font-display-serif text-lg leading-tight font-medium transition-colors group-hover:text-[var(--accent)] sm:text-xl">
                    {item.label}
                  </div>
                </a>
              ))}
            </div>

            <div className="space-y-3 font-mono text-[10px] leading-relaxed tracking-[0.12em] uppercase" style={{ color: 'var(--ink-muted)' }}>
              <button
                type="button"
                onClick={() => vinylAudio.toggle()}
                className="ink-btn inline-flex items-center gap-2 px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase"
              >
                <Disc3 size={13} className={isPlaying ? 'animate-vinyl-spin-fast' : ''} style={{ color: isPlaying ? 'var(--accent)' : 'currentColor' }} />
                <span>{isPlaying ? 'NOW PLAYING · SIDE A' : 'PLAY VINYL TRACK'}</span>
                {isPlaying ? <Pause size={11} /> : <Play size={11} />}
              </button>

              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2" style={{ backgroundColor: 'var(--accent)' }} />
                  <span>{t.status}</span>
                </div>
                <div className="mt-1">7°23&apos;S 109°21&apos;E // PURBALINGGA, ID</div>
              </div>
            </div>
          </div>

          {/* Center Column: Cutout Portrait Layered OVER Giant Serif Title (z-20) */}
          <div className="hero-portrait order-1 relative z-20 flex justify-center md:order-2 md:col-span-6">
            <div
              ref={portraitWrapRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="group relative flex w-full max-w-[440px] cursor-crosshair items-end justify-center sm:max-w-[500px]"
            >
              {/* Base Editorial High-Contrast Monochrome Portrait */}
              <img
                src="/ifan.png"
                alt="Muhammad Ifan Sidiq Maulana portrait"
                className="relative z-10 block max-h-[54vh] w-auto object-contain object-bottom transition-[filter] duration-300 select-none sm:max-h-[66vh]"
                style={{
                  filter: 'grayscale(100%) contrast(1.14) brightness(1.02)',
                }}
              />

              {/* Interactive Hover Layer: Duotone Orange #FF4D2A + High-Contrast Halftone Peel around cursor */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center transition-opacity duration-300"
                style={{
                  opacity: cursor.active ? 1 : 0,
                  WebkitMaskImage: `radial-gradient(circle 125px at ${cursor.x}% ${cursor.y}%, #000 0%, rgba(0,0,0,0.92) 55%, transparent 100%)`,
                  maskImage: `radial-gradient(circle 125px at ${cursor.x}% ${cursor.y}%, #000 0%, rgba(0,0,0,0.92) 55%, transparent 100%)`,
                }}
              >
                <div className="relative flex items-end justify-center">
                  <img
                    src="/ifan.png"
                    alt=""
                    className="block max-h-[54vh] w-auto object-contain object-bottom select-none sm:max-h-[66vh]"
                    style={{
                      filter:
                        'grayscale(100%) sepia(100%) hue-rotate(-34deg) saturate(540%) contrast(1.38) brightness(0.95)',
                    }}
                  />
                  {/* Halftone print screen overlay constrained to cursor zone */}
                  <div className="halftone-overlay absolute inset-0 mix-blend-multiply opacity-65" />
                </div>
              </div>

              {/* Subtle topographic ripple SVG ring following cursor */}
              {cursor.active && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute z-30 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed"
                  style={{
                    left: `${cursor.x}%`,
                    top: `${cursor.y}%`,
                    borderColor: 'var(--accent)',
                  }}
                />
              )}
            </div>
          </div>

          {/* Right Column: Editorial Italic Statement + Actions */}
          <div className="hero-stagger order-3 flex flex-col justify-between gap-6 pb-8 text-left md:col-span-3 md:pb-12 md:text-right">
            <div>
              <p className="font-editorial-serif text-[26px] leading-[1.12] italic sm:text-[32px]">
                {t.heroDesc}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5 md:justify-end">
                <a
                  href="#works"
                  onClick={(e) => scrollToSection(e, '#works')}
                  className="ink-btn-accent inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase"
                >
                  <span>{t.cta1}</span>
                  <ArrowDownRight size={13} />
                </a>
                <a
                  href={social.cv}
                  download="CV_MuhammadIfanSidiqMaulanaa_ATS.pdf"
                  className="ink-btn inline-flex items-center px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase"
                >
                  {t.cta3}
                </a>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t pt-3 font-mono text-[10px] tracking-[0.14em] uppercase md:justify-end" style={{ borderColor: 'var(--ink-faint)', color: 'var(--ink-muted)' }}>
              <span>{lang === 'id' ? 'ARAHKAN KE FOTO' : 'MOVE TO PEEL'}</span>
              <span>↓ SCROLL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
