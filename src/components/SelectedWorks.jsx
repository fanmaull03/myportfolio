import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, FileText, FolderOpen } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { projects } from '../data/projects';
import { worksFilters } from '../data/skills';
import ProjectModal from './ProjectModal';

const STACK_ANGLES = [0, -2.4, 2.1, -1.6];

export default function SelectedWorks({ standalone = false }) {
  const { t, lang } = useLang();
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [throwDir, setThrowDir] = useState(1);
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [failedImgs, setFailedImgs] = useState({});

  const filtered = useMemo(
    () => projects.filter((p) => filter === 'all' || p.cats.includes(filter)),
    [filter]
  );

  const total = projects.length;
  const activeProject = projects[activeIndex];

  const stepCard = (delta) => {
    setThrowDir(delta >= 0 ? 1 : -1);
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const jumpToCard = (idx) => {
    setThrowDir(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const handleKeyDown = (e) => {
    if (standalone) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepCard(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepCard(-1);
    }
  };

  const markFailed = (slug) => {
    setFailedImgs((prev) => ({ ...prev, [slug]: true }));
  };

  if (standalone) {
    return (
      <section
        id="works"
        className="min-h-[100dvh] px-5 pt-28 pb-24 sm:px-10 lg:px-20"
        style={{ backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
      >
        <div className="mx-auto max-w-[1260px]">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors hover:text-[var(--accent-text)]"
          >
            <ArrowLeft size={14} />
            <span>{t.backHome}</span>
          </Link>

          <div
            className="mt-4 flex flex-col justify-between gap-6 border-b pb-8 sm:flex-row sm:items-end"
            style={{ borderColor: 'var(--line)' }}
          >
            <div>
              <p
                className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
                style={{ color: 'var(--accent-text)' }}
              >
                {t.ebWorks} // FULL ARCHIVE
              </p>
              <h1
                className="font-editorial mt-2 font-bold"
                style={{ fontSize: 'clamp(2.3rem, 5.4vw, 4.2rem)', lineHeight: 1.05 }}
              >
                {t.tWorks}
              </h1>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {worksFilters.map((f) => {
                const isAct = filter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    role="tab"
                    aria-selected={isAct}
                    onClick={() => setFilter(f.key)}
                    className="print-border inline-flex min-h-[44px] items-center px-3.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors"
                    style={{
                      backgroundColor: isAct ? 'var(--ink)' : 'var(--paper-alt)',
                      color: isAct ? 'var(--paper)' : 'var(--ink)',
                    }}
                  >
                    {t[f.labelKey]}
                  </button>
                );
              })}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div
              className="print-border mt-10 p-10 text-center"
              style={{ backgroundColor: 'var(--paper-alt)' }}
            >
              <p className="font-mono text-sm">{t.worksEmpty}</p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="print-border print-shadow mt-5 inline-flex min-h-[44px] items-center px-5 font-mono text-xs font-semibold uppercase"
                style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
              >
                {t.resetFilter}
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {filtered.map((p) => {
                const archiveIdx = projects.findIndex((item) => item.slug === p.slug) + 1;
                const archiveCode = `ARCHIVE #${String(archiveIdx).padStart(2, '0')}`;
                return (
                  <article
                    key={p.slug}
                    className="print-border print-shadow flex flex-col justify-between"
                    style={{ backgroundColor: 'var(--paper-surface)' }}
                  >
                    <div>
                      <div
                        className="flex items-center justify-between border-b px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase"
                        style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--line)' }}
                      >
                        <span>{archiveCode}</span>
                        <span>{p.cats.join(' / ')}</span>
                      </div>

                      <div
                        className="relative aspect-[16/10] w-full overflow-hidden border-b bg-[#191816]"
                        style={{ borderColor: 'var(--line)' }}
                      >
                        {p.images?.[0] && !failedImgs[p.slug] ? (
                          <img
                            src={p.images[0]}
                            alt={p.title}
                            onError={() => markFailed(p.slug)}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div
                            className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center"
                            style={{ backgroundColor: 'var(--paper-alt)', color: 'var(--ink-muted)' }}
                          >
                            <FileText size={28} strokeWidth={1.5} />
                            <span className="font-mono text-[11px] tracking-[0.12em] uppercase">
                              {t.noPreview}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-6">
                        <h2 className="font-editorial text-2xl font-bold">{p.title}</h2>
                        <p
                          className="mt-3 line-clamp-3 text-sm leading-relaxed"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          {p.desc[lang]}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {p.tech.map((tc) => (
                            <span
                              key={tc}
                              className="print-border px-2 py-0.5 font-mono text-[10.5px] uppercase"
                              style={{ backgroundColor: 'var(--paper-alt)' }}
                            >
                              {tc}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div
                      className="flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4"
                      style={{ borderColor: 'var(--line)' }}
                    >
                      <button
                        type="button"
                        onClick={() => setSelected({ project: p, code: archiveCode })}
                        className="print-border inline-flex min-h-[44px] items-center px-4 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
                        style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
                      >
                        {t.inspectCaseStudy}
                      </button>

                      {(p.demoUrl || p.githubUrl) && (
                        <a
                          href={p.demoUrl || p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center font-mono text-[11px] font-medium uppercase underline underline-offset-4 hover:text-[var(--accent-text)]"
                        >
                          {p.demoUrl ? t.viewLive : t.viewRepo}
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <ProjectModal
          project={selected?.project ?? null}
          archiveCode={selected?.code ?? 'ARCHIVE #01'}
          onClose={() => setSelected(null)}
        />
      </section>
    );
  }

  // Upcoming 3 background cards in the physical deck
  const stackUnder = [3, 2, 1].map((offset) => {
    const idx = (activeIndex + offset) % total;
    return {
      offset,
      idx,
      project: projects[idx],
      angle: STACK_ANGLES[offset % STACK_ANGLES.length],
    };
  });

  const activeArchiveCode = `ARCHIVE #${String(activeIndex + 1).padStart(2, '0')}`;

  return (
    <section
      id="works"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className="relative border-b px-5 py-20 sm:px-10 sm:py-28 lg:px-20 lg:py-36"
      style={{ backgroundColor: 'var(--paper)', borderColor: 'var(--line)', color: 'var(--ink)' }}
    >
      <div className="mx-auto max-w-[1260px]">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end" style={{ borderColor: 'var(--line)' }}>
          <div>
            <p
              className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
              style={{ color: 'var(--accent-text)' }}
            >
              {t.ebWorks}
            </p>
            <h2
              className="font-editorial mt-2 font-bold"
              style={{ fontSize: 'clamp(2.3rem, 5.4vw, 4.4rem)', lineHeight: 1.02 }}
            >
              {t.tWorks}
              <span style={{ color: 'var(--accent)' }}>.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.12em]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <Link
              to="/works"
              className="print-border inline-flex min-h-[44px] items-center gap-2 px-4 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
              style={{ backgroundColor: 'var(--paper-alt)' }}
            >
              <FolderOpen size={14} />
              <span>{t.viewAllWorks}</span>
            </Link>
          </div>
        </div>

        {/* Physical Card Deck + Archive Control Ledger */}
        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left/Main: Interactive Physical Stacked Card Deck */}
          <div className="lg:col-span-8">
            <p className="mb-5 font-mono text-[11px] tracking-[0.06em]" style={{ color: 'var(--ink-muted)' }}>
              {t.deckHint}
            </p>

            <div className="relative mx-auto min-h-[540px] w-full max-w-[740px] sm:min-h-[560px]">
              {/* Stacked Cards Underneath */}
              {stackUnder.map(({ offset, idx, project, angle }) => (
                <div
                  key={`${project.slug}-under-${offset}`}
                  onClick={() => jumpToCard(idx)}
                  aria-hidden="true"
                  className="print-border absolute inset-0 cursor-pointer transition-transform duration-300"
                  style={{
                    backgroundColor: offset % 2 === 0 ? 'var(--paper-alt)' : 'var(--paper-surface)',
                    transform: `translate(${offset * 8}px, ${offset * 8}px) rotate(${angle}deg)`,
                    zIndex: 10 - offset,
                  }}
                />
              ))}

              {/* Active Top Card (clickable/draggable to throw aside) */}
              <AnimatePresence mode="wait" custom={throwDir}>
                <motion.article
                  key={activeProject.slug}
                  custom={throwDir}
                  drag={reduceMotion ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.45}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -75) stepCard(1);
                    else if (info.offset.x > 75) stepCard(-1);
                  }}
                  initial={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: throwDir > 0 ? 48 : -48, rotate: throwDir > 0 ? 3 : -3 }
                  }
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: throwDir > 0 ? -180 : 180, rotate: throwDir > 0 ? -9 : 9 }
                  }
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="print-border print-shadow-lg relative z-20 flex min-h-[540px] flex-col justify-between sm:min-h-[560px]"
                  style={{ backgroundColor: 'var(--paper-surface)' }}
                >
                  <div>
                    {/* Top Stamp Bar */}
                    <div
                      className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                      style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--line)' }}
                    >
                      <span style={{ color: 'var(--accent-text)' }}>{activeArchiveCode}</span>
                      <span>{activeProject.cats.join(' / ')}</span>
                    </div>

                    {/* Thumbnail Frame (clicking flips to next card) */}
                    <button
                      type="button"
                      onClick={() => stepCard(1)}
                      aria-label={`Next card after ${activeProject.title}`}
                      className="group relative block aspect-[16/9] w-full overflow-hidden border-b bg-[#181715] text-left"
                      style={{ borderColor: 'var(--line)' }}
                    >
                      {activeProject.images?.[0] && !failedImgs[activeProject.slug] ? (
                        <img
                          src={activeProject.images[0]}
                          alt={activeProject.title}
                          onError={() => markFailed(activeProject.slug)}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div
                          className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center"
                          style={{ backgroundColor: 'var(--paper-alt)', color: 'var(--ink-muted)' }}
                        >
                          <FileText size={32} strokeWidth={1.5} />
                          <span className="font-mono text-xs tracking-[0.14em] uppercase">
                            {t.noPreview}
                          </span>
                        </div>
                      )}
                      <span
                        className="print-border absolute right-3 bottom-3 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase"
                        style={{ backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
                      >
                        CLICK TO FLIP →
                      </span>
                    </button>

                    {/* Editorial Body */}
                    <div className="p-5 sm:p-7">
                      <h3
                        className="font-editorial font-bold"
                        style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)', lineHeight: 1.1 }}
                      >
                        {activeProject.title}
                      </h3>

                      <p
                        className="mt-3 line-clamp-3 text-[15px] leading-[1.72]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {activeProject.desc[lang]}
                      </p>

                      {/* Monospace Stamp Tech Stack Badges */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {activeProject.tech.map((tc) => (
                          <span
                            key={tc}
                            className="print-border px-2.5 py-1 font-mono text-[11px] font-medium uppercase"
                            style={{ backgroundColor: 'var(--paper-alt)', color: 'var(--ink)' }}
                          >
                            {tc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Action Bar */}
                  <div
                    className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4 sm:px-7"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setSelected({ project: activeProject, code: activeArchiveCode })
                      }
                      className="print-border print-shadow inline-flex min-h-[44px] items-center px-5 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase transition-transform hover:-translate-y-0.5 active:translate-y-0"
                      style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
                    >
                      {t.inspectCaseStudy}
                    </button>

                    {(activeProject.demoUrl || activeProject.githubUrl) ? (
                      <a
                        href={activeProject.demoUrl || activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center font-mono text-[11px] font-semibold tracking-[0.1em] uppercase underline underline-offset-4 transition-colors hover:text-[var(--accent-text)]"
                      >
                        {activeProject.demoUrl ? t.viewLive : t.viewRepo}
                      </a>
                    ) : (
                      <span
                        className="font-mono text-[11px] tracking-[0.06em]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {t.privateProjectNote}
                      </span>
                    )}
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            {/* Physical Deck Prev / Next Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => stepCard(-1)}
                className="print-border print-shadow inline-flex min-h-[46px] items-center gap-2 px-5 font-mono text-xs font-semibold tracking-[0.12em] uppercase transition-transform hover:-translate-y-0.5 active:translate-y-0"
                style={{ backgroundColor: 'var(--paper-alt)', color: 'var(--ink)' }}
              >
                <ArrowLeft size={15} />
                <span>{t.prevCard}</span>
              </button>

              <button
                type="button"
                onClick={() => stepCard(1)}
                className="print-border print-shadow inline-flex min-h-[46px] items-center gap-2 px-5 font-mono text-xs font-semibold tracking-[0.12em] uppercase transition-transform hover:-translate-y-0.5 active:translate-y-0"
                style={{ backgroundColor: 'var(--ink)', color: 'var(--paper)' }}
              >
                <span>{t.nextCard}</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Right: Editorial Archive Deck Index List */}
          <aside className="lg:col-span-4">
            <div className="print-border" style={{ backgroundColor: 'var(--paper-surface)' }}>
              <div
                className="border-b px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--line)' }}
              >
                ARCHIVE INDEX ({String(total).padStart(2, '0')} ITEMS)
              </div>
              <ul className="divide-y" style={{ borderColor: 'var(--line)' }}>
                {projects.map((p, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <li key={p.slug} style={{ borderColor: 'var(--line-soft)' }}>
                      <button
                        type="button"
                        onClick={() => jumpToCard(idx)}
                        className="flex min-h-[54px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors"
                        style={{
                          backgroundColor: isCurrent ? 'var(--ink)' : 'transparent',
                          color: isCurrent ? 'var(--paper)' : 'var(--ink)',
                        }}
                      >
                        <span className="flex min-w-0 items-baseline gap-3">
                          <span
                            className="shrink-0 font-mono text-[11px] font-semibold"
                            style={{ color: isCurrent ? 'var(--accent)' : 'var(--accent-text)' }}
                          >
                            #{String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate font-editorial text-lg font-semibold">
                            {p.title}
                          </span>
                        </span>
                        <span className="shrink-0 font-mono text-[10px] uppercase opacity-75">
                          {p.cats[0]}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      <ProjectModal
        project={selected?.project ?? null}
        archiveCode={selected?.code ?? activeArchiveCode}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
