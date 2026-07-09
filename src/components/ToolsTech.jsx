import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Code2, Server, BrainCircuit, Wrench } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { techCategories } from '../data/skills';
import { rgba, glowShadow } from '../lib/color';

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  ai: BrainCircuit,
  tools: Wrench,
};

function TiltCard({ c, index }) {
  const Icon = CATEGORY_ICONS[c.iconKey];

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [9, -9]), { stiffness: 220, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 220, damping: 18 });
  const glowX = useTransform(mx, [0, 1], ['0%', '100%']);
  const glowY = useTransform(my, [0, 1], ['0%', '100%']);

  const onMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };
  const onMouseLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      data-cursor-hover
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800, boxShadow: glowShadow(c.accent) }}
      className="glass group relative overflow-hidden rounded-[22px] p-6"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(220px circle at ${glowX} ${glowY}, ${rgba(c.accent, 0.25)}, transparent 70%)`,
        }}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 right-3 font-heading text-[64px] leading-none font-bold select-none"
        style={{ color: rgba(c.accent, 0.1) }}
      >
        0{index + 1}
      </span>

      <div className="relative mb-5 flex items-center gap-3">
        <div
          className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl"
          style={{
            background: rgba(c.accent, 0.16),
            border: `1px solid ${rgba(c.accent, 0.4)}`,
            boxShadow: `0 0 16px ${rgba(c.accent, 0.35)}`,
          }}
        >
          {Icon && <Icon size={19} style={{ color: c.accent }} />}
        </div>
        <h3 className="relative font-heading text-[17px] font-semibold" style={{ color: 'var(--text-h)' }}>
          {c.title}
        </h3>
      </div>

      <div className="relative flex flex-wrap gap-2">
        {c.items.map((it, chipIdx) => (
          <motion.span
            key={it}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.08 + chipIdx * 0.04 }}
            className="rounded-[10px] px-3 py-1.5 text-[12.5px]"
            style={{
              color: 'var(--text-h)',
              background: rgba(c.accent, 0.16),
              border: `1px solid ${rgba(c.accent, 0.4)}`,
            }}
          >
            {it}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function ToolsTech() {
  const { t } = useLang();

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative z-[2] mx-auto max-w-[1180px] px-6 py-[70px]"
    >
      <div className="mb-3 font-mono text-[13px] tracking-[2px] text-pink-500">{t.ebTools}</div>
      <h2
        className="mb-10 font-heading font-bold tracking-[-1px]"
        style={{ fontSize: 'clamp(30px,4.5vw,52px)', color: 'var(--text-h)' }}
      >
        {t.tTools}
      </h2>

      <div className="grid gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
        {techCategories.map((c, i) => (
          <TiltCard key={c.titleKey} c={{ ...c, title: t[c.titleKey] }} index={i} />
        ))}
      </div>
    </motion.section>
  );
}
