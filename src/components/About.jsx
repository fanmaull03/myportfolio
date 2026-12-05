import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../context/LangContext';
import { stats } from '../data/skills';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const { lang, t } = useLang();
  const sectionRef = useRef(null);
  const circlePathRef = useRef(null);
  const underlinePathRef = useRef(null);
  const strikePathRef = useRef(null);
  const oldPhraseRef = useRef(null);
  const newPhraseRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hand-drawn orange ink circle around keyword
      if (circlePathRef.current) {
        const len = circlePathRef.current.getTotalLength();
        gsap.set(circlePathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(circlePathRef.current, {
          strokeDashoffset: 0,
          duration: 1.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: circlePathRef.current,
            start: 'top 92%',
            once: true,
          },
        });
      }

      // 2. Hand-drawn underline under secondary phrase
      if (underlinePathRef.current) {
        const len = underlinePathRef.current.getTotalLength();
        gsap.set(underlinePathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(underlinePathRef.current, {
          strokeDashoffset: 0,
          duration: 0.85,
          delay: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: underlinePathRef.current,
            start: 'top 92%',
            once: true,
          },
        });
      }

      // 3. Editorial strikethrough across old cliché -> reveal real approach
      if (strikePathRef.current) {
        const len = strikePathRef.current.getTotalLength();
        gsap.set(strikePathRef.current, { strokeDasharray: len, strokeDashoffset: len });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: oldPhraseRef.current,
            start: 'top 76%',
            once: true,
          },
        });

        tl.to(strikePathRef.current, {
          strokeDashoffset: 0,
          duration: 0.95,
          ease: 'power2.inOut',
        })
          .to(
            oldPhraseRef.current,
            {
              opacity: 0.42,
              duration: 0.5,
              ease: 'power1.out',
            },
            '-=0.45'
          )
          .from(
            newPhraseRef.current,
            {
              y: 26,
              opacity: 0,
              duration: 0.75,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            '-=0.25'
          );
      }

      // 4. Sticky notes gentle tactile settle
      gsap.from('.manifesto-sticky', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'opacity,y',
        scrollTrigger: {
          trigger: '.manifesto-stickies-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [lang]);

  const stickyNotes = [
    {
      code: 'NOTE 01',
      title: lang === 'id' ? 'Web Engineering' : 'Web Engineering',
      body:
        lang === 'id'
          ? 'Membangun aplikasi full-stack produksi dengan React, Nuxt.js, Laravel, FastAPI, dan PostgreSQL.'
          : 'Shipping production full-stack web systems with React, Nuxt.js, Laravel, FastAPI, and PostgreSQL.',
      rotate: '-2deg',
      bg: 'var(--sticky)',
    },
    {
      code: 'NOTE 02',
      title: 'Computer Vision / OCR',
      body:
        lang === 'id'
          ? 'Pipeline OCR (EasyOCR), deteksi 468 landmark wajah MediaPipe, OpenCV, serta peramalan Prophet & CRISP-DM.'
          : 'EasyOCR pipelines, 468-point MediaPipe facial landmarks, OpenCV image processing, and Prophet forecasting.',
      rotate: '2.5deg',
      bg: 'var(--sticky-peach)',
    },
    {
      code: 'NOTE 03',
      title: lang === 'id' ? 'Arsitektur Sistem' : 'System Architecture',
      body:
        lang === 'id'
          ? 'Workflow AI-assisted development untuk iterasi cepat, debugging tajam, hingga deployment LMS Moodle 4.4.'
          : 'AI-assisted engineering workflow for lean iteration, reliable debugging, and live Moodle 4.4 LMS deployments.',
      rotate: '-1.5deg',
      bg: 'var(--sticky)',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="notebook-paper relative overflow-hidden border-b py-20 sm:py-28"
      style={{ borderColor: 'var(--ink)' }}
    >
      {/* Classic Vertical Red Notebook Margin Rule (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-8 hidden w-px lg:left-16 lg:block"
        style={{ backgroundColor: 'var(--margin-line)' }}
      />

      <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-10 lg:pl-24">
        {/* Chapter Masthead */}
        <div
          className="mb-12 flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-[11px] tracking-[0.16em] uppercase"
          style={{ borderColor: 'var(--ink)' }}
        >
          <span>CHAPTER 01 — {lang === 'id' ? 'MANIFESTO & PROFIL' : 'THE MANIFESTO'}</span>
          <span style={{ color: 'var(--ink-muted)' }}>P. 01 / 05</span>
        </div>

        {/* Part 1: Editorial Intro with Hand-Drawn Orange Circle */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase" style={{ color: 'var(--accent)' }}>
              {t.ebAbout}
            </p>

            <h2
              className="font-display-serif mt-3 text-[36px] leading-[1.08] font-bold sm:text-[54px]"
              style={{ color: 'var(--ink)' }}
            >
              {lang === 'id' ? (
                <>
                  Lahir dari rasa{' '}
                  <span className="relative inline-block px-2 italic">
                    penasaran,
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 260 88"
                      fill="none"
                      className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+24px)] overflow-visible"
                      preserveAspectRatio="none"
                    >
                      <path
                        ref={circlePathRef}
                        d="M 18 48 C 14 16, 110 4, 212 14 C 254 20, 260 56, 224 72 C 166 86, 36 84, 14 58 C 4 46, 16 28, 42 22"
                        stroke="var(--accent)"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{' '}
                  dirancang untuk{' '}
                  <span className="relative inline-block">
                    Full-Stack &amp; AI.
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 280 18"
                      fill="none"
                      className="pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full overflow-visible"
                      preserveAspectRatio="none"
                    >
                      <path
                        ref={underlinePathRef}
                        d="M 4 11 Q 78 3, 148 10 T 276 7"
                        stroke="var(--ink)"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </>
              ) : (
                <>
                  Driven by{' '}
                  <span className="relative inline-block px-2 italic">
                    curiosity,
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 250 88"
                      fill="none"
                      className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+24px)] overflow-visible"
                      preserveAspectRatio="none"
                    >
                      <path
                        ref={circlePathRef}
                        d="M 18 48 C 14 16, 110 4, 206 14 C 244 20, 250 56, 218 72 C 160 86, 34 84, 14 58 C 4 46, 16 28, 42 22"
                        stroke="var(--accent)"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{' '}
                  engineered for{' '}
                  <span className="relative inline-block">
                    Full-Stack &amp; AI.
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 280 18"
                      fill="none"
                      className="pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full overflow-visible"
                      preserveAspectRatio="none"
                    >
                      <path
                        ref={underlinePathRef}
                        d="M 4 11 Q 78 3, 148 10 T 276 7"
                        stroke="var(--ink)"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </>
              )}
            </h2>

            {/* Main Narrative Copy from translations.js */}
            <p
              className="mt-8 text-[16px] leading-[1.9] font-normal sm:text-[18px]"
              style={{ color: 'var(--ink)' }}
            >
              {t.aboutDesc}
            </p>

            {/* Quick Archival Stamp Strip */}
            <div className="mt-7 flex flex-wrap gap-2">
              {t.words.map((role) => (
                <span
                  key={role}
                  className="border px-3 py-1 font-mono text-[11px] font-medium tracking-[0.06em] uppercase"
                  style={{
                    borderColor: 'var(--ink)',
                    backgroundColor: 'var(--paper-alt)',
                    color: 'var(--ink)',
                  }}
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Taped Polaroid / Editorial Pull-Quote Note */}
          <div className="lg:col-span-5 lg:pt-6">
            <div
              className="ink-shadow relative mx-auto max-w-[380px] p-6"
              style={{
                backgroundColor: 'var(--paper-elevated)',
                transform: 'rotate(1.4deg)',
              }}
            >
              <div className="masking-tape" aria-hidden="true" />
              <div className="flex items-center justify-between border-b pb-2 font-mono text-[10px] tracking-[0.14em] uppercase" style={{ borderColor: 'var(--ink-faint)', color: 'var(--ink-muted)' }}>
                <span>FIELD NOTE // UNSOED</span>
                <span>PURWOKERTO, ID</span>
              </div>
              <blockquote className="font-editorial-serif mt-4 text-[26px] leading-[1.18] italic sm:text-[30px]" style={{ color: 'var(--ink)' }}>
                {lang === 'id'
                  ? '“Solusi terbaik tidak lahir dari menyalin template, melainkan dari memahami masalah sampai ke akarnya lalu mengirim sistem yang benar-benar bekerja.”'
                  : '“The best engineering comes from curiosity, not copy-pasting templates — understanding the problem deeply and shipping systems that actually run.”'}
              </blockquote>
              <div className="mt-5 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                <span>— MUHAMMAD IFAN S. M.</span>
                <span style={{ color: 'var(--accent)' }}>BNSP CERTIFIED</span>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: The Turning Point — Strikethrough Cliché -> Real Approach (from video 00:20-00:26) */}
        <div className="mt-20 border-t pt-14 sm:mt-24 sm:pt-16" style={{ borderColor: 'var(--ink-faint)' }}>
          <div className="font-mono text-[11px] tracking-[0.16em] uppercase" style={{ color: 'var(--ink-muted)' }}>
            {lang === 'id' ? 'TITIK BALIK // PENDEKATAN KERJA' : 'TURNING POINT // WORKING ETHOS'}
          </div>

          <div className="mt-6 max-w-[920px]">
            {/* Struck-through cliché — single line so the red SVG slash crosses cleanly */}
            <div ref={oldPhraseRef} className="relative inline-block max-w-full">
              <p
                className="font-display-serif m-0 leading-[1.1] font-bold sm:whitespace-nowrap"
                style={{
                  fontSize: 'clamp(1.65rem, 4.3vw, 4rem)',
                  color: 'var(--ink)',
                }}
              >
                {lang === 'id'
                  ? 'Sekadar pakai template?'
                  : 'Can I just use a template?'}
              </p>
              <svg
                aria-hidden="true"
                viewBox="0 0 820 40"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute top-1/2 left-0 h-8 w-full -translate-y-1/2 overflow-visible"
              >
                <path
                  ref={strikePathRef}
                  d="M -8 22 Q 210 14, 415 21 T 828 17"
                  stroke="var(--accent)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Replacement editorial correction with red caret */}
            <div ref={newPhraseRef} className="mt-4 flex items-start gap-3 sm:mt-6 sm:gap-5">
              <span
                aria-hidden="true"
                className="font-mono text-2xl font-bold sm:text-4xl"
                style={{ color: 'var(--accent)' }}
              >
                ^
              </span>
              <p
                className="font-display-serif m-0 text-[34px] leading-[1.05] font-bold italic sm:text-[60px] lg:text-[74px]"
                style={{ color: 'var(--ink)' }}
              >
                {lang === 'id'
                  ? 'Rancang, latih modelnya, dan rilis sampai production.'
                  : 'Architect, train, and ship systems that actually run.'}
              </p>
            </div>
          </div>
        </div>

        {/* Part 3: Three Tilted Yellow Sticky Notes (#F6E05E) */}
        <div className="manifesto-stickies-grid mt-20 grid grid-cols-1 gap-8 md:grid-cols-3">
          {stickyNotes.map((note) => (
            <div
              key={note.code}
              className="manifesto-sticky ink-shadow relative p-6 transition-transform duration-200 hover:rotate-0"
              style={{
                backgroundColor: note.bg,
                color: 'var(--sticky-ink)',
                transform: `rotate(${note.rotate})`,
              }}
            >
              <div className="masking-tape" aria-hidden="true" />
              <div className="flex items-center justify-between border-b border-[#111111]/25 pb-2 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase">
                <span>{note.code}</span>
                <span>FOCUS</span>
              </div>
              <h3 className="font-display-serif mt-3 text-2xl leading-tight font-bold">
                {note.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] font-medium text-[#111111]/90">
                {note.body}
              </p>
            </div>
          ))}
        </div>

        {/* Part 4: Real Portfolio Stats Ledger from skills.js */}
        <div
          className="mt-16 grid grid-cols-2 border-t border-l sm:grid-cols-4"
          style={{ borderColor: 'var(--ink)' }}
        >
          {stats.map((st, idx) => (
            <div
              key={st.labelKey}
              className="border-r border-b p-5 sm:p-6"
              style={{
                borderColor: 'var(--ink)',
                backgroundColor: idx % 2 === 0 ? 'var(--paper)' : 'var(--paper-alt)',
              }}
            >
              <div className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                METRIC 0{idx + 1}
              </div>
              <div className="font-display-serif mt-2 text-4xl font-black sm:text-5xl" style={{ color: 'var(--ink)' }}>
                {st.value}
              </div>
              <div className="mt-1.5 font-mono text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>
                {t[st.labelKey]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
