import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { useLang } from '../context/LangContext';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const { t } = useLang();
  const sectionRef = useRef(null);
  const circlePathRef = useRef(null);
  const strikePathRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const circle = circlePathRef.current;
      const strike = strikePathRef.current;

      if (circle) {
        const len = circle.getTotalLength();
        gsap.set(circle, {
          strokeDasharray: len,
          strokeDashoffset: prefersReduced ? 0 : len,
        });
        if (!prefersReduced) {
          gsap.to(circle, {
            strokeDashoffset: 0,
            duration: 1.0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: circle,
              start: 'top 80%',
              once: true,
            },
          });
        }
      }

      if (strike) {
        const len = strike.getTotalLength();
        gsap.set(strike, {
          strokeDasharray: len,
          strokeDashoffset: prefersReduced ? 0 : len,
        });
        if (!prefersReduced) {
          gsap.to(strike, {
            strokeDashoffset: 0,
            duration: 0.9,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: strike,
              start: 'top 82%',
              once: true,
            },
          });
        }
      }

      if (!prefersReduced) {
        gsap.from('.manifesto-note', {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.manifesto-notes-grid',
            start: 'top 84%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const rotations = ['-rotate-2', 'rotate-2', '-rotate-1'];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="ruled-paper relative border-b px-5 py-20 sm:px-10 sm:py-28 lg:px-20 lg:py-36"
      style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
    >
      <div className="mx-auto max-w-[1220px] pl-5 sm:pl-12">
        <p
          className="mb-5 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
          style={{ color: 'var(--accent-text)' }}
        >
          {t.ebAbout}
        </p>

        {/* Big Editorial Manifesto Headline with GSAP-drawn Orange Circle */}
        <h2
          className="font-editorial max-w-[20ch] font-bold"
          style={{
            fontSize: 'clamp(2.2rem, 5.2vw, 4.4rem)',
            lineHeight: 1.12,
          }}
        >
          {t.aboutHeadlineStart}{' '}
          <span className="relative inline-block px-2">
            <span className="editorial-italic font-bold">{t.aboutHeadlineCircle}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 320 96"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+24px)]"
            >
              <path
                ref={circlePathRef}
                d="M 28 18 C 96 3, 252 6, 298 30 C 322 44, 304 78, 240 87 C 156 98, 34 91, 14 64 C -2 41, 16 20, 52 13"
                stroke="#FF4D2A"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </span>{' '}
          {t.aboutHeadlineEnd}
        </h2>

        {/* Proofread Strikethrough Replacement Block */}
        <div
          className="mt-10 border-y py-8 sm:mt-14 sm:py-10"
          style={{ borderColor: 'var(--line-soft)' }}
        >
          <div className="relative inline-block max-w-full">
            <p
              className="font-editorial text-xl font-medium opacity-60 sm:text-2xl lg:text-3xl"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t.aboutOldPhrase}
            </p>
            <svg
              aria-hidden="true"
              viewBox="0 0 760 28"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-1/2 -left-1 h-6 w-[calc(100%+8px)] -translate-y-1/2"
            >
              <path
                ref={strikePathRef}
                d="M 2 15 C 210 10, 510 19, 758 13"
                stroke="#FF4D2A"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="mt-4 flex items-start gap-3">
            <span
              aria-hidden="true"
              className="font-mono text-2xl font-bold sm:text-3xl"
              style={{ color: 'var(--accent)' }}
            >
              ^
            </span>
            <p
              className="editorial-italic text-2xl font-semibold sm:text-3xl lg:text-4xl"
              style={{ color: 'var(--ink)' }}
            >
              {t.aboutNewPhrase}
            </p>
          </div>
        </div>

        {/* Profile Narrative + Yellow Paper Sticky Notes */}
        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p
              className="mb-3 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
              style={{ color: 'var(--ink-muted)' }}
            >
              EDITORIAL NOTE // {t.location}
            </p>
            <p
              className="max-w-[58ch] text-[16.5px] leading-[1.85] sm:text-[17.5px]"
              style={{ color: 'var(--ink)' }}
            >
              {t.aboutDesc}
            </p>
          </div>

          {/* 3 Tilted Yellow Paper Sticky Notes */}
          <div className="manifesto-notes-grid grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1 xl:grid-cols-3">
            {t.stickyNotes.map((note, idx) => (
              <aside
                key={note.code}
                className={`manifesto-note print-border print-shadow flex flex-col justify-between p-5 transition-transform duration-200 hover:rotate-0 ${rotations[idx % rotations.length]}`}
                style={{
                  backgroundColor: 'var(--sticky)',
                  color: 'var(--sticky-ink)',
                }}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between border-b border-[#111111]/30 pb-2 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase">
                    <span>{note.code}</span>
                    <span>PIN</span>
                  </div>
                  <h3 className="font-editorial text-xl leading-snug font-bold">
                    {note.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#111111]/90">
                    {note.body}
                  </p>
                </div>
              </aside>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
