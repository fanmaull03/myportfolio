import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { social } from '../data/social';
import Magnetic from './Magnetic';

export default function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" className="relative z-[2] overflow-hidden py-[110px] text-center">
      {/* ornament: huge rotating gold orbit behind the type */}
      <div
        aria-hidden="true"
        className="animate-spin-slow pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 'min(780px,120vw)',
          height: 'min(780px,120vw)',
          border: '1px dashed rgba(167,139,250,.22)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
        style={{
          width: 'min(560px,90vw)',
          height: 'min(560px,90vw)',
          background:
            'radial-gradient(circle, rgba(139,92,246,.18), rgba(236,72,153,.12) 55%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-[900px] px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-6 flex items-center justify-center gap-3 font-mono text-[12px] tracking-[3px] uppercase"
          style={{ color: 'var(--accent)' }}
        >
          <span aria-hidden="true" className="inline-block h-px w-9" style={{ background: 'var(--accent-brd)' }} />
          {t.navContact}
          <span aria-hidden="true" className="inline-block h-px w-9" style={{ background: 'var(--accent-brd)' }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
          className="font-heading font-bold"
          style={{
            fontSize: 'clamp(36px,6.5vw,76px)',
            lineHeight: 1.04,
            letterSpacing: '-2px',
            color: 'var(--text-h)',
          }}
        >
          {t.contactHead}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mx-auto mt-6 max-w-[520px] text-base leading-[1.7]"
          style={{ color: 'var(--text-b)' }}
        >
          {t.contactDesc}
        </motion.p>

        {/* the email IS the centerpiece */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
          className="mt-12"
        >
          <Magnetic
            data-cursor-hover
            href={`mailto:${social.email}`}
            className="font-alt group inline-flex items-baseline gap-3"
            style={{ fontSize: 'clamp(26px,5vw,58px)', color: 'var(--text-h)' }}
          >
            <span className="text-gradient font-bold">{social.email}</span>
            <ArrowUpRight
              className="self-center transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              size={28}
              style={{ color: 'var(--accent)' }}
            />
          </Magnetic>
          <div className="glow-hairline mx-auto mt-5 max-w-[560px]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap justify-center gap-3.5"
        >
          <Magnetic
            data-cursor-hover
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass sheen rounded-2xl px-6 py-[13px] text-sm font-semibold"
            style={{ color: 'var(--text-h)' }}
          >
            GitHub
          </Magnetic>
          <Magnetic
            data-cursor-hover
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass sheen rounded-2xl px-6 py-[13px] text-sm font-semibold"
            style={{ color: 'var(--text-h)' }}
          >
            LinkedIn
          </Magnetic>
          <Magnetic
            data-cursor-hover
            href={social.cv}
            download
            className="btn-pop sheen rounded-2xl px-6 py-[13px] text-sm font-semibold"
          >
            {t.cta3}
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
