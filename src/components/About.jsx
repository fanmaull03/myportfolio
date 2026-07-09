import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useLang } from '../context/LangContext';
import { skillPills, stats } from '../data/skills';
import { rgba, glowShadow } from '../lib/color';
import { useCountUp } from '../hooks/useCountUp';

function StatCard({ s, index }) {
  const { t } = useLang();
  const match = s.value.match(/^(\d+)(.*)$/);
  const isNumeric = !!match;
  const { ref, value } = useCountUp(isNumeric ? parseInt(match[1], 10) : 0, {
    delay: index * 0.1,
  });

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 220, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 220, damping: 18 });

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
      initial={{ opacity: 0, y: 30, scale: 0.85 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.2, 0.7, 0.2, 1], scale: { type: 'spring', stiffness: 260, damping: 16 } }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 700 }}
      className="glass relative overflow-hidden rounded-[20px] p-6"
    >
      <div
        className="absolute top-0 right-0 left-0 h-[3px]"
        style={{ background: s.color, boxShadow: `0 0 12px ${s.color}` }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -skew-x-12"
        style={{ background: 'linear-gradient(100deg, transparent 30%, rgba(255,255,255,.16) 50%, transparent 70%)' }}
        initial={{ x: '-130%' }}
        whileHover={{ x: '130%' }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
      />

      <motion.div
        ref={ref}
        className="text-gradient font-heading leading-none font-bold"
        style={{
          fontSize: 'clamp(38px,5vw,56px)',
          backgroundImage: `linear-gradient(120deg,${s.color},${rgba(s.color, 0.6)})`,
        }}
        animate={isNumeric ? undefined : { scale: [1, 1.18, 1], opacity: [0.8, 1, 0.8] }}
        transition={isNumeric ? undefined : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        {isNumeric ? `${value}${match[2]}` : s.value}
      </motion.div>
      <div className="mt-3 text-[13px] leading-[1.4]" style={{ color: 'var(--text-b)' }}>
        {t[s.labelKey]}
      </div>
    </motion.div>
  );
}

export default function About() {
  const { t } = useLang();

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative z-[2] mx-auto max-w-[1180px] px-6 py-[70px]"
    >
      <div className="mb-3 font-mono text-[13px] tracking-[2px] text-violet-500">
        {t.ebAbout}
      </div>
      <h2
        className="mb-10 font-heading font-bold tracking-[-1px]"
        style={{ fontSize: 'clamp(30px,4.5vw,52px)', color: 'var(--text-h)' }}
      >
        {t.tAbout}
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:[grid-template-columns:1.25fr_1fr_1fr]">
        <div className="relative overflow-hidden rounded-[22px] p-[1.5px] sm:col-span-2 lg:col-span-1 lg:row-span-2">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-60%]"
            style={{
              background:
                'conic-gradient(from 0deg, #3B82F6, #8B5CF6, #EC4899, #22D3EE, #3B82F6)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
          />
          <div
            className="relative flex h-full flex-col justify-between gap-6 rounded-[21px] p-7 backdrop-blur-xl"
            style={{ background: 'var(--card-solid)', boxShadow: glowShadow('#8B5CF6') }}
          >
            <div>
              <div className="mb-4 flex items-center gap-1.5 font-mono text-xs tracking-[2px] text-violet-500">
                // whoami
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [1, 1, 0, 0] }}
                  transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
                  className="inline-block h-[13px] w-[2px] bg-cyan-400"
                />
              </div>
              <p className="text-base leading-[1.85]" style={{ color: 'var(--text-b)' }}>
                {t.aboutDesc}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {skillPills.map((sk, i) => (
                <motion.span
                  key={sk.label}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.4, delay: i * 0.05, type: 'spring', stiffness: 300, damping: 18 }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="rounded-full px-3.5 py-1.5 text-[13px] font-medium"
                  style={{
                    color: 'var(--text-h)',
                    background: rgba(sk.color, 0.13),
                    border: `1px solid ${rgba(sk.color, 0.4)}`,
                  }}
                >
                  {sk.label}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        {stats.map((s, i) => (
          <StatCard key={s.labelKey} s={s} index={i} />
        ))}
      </div>
    </motion.section>
  );
}
