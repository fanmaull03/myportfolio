import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { useLang } from '../context/LangContext';
import { useProjects } from '../hooks/usePortfolioData';
import { worksFilters } from '../data/skills';
import { rgba, glowShadow } from '../lib/color';
import { categoryIconFor } from '../lib/projectIcons';
import ProjectModal from './ProjectModal';

// Every 3rd card is "featured" (spans 2 columns). With auto-sized rows
// (no row-span) and dense flow, this tiles without gaps for any item
// count: a 2-wide + 1-wide pair always fills a 3-column row exactly.
const isFeatured = (i) => i % 3 === 0;

export default function SelectedWorks() {
  const { t, lang } = useLang();
  const { projects, loading, error } = useProjects();
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () => projects.filter((p) => filter === 'all' || p.cats.includes(filter)),
    [projects, filter]
  );

  return (
    <motion.section
      id="works"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative z-[2] mx-auto max-w-[1180px] px-6 py-[70px]"
    >
      <div className="mb-3 font-mono text-[13px] tracking-[2px] text-cyan-400">{t.ebWorks}</div>
      <h2
        className="mb-[26px] font-heading font-bold tracking-[-1px]"
        style={{ fontSize: 'clamp(30px,4.5vw,52px)', color: 'var(--text-h)' }}
      >
        {t.tWorks}
      </h2>

      <div className="mb-[30px] flex flex-wrap gap-2.5">
        {worksFilters.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              data-cursor-hover
              onClick={() => setFilter(f.key)}
              className={
                active
                  ? 'cursor-pointer rounded-full border-none px-[18px] py-2.5 text-[13.5px] font-semibold whitespace-nowrap text-white shadow-[0_6px_18px_rgba(139,92,246,.35)] transition-all'
                  : 'glass cursor-pointer rounded-full px-[18px] py-2.5 text-[13.5px] font-medium whitespace-nowrap transition-all'
              }
              style={
                active
                  ? { background: 'linear-gradient(120deg,#8B5CF6,#EC4899)' }
                  : { color: 'var(--text-b)' }
              }
            >
              {t[f.labelKey]}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="glass rounded-[20px] p-10 text-center text-sm" style={{ color: 'var(--text-b)' }}>
          {t.worksLoading}
        </div>
      ) : error ? (
        <div className="glass rounded-[20px] p-10 text-center text-sm" style={{ color: 'var(--text-b)' }}>
          {t.worksError}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-[20px] p-10 text-center text-sm" style={{ color: 'var(--text-b)' }}>
          {t.worksEmpty}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:[grid-auto-flow:dense]">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => {
            const featured = isFeatured(i);
            const titleSize = featured ? 24 : 17;
            const techCount = featured ? 5 : 3;
            const Icon = categoryIconFor(p.cats);

            return (
              <motion.div
                layout
                key={p.title}
                data-cursor-hover
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                onClick={() => setSelected(p)}
                className={`group relative flex cursor-pointer flex-col justify-end overflow-hidden rounded-[22px] p-5 backdrop-blur-xl ${
                  featured ? 'min-h-[270px] sm:col-span-2' : 'min-h-[190px]'
                }`}
                style={{
                  background: 'rgba(255, 255, 255, 0.06)',
                  backdropFilter: 'blur(20px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                  border: `1px solid ${rgba(p.accent, 0.25)}`,
                  boxShadow: `0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.08), ${glowShadow(p.accent)}`,
                  borderTop: `2px solid ${p.accent}`,
                }}
              >
                {/* Darkens the card in light theme so the white text stays
                    legible against the near-transparent glass background;
                    a no-op in dark theme (--card-text-scrim is transparent). */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[22px]"
                  style={{ background: 'var(--card-text-scrim)' }}
                />

                <div className="relative z-10 mb-2 flex flex-wrap gap-[6px] opacity-0 transition-all duration-300 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
                  {p.tech.slice(0, techCount).map((tc) => (
                    <span
                      key={tc}
                      className="rounded-lg px-2 py-[4px] font-mono text-[10.5px] text-white"
                      style={{ background: 'rgba(0,0,0,.4)', border: `1px solid ${rgba(p.accent, 0.4)}` }}
                    >
                      {tc}
                    </span>
                  ))}
                </div>

                <h3
                  className="relative z-10 font-heading font-bold text-white"
                  style={{ fontSize: titleSize, textShadow: '0 2px 12px rgba(0,0,0,.5)' }}
                >
                  {p.title}
                </h3>

                <p
                  className="relative z-10 mt-1.5 line-clamp-2 text-[13px] leading-[1.5]"
                  style={{ color: 'rgba(255,255,255,.9)' }}
                >
                  {p.desc[lang]}
                </p>

                <div className="absolute top-4 right-4 left-4 z-10 flex items-start justify-between">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{ background: 'rgba(0,0,0,.32)', border: `1px solid ${rgba(p.accent, 0.5)}` }}
                  >
                    <Icon size={16} style={{ color: p.accent }} />
                  </div>
                  <span
                    className="flex-shrink-0 rounded-full px-[10px] py-[4px] text-[10.5px] font-semibold whitespace-nowrap text-white"
                    style={{ background: rgba(p.accent, 0.9) }}
                  >
                    {p.badge[lang]}
                  </span>
                </div>
              </motion.div>
            );
            })}
          </AnimatePresence>
        </div>
      )}

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </motion.section>
  );
}
