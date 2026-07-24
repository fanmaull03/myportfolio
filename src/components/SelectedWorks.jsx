import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { useProjects } from '../hooks/usePortfolioData';
import { worksFilters } from '../data/skills';
import { rgba } from '../lib/color';
import { categoryIconFor } from '../lib/projectIcons';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';

function ProjectRow({ p, index, onOpen, lang }) {
  const Icon = categoryIconFor(p.cats);

  return (
    <motion.div
      layout
      data-cursor-hover
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
      onClick={() => onOpen(p)}
      className="group relative cursor-pointer overflow-hidden"
      style={{ borderBottom: '1px solid var(--glass-brd)' }}
    >
      {/* accent wash that fades in on hover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(ellipse 60% 120% at 12% 50%, ${rgba(p.accent, 0.12)}, transparent 70%)` }}
      />
      {/* accent hairline that draws along the bottom on hover */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
        style={{ background: `linear-gradient(90deg, ${p.accent}, transparent)`, boxShadow: `0 0 12px ${p.accent}` }}
      />

      <div className="relative grid items-center gap-x-6 gap-y-3 py-8 min-[861px]:[grid-template-columns:64px_1fr_auto]">
        <span
          className="hidden font-mono text-[15px] transition-colors min-[861px]:block"
          style={{ color: 'var(--text-dim)' }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
              style={{ background: rgba(p.accent, 0.1), border: `1px solid ${rgba(p.accent, 0.3)}` }}
            >
              <Icon size={15} style={{ color: p.accent }} />
            </span>
            <h3
              className="font-heading font-bold tracking-[-0.5px] transition-transform duration-400 group-hover:translate-x-1.5"
              style={{ fontSize: 'clamp(22px,3vw,34px)', color: 'var(--text-h)' }}
            >
              {p.title}
            </h3>
          </div>

          <p
            className="mt-2 line-clamp-2 max-w-[640px] text-[14px] leading-[1.6]"
            style={{ color: 'var(--text-b)' }}
          >
            {p.desc[lang]}
          </p>

          <div className="mt-2.5 font-mono text-[11.5px] tracking-[0.5px]" style={{ color: 'var(--text-dim)' }}>
            {p.tech.slice(0, 5).join('  /  ')}
          </div>
        </div>

        <span
          className="hidden h-[52px] w-[52px] items-center justify-center rounded-full transition-all duration-400 group-hover:rotate-45 min-[861px]:flex"
          style={{
            border: '1px solid var(--accent-brd)',
            color: 'var(--accent)',
          }}
        >
          <ArrowUpRight size={18} />
        </span>
      </div>
    </motion.div>
  );
}

// `limit`: homepage teaser cap (hides filters). `standalone`: /works page top padding.
export default function SelectedWorks({ limit, standalone = false }) {
  const { t, lang } = useLang();
  const { projects, loading, error } = useProjects();
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () => projects.filter((p) => filter === 'all' || p.cats.includes(filter)),
    [projects, filter]
  );

  // Only offer filters that would actually return something, so an empty
  // category doesn't show a dead chip.
  const availableFilters = useMemo(
    () => worksFilters.filter((f) => f.key === 'all' || projects.some((p) => p.cats.includes(f.key))),
    [projects]
  );

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section
      id="works"
      className={`relative z-[2] mx-auto max-w-[1180px] px-6 ${standalone ? 'pt-[170px] pb-[80px]' : 'py-[80px]'}`}
    >
      <SectionHeader eyebrow={t.ebWorks} title={t.tWorks} className="mb-10" />

      {!limit && (
        <div className="mb-[36px] flex flex-wrap gap-2.5">
          {availableFilters.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                data-cursor-hover
                onClick={() => setFilter(f.key)}
                className={
                  active
                    ? 'btn-pop cursor-pointer rounded-full px-[18px] py-2.5 text-[13.5px] font-semibold whitespace-nowrap transition-all'
                    : 'glass cursor-pointer rounded-full px-[18px] py-2.5 text-[13.5px] font-medium whitespace-nowrap transition-all hover:scale-[1.03]'
                }
                style={active ? undefined : { color: 'var(--text-b)' }}
              >
                {t[f.labelKey]}
              </button>
            );
          })}
        </div>
      )}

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
        <div style={{ borderTop: '1px solid var(--glass-brd)' }}>
          <AnimatePresence mode="popLayout">
            {displayed.map((p, i) => (
              <ProjectRow key={p.title} p={p} index={i} lang={lang} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </div>
      )}

      {limit && (
        <div className="mt-12 flex justify-center">
          <Link
            to="/works"
            data-cursor-hover
            className="glass sheen inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold transition-transform hover:scale-105"
            style={{ color: 'var(--accent)', border: '1px solid var(--accent-brd)' }}
          >
            {t.viewAllWorks} <ArrowRight size={16} />
          </Link>
        </div>
      )}

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
