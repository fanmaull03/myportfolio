import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { skillPills } from '../data/skills';
import { social } from '../data/social';
import { rgba, glowShadow } from '../lib/color';
import SectionHeader from './SectionHeader';

const CARD_REVEAL = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

export default function About() {
  const { t } = useLang();

  const socials = [
    ['GitHub', social.github, true],
    ['LinkedIn', social.linkedin, true],
    ['Email', `mailto:${social.email}`, false],
  ];

  return (
    <section id="about" className="relative z-[2] mx-auto max-w-[1180px] px-6 py-[80px]">
      <SectionHeader eyebrow={t.ebAbout} title={t.tAbout} className="mb-12" />

      <div className="grid grid-cols-1 gap-4 min-[861px]:[grid-template-columns:1.6fr_1fr] min-[861px]:[grid-template-rows:auto_auto]">
        {/* bio terminal — gold border-beam frame, spans both rows */}
        <motion.div
          {...CARD_REVEAL}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative overflow-hidden rounded-[24px] p-[1.5px] min-[861px]:row-span-2"
        >
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-60%]"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(34,211,238,.85) 40deg, transparent 80deg, transparent 170deg, rgba(236,72,153,.7) 215deg, transparent 260deg, transparent 360deg)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          />
          <div
            className="relative flex h-full flex-col justify-between gap-8 rounded-[23px] p-8 backdrop-blur-xl"
            style={{ background: 'var(--card-solid)', boxShadow: glowShadow('#A78BFA') }}
          >
            <div>
              <div
                className="mb-5 flex items-center gap-1.5 font-mono text-xs tracking-[2px]"
                style={{ color: 'var(--accent)' }}
              >
                // whoami
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [1, 1, 0, 0] }}
                  transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
                  className="inline-block h-[13px] w-[2px]"
                  style={{ background: 'var(--accent)' }}
                />
              </div>
              <p
                className="font-light leading-[1.9]"
                style={{ color: 'var(--text-b)', fontSize: 'clamp(16px,1.6vw,19px)' }}
              >
                {t.aboutDesc}
              </p>
            </div>

            <div>
              <div className="glow-hairline mb-6" />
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
                      background: rgba(sk.color, 0.09),
                      border: `1px solid ${rgba(sk.color, 0.3)}`,
                    }}
                  >
                    {sk.label}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* availability */}
        <motion.div
          {...CARD_REVEAL}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.2, 0.7, 0.2, 1] }}
          whileHover={{ y: -5 }}
          className="glass flex flex-col justify-between gap-6 rounded-[24px] p-7"
        >
          <div className="flex items-center gap-2.5">
            <span className="animate-greenpulse h-[9px] w-[9px] rounded-full bg-emerald-400" />
            <span className="font-heading text-[17px] font-semibold" style={{ color: 'var(--text-h)' }}>
              {t.status}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-b)' }}>
            <MapPin size={14} style={{ color: 'var(--accent)' }} />
            {t.location}
          </div>
          <a
            data-cursor-hover
            href={`mailto:${social.email}`}
            className="btn-pop sheen inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold"
          >
            {t.hireMe} <ArrowUpRight size={15} />
          </a>
        </motion.div>

        {/* connect */}
        <motion.div
          {...CARD_REVEAL}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
          whileHover={{ y: -5 }}
          className="glass flex flex-col rounded-[24px] p-7"
        >
          <div className="mb-4 font-mono text-[11px] tracking-[2.5px] uppercase" style={{ color: 'var(--accent)' }}>
            Connect
          </div>
          {socials.map(([label, href, external], i) => (
            <a
              key={label}
              data-cursor-hover
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="group flex items-center justify-between py-3"
              style={{ borderBottom: i < socials.length - 1 ? '1px solid var(--glass-brd)' : 'none' }}
            >
              <span
                className="font-heading text-[16px] font-semibold transition-colors group-hover:!text-[var(--accent)]"
                style={{ color: 'var(--text-h)' }}
              >
                {label}
              </span>
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: 'var(--accent)' }}
              />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
