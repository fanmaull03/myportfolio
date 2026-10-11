import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { useProjects } from '../hooks/usePortfolioData';
import { worksFilters } from '../data/skills';
import { categoryIconFor } from '../lib/projectIcons';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';

function ProjectCard({ p, onOpen, lang }) {
  const { t } = useLang();
  const [imageIndex, setImageIndex] = useState(0);
  const images = p.images?.filter((src) => typeof src === 'string' && src.trim()) ?? [];
  const image = images[imageIndex];
  const Icon = categoryIconFor(p.cats ?? []);

  return (
    <motion.button
      type="button"
      layout
      aria-label={p.title}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
      onClick={() => onOpen(p)}
      className="group relative block h-[340px] w-full min-w-0 overflow-hidden rounded-[16px] border border-[var(--glass-brd)] bg-[var(--glass)] text-left transition-colors hover:border-[var(--accent)] min-[861px]:h-[320px]"
    >
      {image ? (
        <img
          key={image}
          src={image}
          alt={`${lang === 'id' ? 'Pratinjau' : 'Preview'} ${p.title}`}
          loading="lazy"
          decoding="async"
          width={1536}
          height={1024}
          onError={() => setImageIndex((i) => i + 1)}
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <span className="absolute inset-x-6 top-[52px] flex h-24 flex-col items-center justify-center gap-2 text-center">
          <Icon size={36} aria-hidden="true" style={{ color: 'var(--accent)' }} />
          <span className="line-clamp-2 font-heading text-base font-semibold" style={{ color: 'var(--text-h)' }}>
            {p.title}
          </span>
        </span>
      )}

      <span className="absolute inset-x-5 top-5 flex flex-wrap gap-2">
        {p.cats?.map((cat) => {
          const category = worksFilters.find((f) => f.key === cat);
          return category ? (
            <span
              key={cat}
              className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
              style={{ background: 'var(--image-label-bg)', color: 'var(--image-label-text)', borderColor: 'var(--glass-brd)' }}
            >
              {t[category.labelKey]}
            </span>
          ) : null;
        })}
      </span>

      <span
        className="absolute inset-x-0 bottom-0 block px-5 pb-5 pt-12"
        style={{ color: 'var(--image-label-text)', background: 'linear-gradient(to top, rgba(11,17,32,.98), rgba(11,17,32,.9) 70%, transparent)' }}
      >
        <span className="block font-heading text-[22px] leading-snug font-bold tracking-[-0.5px]">
          {p.title}
        </span>
        <span className="mt-2 line-clamp-2 text-[14px] leading-[1.6] opacity-95">
          {p.desc[lang]}
        </span>
        <span className="mt-2.5 block font-mono text-[11.5px] leading-[1.5] tracking-[0.5px] opacity-85">
          {p.tech.slice(0, 5).join('  /  ')}
        </span>
      </span>
    </motion.button>
  );
}

function EditorialProjectCard({ p, onOpen, lang }) {
  const { t } = useLang();
  const reducedMotion = useReducedMotion();
  const [imageIndex, setImageIndex] = useState(0);
  const images = p.images?.filter((src) => typeof src === 'string' && src.trim()) ?? [];
  const image = images[imageIndex];
  const Icon = categoryIconFor(p.cats ?? []);

  return (
    <motion.button
      type="button"
      aria-label={p.title}
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reducedMotion ? 0 : 0.22, ease: 'easeOut' }}
      onClick={() => onOpen(p)}
      className="editorial-project"
    >
      <span className="editorial-preview">
        {image ? (
          <img
            key={image}
            src={image}
            alt={`${lang === 'id' ? 'Pratinjau' : 'Preview'} ${p.title}`}
            loading="lazy"
            decoding="async"
            width={1536}
            height={960}
            onError={() => setImageIndex((i) => i + 1)}
          />
        ) : (
          <span className="editorial-placeholder">
            <Icon size={40} aria-hidden="true" style={{ color: 'var(--accent)' }} />
            <span className="font-heading text-lg font-semibold">{p.title}</span>
          </span>
        )}
        <span className="absolute inset-x-4 top-4 flex flex-wrap gap-2">
          {p.cats?.map((cat) => {
            const category = worksFilters.find((f) => f.key === cat);
            return category ? (
              <span
                key={cat}
                className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
                style={{ background: 'var(--image-label-bg)', color: 'var(--image-label-text)', borderColor: 'var(--glass-brd)' }}
              >
                {t[category.labelKey]}
              </span>
            ) : null;
          })}
        </span>
      </span>
      <span className="editorial-info">
        <span className="flex items-start justify-between gap-4">
          <span className="font-heading text-[22px] leading-snug font-bold tracking-[-0.5px]">
            {p.title}
          </span>
          <ArrowUpRight size={20} aria-hidden="true" className="mt-1 shrink-0" style={{ color: '#93C5FD' }} />
        </span>
        <span className="mt-2 line-clamp-2 text-[14px] leading-[1.6]" style={{ color: '#E2E8F0' }}>
          {p.desc[lang]}
        </span>
        <span className="mt-3 block font-mono text-[11.5px] leading-[1.6] tracking-[0.5px]" style={{ color: '#CBD5E1' }}>
          {p.tech.slice(0, 5).join('  /  ')}
        </span>
      </span>
    </motion.button>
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
        <div className={standalone ? 'grid grid-cols-1 gap-5 min-[861px]:grid-cols-2' : 'editorial-project-grid'}>
          <AnimatePresence mode="popLayout">
            {displayed.map((p) => (
              standalone ? (
                <ProjectCard key={p.title} p={p} lang={lang} onOpen={setSelected} />
              ) : (
                <div key={p.title} className="editorial-project-slot">
                  <EditorialProjectCard p={p} lang={lang} onOpen={setSelected} />
                </div>
              )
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
