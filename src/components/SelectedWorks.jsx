import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { useLang } from '../context/LangContext';
import { useProjects } from '../hooks/usePortfolioData';
import { worksFilters } from '../data/skills';
import ProjectModal from './ProjectModal';

const CARD_ROTATIONS = [0, -2.4, 2.1, -1.6, 2.8, -1.2, 1.8];

export default function SelectedWorks({ standalone = false }) {
  const { lang, t } = useLang();
  const { projects, loading, error } = useProjects();
  const [filter, setFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [tossDir, setTossDir] = useState(null); // 'left' | 'right' | null
  const [selectedProject, setSelectedProject] = useState(null);
  const dragStartRef = useRef(null);
  const [dragOffset, setDragOffset] = useState(0);

  const filtered = useMemo(
    () => projects.filter((p) => filter === 'all' || p.cats.includes(filter)),
    [projects, filter]
  );

  // Reset deck position when filter changes
  useEffect(() => {
    setActiveIndex(0);
    setTossDir(null);
    setDragOffset(0);
  }, [filter]);

  const safeIndex = filtered.length > 0 ? activeIndex % filtered.length : 0;
  const activeProject = filtered[safeIndex] || null;

  const triggerStep = (direction) => {
    if (filtered.length <= 1 || tossDir) return;
    setTossDir(direction);
    setTimeout(() => {
      setActiveIndex((prev) =>
        direction === 'left'
          ? (prev + 1) % filtered.length
          : (prev - 1 + filtered.length) % filtered.length
      );
      setTossDir(null);
      setDragOffset(0);
    }, 260);
  };

  const handlePointerDown = (e) => {
    // Do not start drag if user clicked a button or anchor inside card
    if (e.target.closest('button, a')) return;
    dragStartRef.current = e.clientX;
  };

  const handlePointerMove = (e) => {
    if (dragStartRef.current === null) return;
    setDragOffset(e.clientX - dragStartRef.current);
  };

  const handlePointerUp = () => {
    if (dragStartRef.current === null) return;
    const delta = dragOffset;
    dragStartRef.current = null;

    if (Math.abs(delta) > 65) {
      triggerStep(delta < 0 ? 'left' : 'right');
    } else {
      setDragOffset(0);
    }
  };

  // Build ordered visible stack (top 4 cards)
  const visibleStack = useMemo(() => {
    if (filtered.length === 0) return [];
    const count = Math.min(4, filtered.length);
    return Array.from({ length: count }, (_, offset) => {
      const idx = (safeIndex + offset) % filtered.length;
      return { project: filtered[idx], originalIdx: idx, stackPos: offset };
    }).reverse(); // render bottom-to-top so top card is last in DOM
  }, [filtered, safeIndex]);

  return (
    <section
      id="works"
      className={`relative border-b ${standalone ? 'pt-28 pb-24' : 'py-20 sm:py-28'}`}
      style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper)' }}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Chapter Header */}
        <div
          className="mb-10 flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-[11px] tracking-[0.16em] uppercase"
          style={{ borderColor: 'var(--ink)' }}
        >
          <span>CHAPTER 02 — {lang === 'id' ? 'KARYA PILIHAN' : 'SELECTED WORKS'}</span>
          <span style={{ color: 'var(--ink-muted)' }}>
            {standalone ? `ARCHIVE CATALOG (${filtered.length})` : 'P. 02 / 05'}
          </span>
        </div>

        {/* Title Row + Handwritten Hint (mirrors alhadad.dev video 00:28) */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
              {lang === 'id' ? '02 — PORTOFOLIO' : '02 — PORTFOLIO'}
            </p>
            <h2 className="font-display-serif mt-2 text-[42px] leading-[1] font-bold sm:text-[62px]">
              {t.tWorks}.
            </h2>
          </div>

          {!standalone && (
            <div className="flex items-center gap-3 self-start md:self-end">
              <svg
                aria-hidden="true"
                viewBox="0 0 64 40"
                fill="none"
                className="h-9 w-14 shrink-0"
              >
                <path
                  d="M 58 8 C 40 6, 22 14, 10 30"
                  stroke="var(--ink)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path
                  d="M 10 21 L 9 31 L 19 29"
                  stroke="var(--ink)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-editorial-serif text-xl italic" style={{ color: 'var(--ink-muted)' }}>
                {lang === 'id' ? 'geser kartu, inspeksi detailnya' : 'flip through, pull one out'}
              </span>
            </div>
          )}
        </div>

        {/* Archival Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {worksFilters.map((f) => {
            const isActive = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className="border px-3.5 py-2 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors"
                style={{
                  borderColor: 'var(--ink)',
                  backgroundColor: isActive ? 'var(--ink)' : 'var(--paper)',
                  color: isActive ? 'var(--paper)' : 'var(--ink)',
                  boxShadow: isActive ? 'var(--hard-shadow-sm)' : 'none',
                }}
              >
                {t[f.labelKey]}
              </button>
            );
          })}
        </div>

        {/* Loading / Error / Empty States */}
        {loading ? (
          <div className="ink-shadow mt-12 p-12 text-center font-mono text-xs uppercase" style={{ backgroundColor: 'var(--paper-alt)' }}>
            {t.worksLoading}
          </div>
        ) : error ? (
          <div className="ink-shadow mt-12 p-12 text-center font-mono text-xs uppercase" style={{ backgroundColor: 'var(--paper-alt)' }}>
            {t.worksError}
          </div>
        ) : filtered.length === 0 ? (
          <div className="ink-shadow mt-12 p-12 text-center font-mono text-xs uppercase" style={{ backgroundColor: 'var(--paper-alt)' }}>
            {t.worksEmpty}
          </div>
        ) : standalone ? (
          /* Standalone /works Full Editorial Catalog Grid */
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => (
              <article
                key={project.slug}
                className="ink-shadow flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
                style={{ backgroundColor: 'var(--paper-elevated)' }}
              >
                <div>
                  <div
                    className="flex items-center justify-between border-b px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] uppercase"
                    style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
                  >
                    <span className="font-semibold">ARCHIVE #{String(idx + 1).padStart(2, '0')}</span>
                    <span style={{ color: 'var(--ink-muted)' }}>{project.cats.join(' / ')}</span>
                  </div>

                  <div
                    className="relative aspect-[16/10] w-full overflow-hidden border-b"
                    style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
                  >
                    {project.images?.[0] ? (
                      <img
                        src={project.images[0]}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
                          SPECIFICATION FILE
                        </span>
                        <span className="font-display-serif mt-2 text-2xl font-bold">{project.title}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <h3 className="font-display-serif text-2xl leading-tight font-bold">{project.title}</h3>
                    <p
                      className="mt-2.5 line-clamp-3 text-[13.5px] leading-[1.65]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {project.desc[lang]}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.map((tc) => (
                        <span
                          key={tc}
                          className="border px-2 py-0.5 font-mono text-[10px] uppercase"
                          style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper)' }}
                        >
                          {tc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t p-4" style={{ borderColor: 'var(--ink)' }}>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="ink-btn flex w-full items-center justify-center gap-2 py-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                  >
                    <span>{lang === 'id' ? 'INSPEKSI STUDI KASUS' : 'INSPECT CASE STUDY'}</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Homepage Interactive Physical Card Deck */
          <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left / Center: Physical Stacked Card Deck */}
            <div className="lg:col-span-7">
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative mx-auto h-[490px] w-full max-w-[540px] touch-pan-y select-none sm:h-[530px]"
              >
                {visibleStack.map(({ project, originalIdx, stackPos }) => {
                  const isTop = stackPos === 0;
                  const baseRot = CARD_ROTATIONS[originalIdx % CARD_ROTATIONS.length];
                  const stackRot = isTop ? 0 : baseRot || (stackPos % 2 === 0 ? 2 : -2);
                  const translateY = stackPos * 10;
                  const translateX = stackPos * 6;
                  const scale = 1 - stackPos * 0.032;

                  let transform = `translate3d(${translateX}px, ${translateY}px, 0) rotate(${stackRot}deg) scale(${scale})`;
                  let opacity = 1 - stackPos * 0.14;

                  if (isTop && tossDir) {
                    const dirSign = tossDir === 'left' ? -1 : 1;
                    transform = `translate3d(${dirSign * 420}px, -28px, 0) rotate(${dirSign * 14}deg) scale(0.95)`;
                    opacity = 0;
                  } else if (isTop && dragOffset !== 0) {
                    transform = `translate3d(${dragOffset}px, ${Math.abs(dragOffset) * -0.05}px, 0) rotate(${dragOffset * 0.04}deg)`;
                  }

                  return (
                    <article
                      key={project.slug}
                      onClick={() => {
                        if (isTop && Math.abs(dragOffset) < 6 && filtered.length > 1) {
                          // Allow clicking card background to cycle only when not clicking button
                        }
                      }}
                      className={`ink-shadow-lg absolute inset-0 flex flex-col justify-between overflow-hidden ${
                        isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                      }`}
                      style={{
                        backgroundColor: 'var(--paper-elevated)',
                        zIndex: 40 - stackPos,
                        transform,
                        opacity,
                        transition:
                          dragStartRef.current !== null && isTop
                            ? 'none'
                            : 'transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease',
                      }}
                    >
                      {/* Top Archive Strip */}
                      <div
                        className="flex items-center justify-between border-b px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] uppercase"
                        style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
                      >
                        <span className="font-bold">
                          ARCHIVE #{String(originalIdx + 1).padStart(2, '0')}
                        </span>
                        <span style={{ color: 'var(--ink-muted)' }}>
                          {project.cats.join(' · ')}
                        </span>
                      </div>

                      {/* Thumbnail Visual */}
                      <div
                        className="relative h-[205px] w-full shrink-0 overflow-hidden border-b sm:h-[235px]"
                        style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
                      >
                        {project.images?.[0] ? (
                          <img
                            src={project.images[0]}
                            alt={project.title}
                            draggable="false"
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                            <Layers size={28} strokeWidth={1.4} />
                            <span className="mt-2 font-mono text-[10px] tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
                              BNSP CERTIFICATION ARCHIVE
                            </span>
                            <span className="font-display-serif mt-1 text-2xl font-bold">
                              {project.title}
                            </span>
                          </div>
                        )}
                        {/* Index plate watermark */}
                        <span
                          className="absolute bottom-2.5 left-3 border px-2 py-0.5 font-mono text-[10px] font-bold"
                          style={{
                            borderColor: 'var(--ink)',
                            backgroundColor: 'var(--paper)',
                            color: 'var(--ink)',
                          }}
                        >
                          {String(originalIdx + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                        </span>
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <h3 className="font-display-serif text-2xl leading-tight font-bold sm:text-[28px]">
                            {project.title}
                          </h3>
                          <p
                            className="mt-2 line-clamp-3 text-[13px] leading-[1.6] sm:text-[13.5px]"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            {project.desc[lang]}
                          </p>
                          <div className="mt-3.5 flex flex-wrap gap-1.5">
                            {project.tech.slice(0, 5).map((tc) => (
                              <span
                                key={tc}
                                className="border px-2 py-0.5 font-mono text-[10px] uppercase"
                                style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper)' }}
                              >
                                {tc}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="ink-btn-accent inline-flex flex-1 items-center justify-center gap-2 py-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                          >
                            <span>{lang === 'id' ? 'INSPEKSI STUDI KASUS' : 'INSPECT CASE STUDY'}</span>
                            <ArrowUpRight size={14} />
                          </button>
                          {filtered.length > 1 && (
                            <button
                              type="button"
                              onClick={() => triggerStep('left')}
                              aria-label="Toss card to next project"
                              className="ink-btn flex h-[38px] px-3 font-mono text-[10px] font-semibold tracking-[0.1em] uppercase items-center"
                            >
                              {lang === 'id' ? 'GESER →' : 'FLIP →'}
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Physical Deck Navigation Controls */}
              <div className="mx-auto mt-8 flex max-w-[540px] flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => triggerStep('right')}
                  disabled={filtered.length <= 1}
                  className="ink-btn inline-flex h-11 items-center gap-2 px-4 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase disabled:opacity-40"
                >
                  <ArrowLeft size={14} />
                  <span>PREV CARD</span>
                </button>

                <div className="flex flex-wrap items-center gap-1.5">
                  {filtered.map((p, idx) => (
                    <button
                      key={p.slug}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Jump to project ${idx + 1}: ${p.title}`}
                      className="h-8 min-w-[32px] border px-1.5 font-mono text-[10px] font-semibold transition-colors"
                      style={{
                        borderColor: 'var(--ink)',
                        backgroundColor: idx === safeIndex ? 'var(--accent)' : 'var(--paper)',
                        color: idx === safeIndex ? 'var(--accent-ink)' : 'var(--ink)',
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => triggerStep('left')}
                  disabled={filtered.length <= 1}
                  className="ink-btn inline-flex h-11 items-center gap-2 px-4 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase disabled:opacity-40"
                >
                  <span>NEXT CARD</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Right Editorial Rail: Giant Live Plate Index (/01) & Quick Dossier */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              {/* Giant Editorial Counter inspired by alhadad.dev video */}
              <div className="flex items-baseline justify-between border-b pb-5" style={{ borderColor: 'var(--ink)' }}>
                <div className="font-mono text-[11px] tracking-[0.16em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                  ACTIVE PLATE
                </div>
                <div className="font-editorial-serif text-[78px] leading-none sm:text-[110px]">
                  <span style={{ color: 'var(--accent)' }}>/</span>
                  {String(safeIndex + 1).padStart(2, '0')}
                </div>
              </div>

              {activeProject && (
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                    {activeProject.cats.join(' // ')}
                  </div>
                  <h3 className="font-display-serif mt-2 text-3xl font-bold sm:text-4xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-4 text-[14.5px] leading-[1.75]" style={{ color: 'var(--ink-muted)' }}>
                    {activeProject.desc[lang]}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeProject)}
                      className="ink-btn-accent inline-flex h-11 items-center gap-2 px-5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                    >
                      <span>{lang === 'id' ? 'BUKA SPESIFIKASI' : 'INSPECT CASE STUDY'}</span>
                      <ArrowUpRight size={14} />
                    </button>

                    {activeProject.demoUrl && (
                      <a
                        href={activeProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ink-btn inline-flex h-11 items-center gap-2 px-4 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase"
                      >
                        <ExternalLink size={14} />
                        <span>LIVE</span>
                      </a>
                    )}

                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ink-btn inline-flex h-11 items-center gap-2 px-4 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase"
                      >
                        <SiGithub size={14} />
                        <span>GITHUB</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="border-t pt-5" style={{ borderColor: 'var(--ink-faint)' }}>
                <Link
                  to="/works"
                  className="group inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase underline-offset-4 hover:text-[var(--accent)] hover:underline"
                >
                  <span>
                    {t.viewAllWorks} ({projects.length})
                  </span>
                  <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
