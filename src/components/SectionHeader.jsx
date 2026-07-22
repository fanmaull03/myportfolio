import { motion } from 'framer-motion';

// Editorial section header: gold mono eyebrow over a display title whose
// last word is set in gold italic serif — the signature luxury detail.
export default function SectionHeader({ eyebrow, title, className = '' }) {
  const parts = title.trim().split(' ');
  const last = parts.pop();
  const lead = parts.join(' ');

  return (
    <div className={className}>
      <motion.div
        initial={{ opacity: 0, x: -14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        className="mb-4 flex items-center gap-3 font-mono text-[12px] tracking-[3px] uppercase"
        style={{ color: 'var(--accent)' }}
      >
        <span aria-hidden="true" className="inline-block h-px w-9" style={{ background: 'var(--accent-brd)' }} />
        {eyebrow}
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.2, 0.7, 0.2, 1] }}
        className="font-heading font-bold tracking-[-1.5px]"
        style={{ fontSize: 'clamp(34px,5.5vw,64px)', lineHeight: 1.04, color: 'var(--text-h)' }}
      >
        {lead && <>{lead} </>}
        <span className="text-gradient font-alt font-extrabold tracking-normal">{last}</span>
      </motion.h2>
    </div>
  );
}
