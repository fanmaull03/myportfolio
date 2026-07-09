import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';
import { social } from '../data/social';
import Magnetic from './Magnetic';

const CONTACT_BLOBS = [
  { top: '-30%', left: '10%', width: '50%', color: '#8B5CF6', duration: '18s', delay: '0s' },
  { top: '-10%', right: '5%', width: '45%', color: '#EC4899', duration: '22s', delay: '-6s' },
  { bottom: '-40%', left: '35%', width: '45%', color: '#22D3EE', duration: '20s', delay: '-3s' },
];

export default function Contact() {
  const { t } = useLang();

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="glass relative z-[2] mx-4 my-[30px] overflow-hidden rounded-[32px] px-6 text-center"
      style={{ padding: 'clamp(50px,9vw,110px) 24px' }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-60">
        {CONTACT_BLOBS.map((b, i) => (
          <div
            key={i}
            className="animate-blobfloat absolute rounded-full"
            style={{
              top: b.top,
              left: b.left,
              right: b.right,
              bottom: b.bottom,
              width: b.width,
              height: '120%',
              filter: 'blur(70px)',
              background: `radial-gradient(circle, ${b.color}, transparent 70%)`,
              animationDuration: b.duration,
              animationDelay: b.delay,
            }}
          />
        ))}
      </div>

      <h2
        className="mx-auto font-heading font-bold"
        style={{
          fontSize: 'clamp(32px,6vw,68px)',
          lineHeight: 1.05,
          letterSpacing: '-2px',
          color: 'var(--text-h)',
          maxWidth: 820,
        }}
      >
        {t.contactHead}
      </h2>
      <p
        className="mx-auto mt-[22px] max-w-[520px] text-base leading-[1.7]"
        style={{ color: 'var(--text-b)' }}
      >
        {t.contactDesc}
      </p>

      <Magnetic
        data-cursor-hover
        href={`mailto:${social.email}`}
        className="mt-[30px] mb-2 inline-block border-b-2 border-pink-500 pb-1 font-heading font-semibold"
        style={{ fontSize: 'clamp(20px,3.5vw,34px)', color: 'var(--text-h)' }}
      >
        {social.email}
      </Magnetic>

      <div className="mt-8 flex flex-wrap justify-center gap-3.5">
        <Magnetic
          data-cursor-hover
          href={social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="glass rounded-2xl px-6 py-[13px] text-sm font-semibold"
          style={{ color: 'var(--text-h)' }}
        >
          GitHub
        </Magnetic>
        <Magnetic
          data-cursor-hover
          href="#"
          className="rounded-2xl px-6 py-[13px] text-sm font-semibold text-white shadow-[0_8px_24px_rgba(99,102,241,.35)]"
          style={{ background: 'linear-gradient(120deg,#3B82F6,#8B5CF6)' }}
        >
          {t.cta3}
        </Magnetic>
      </div>
    </motion.section>
  );
}
