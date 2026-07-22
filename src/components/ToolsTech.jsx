import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Server, BrainCircuit, Wrench } from 'lucide-react';
import { useState } from 'react';
import { useLang } from '../context/LangContext';
import { techCategories } from '../data/skills';
import { rgba } from '../lib/color';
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
  const cat = techCategories[active];
  const Icon = CATEGORY_ICONS[cat.iconKey];

  return (
    <section className="relative z-[2] mx-auto max-w-[1180px] px-6 py-[80px]">
      <SectionHeader eyebrow={t.ebTools} title={t.tTools} className="mb-12" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className="glass overflow-hidden rounded-[26px] min-[861px]:grid min-[861px]:[grid-template-columns:.9fr_1.4fr]"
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
                onClick={() => setActive(i)}
                className="relative flex min-w-[210px] flex-1 cursor-pointer items-center gap-3.5 px-6 py-5 text-left transition-colors min-[861px]:min-w-0"
                style={{
                  background: isActive ? rgba(c.accent, 0.07) : 'transparent',
                  borderBottom: '1px solid var(--glass-brd)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="tools-active-bar"
                    className="absolute left-0 top-0 bottom-0 w-[2px]"
                    style={{ background: c.accent, boxShadow: `0 0 14px ${c.accent}` }}
                  />
                )}
                <span
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl transition-all"
                  style={{
                    background: rgba(c.accent, isActive ? 0.14 : 0.06),
                    border: `1px solid ${rgba(c.accent, isActive ? 0.4 : 0.18)}`,
                  }}
                >
                  <CIcon size={17} style={{ color: c.accent }} />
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
                <Icon size={20} style={{ color: cat.accent }} />
                <h3 className="font-heading text-[22px] font-bold" style={{ color: 'var(--text-h)' }}>
                  {t[cat.titleKey]}
                </h3>
              </div>
              <div
                className="mb-7 h-px w-24"
                style={{ background: `linear-gradient(90deg, ${cat.accent}, transparent)` }}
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
                      background: rgba(cat.accent, 0.08),
                      border: `1px solid ${rgba(cat.accent, 0.28)}`,
                      boxShadow: `inset 0 1px 0 rgba(255,255,255,.06)`,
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
