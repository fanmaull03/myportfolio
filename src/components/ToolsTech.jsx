import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Code2, Server, BrainCircuit, Wrench, ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import { useLang } from '../context/LangContext';
import { techCategories } from '../data/skills';
import SectionHeader from './SectionHeader';

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  ai: BrainCircuit,
  tools: Wrench,
};

export default function ToolsTech() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(0);
  const accordionId = useId();
  const reducedMotion = useReducedMotion();
  const cat = techCategories[active];
  const Icon = CATEGORY_ICONS[cat.iconKey];

  return (
    <section className="relative z-[2] mx-auto max-w-[1180px] px-6 py-[80px]">
      <SectionHeader eyebrow={t.ebTools} title={t.tTools} className="mb-12" />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reducedMotion ? 0 : 0.22 }}
        className="glass glass-readable overflow-hidden rounded-[26px] min-[768px]:hidden"
      >
        {techCategories.map((c, i) => {
          const CIcon = CATEGORY_ICONS[c.iconKey];
          const isOpen = expanded === i;
          const headerId = `${accordionId}-${c.iconKey}-header`;
          const panelId = `${accordionId}-${c.iconKey}-panel`;

          return (
            <div key={c.titleKey} style={{ borderBottom: i < techCategories.length - 1 ? '1px solid var(--line)' : undefined }}>
              <h3 className="m-0">
                <button
                  type="button"
                  id={headerId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => {
                    setActive(i);
                    setExpanded((current) => current === i ? null : i);
                  }}
                  className="relative flex min-h-12 w-full items-center gap-3 px-4 py-4 text-left"
                  style={{ background: isOpen ? 'var(--accent-bg)' : 'transparent', outlineOffset: '-4px' }}
                >
                  {isOpen && (
                    <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[2px]" style={{ background: 'var(--accent)' }} />
                  )}
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: isOpen ? 'var(--accent-bg)' : 'var(--glass)', border: '1px solid var(--glass-brd)' }}
                  >
                    <CIcon size={17} aria-hidden="true" style={{ color: isOpen ? 'var(--accent)' : 'var(--text-dim)' }} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-heading text-[15px] font-semibold" style={{ color: isOpen ? 'var(--text-h)' : 'var(--text-b)' }}>
                      {t[c.titleKey]}
                    </span>
                    <span className="font-mono text-[11px] font-normal" style={{ color: 'var(--text-dim)' }}>
                      {c.items.length} tools
                    </span>
                  </span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`}
                    style={{ color: 'var(--accent)' }}
                  />
                </button>
              </h3>
              <motion.div
                id={panelId}
                role="region"
                aria-labelledby={headerId}
                aria-hidden={!isOpen}
                inert={!isOpen}
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.22, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap gap-2.5 px-4 pb-4 pt-1">
                  {c.items.map((it) => (
                    <span
                      key={it}
                      className="rounded-xl px-4 py-2.5 text-[13.5px] font-medium"
                      style={{ color: 'var(--text-h)', background: 'var(--accent-bg)', border: '1px solid var(--glass-brd)' }}
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className="glass glass-readable hidden overflow-hidden rounded-[26px] min-[768px]:block min-[861px]:grid min-[861px]:[grid-template-columns:.9fr_1.4fr]"
      >
        {/* category rail */}
        <div
          className="no-scrollbar flex overflow-x-auto min-[861px]:flex-col min-[861px]:overflow-visible"
          style={{ borderRight: '1px solid var(--glass-brd)' }}
        >
          {techCategories.map((c, i) => {
            const CIcon = CATEGORY_ICONS[c.iconKey];
            const isActive = i === active;
            return (
              <button
                key={c.titleKey}
                data-cursor-hover
                onClick={() => {
                  setActive(i);
                  setExpanded(i);
                }}
                className="relative flex min-w-[210px] flex-1 cursor-pointer items-center gap-3.5 px-6 py-5 text-left transition-colors min-[861px]:min-w-0"
                style={{
                  background: isActive ? 'var(--accent-bg)' : 'transparent',
                  borderBottom: '1px solid var(--glass-brd)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="tools-active-bar"
                    className="absolute left-0 top-0 bottom-0 w-[2px]"
                    style={{ background: 'var(--accent)' }}
                  />
                )}
                <span
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl transition-all"
                  style={{
                    background: isActive ? 'var(--accent-bg)' : 'var(--glass)',
                    border: '1px solid var(--glass-brd)',
                  }}
                >
                  <CIcon size={17} style={{ color: isActive ? 'var(--accent)' : 'var(--text-dim)' }} />
                </span>
                <span className="flex flex-col">
                  <span
                    className="font-heading text-[15px] font-semibold"
                    style={{ color: isActive ? 'var(--text-h)' : 'var(--text-b)' }}
                  >
                    {t[c.titleKey]}
                  </span>
                  <span className="font-mono text-[11px]" style={{ color: 'var(--text-dim)' }}>
                    {c.items.length} tools
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* active panel */}
        <div className="relative min-h-[300px] p-8">
          <span
            aria-hidden="true"
            className="text-outline pointer-events-none absolute -top-2 right-4 font-heading text-[120px] leading-none font-bold select-none"
            style={{ opacity: 0.5 }}
          >
            0{active + 1}
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <div className="mb-2 flex items-center gap-3">
                <Icon size={20} style={{ color: 'var(--text-b)' }} />
                <h3 className="font-heading text-[22px] font-bold" style={{ color: 'var(--text-h)' }}>
                  {t[cat.titleKey]}
                </h3>
              </div>
              <div
                className="mb-7 h-px w-24"
                style={{ background: 'var(--glass-brd)' }}
              />

              <div className="flex flex-wrap gap-2.5">
                {cat.items.map((it, i) => (
                  <motion.span
                    key={it}
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, delay: 0.06 + i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="rounded-xl px-4 py-2.5 text-[13.5px] font-medium"
                    style={{
                      color: 'var(--text-h)',
                      background: 'var(--accent-bg)',
                      border: '1px solid var(--glass-brd)',
                    }}
                  >
                    {it}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
