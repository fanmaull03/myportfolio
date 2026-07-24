import { motion } from 'framer-motion';
import { ArrowDown, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLang } from '../context/LangContext';
import { stats } from '../data/skills';
import { social } from '../data/social';
import { useCountUp } from '../hooks/useCountUp';
import Magnetic from './Magnetic';

// One corner bracket of the gold photo frame.
function Corner({ pos }) {
  const base = { position: 'absolute', width: 26, height: 26, borderColor: 'var(--accent)', borderStyle: 'solid' };
  const styles = {
    tl: { top: 14, left: 14, borderWidth: '1.5px 0 0 1.5px' },
    tr: { top: 14, right: 14, borderWidth: '1.5px 1.5px 0 0' },
    bl: { bottom: 14, left: 14, borderWidth: '0 0 1.5px 1.5px' },
    br: { bottom: 14, right: 14, borderWidth: '0 1.5px 1.5px 0' },
  };
  return <span aria-hidden="true" style={{ ...base, ...styles[pos] }} />;
}

function Stat({ s, index, label }) {
  const match = s.value.match(/^(\d+)(.*)$/);
  const isNumeric = !!match;
  const { ref, value } = useCountUp(isNumeric ? parseInt(match[1], 10) : 0, { delay: index * 0.12 });

  return (
    <div className="relative flex flex-col items-center gap-1.5 px-4 py-6 text-center">
      {index > 0 && (
        <span
          aria-hidden="true"
          className="absolute left-0 top-1/2 hidden h-10 w-px -translate-y-1/2 min-[861px]:block"
          style={{ background: 'var(--glass-brd)' }}
        />
      )}
      <div
        ref={ref}
        className="text-gradient font-heading font-bold leading-none"
        style={{ fontSize: 'clamp(30px,3.6vw,44px)' }}
      >
        {isNumeric ? `${value}${match[2]}` : s.value}
      </div>
      <div className="text-[12.5px]" style={{ color: 'var(--text-b)' }}>
        {label}
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, lang } = useLang();
  const [wordIdx, setWordIdx] = useState(0);
  const [imgOk, setImgOk] = useState(true);
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    setWordIdx(0);
  }, [lang]);

  useEffect(() => {
    const id = setInterval(() => setWordIdx((i) => (i + 1) % t.words.length), 2400);
    return () => clearInterval(id);
  }, [t.words.length]);

  useEffect(() => {
    setGlitching(true);
    const id = setTimeout(() => setGlitching(false), 400);
    return () => clearTimeout(id);
  }, [wordIdx]);

  return (
    <section className="relative z-[2] mx-auto flex min-h-screen max-w-[1180px] flex-col justify-center px-6 pt-[150px] pb-10">
      <div className="grid grid-cols-1 items-end gap-12 min-[861px]:[grid-template-columns:1fr_.58fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-medium"
            style={{ color: 'var(--text-b)' }}
          >
            <span className="inline-flex items-center gap-2">
              <span className="animate-greenpulse h-[8px] w-[8px] rounded-full bg-emerald-400" />
              {t.status}
            </span>
            <span className="h-3.5 w-px" style={{ background: 'var(--accent-brd)' }} />
            <span>📍 {t.location}</span>
          </motion.div>

          {/* oversized editorial name — each line reveals from below */}
          <h1
            className="mt-7 font-heading font-bold tracking-[-2px]"
            style={{ fontSize: 'clamp(36px,6.2vw,76px)', lineHeight: 0.98 }}
          >
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="block whitespace-nowrap"
                style={{ color: 'var(--text-h)' }}
              >
                {t.name1}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="text-gradient block whitespace-nowrap"
              >
                {t.name2}
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-6 flex flex-wrap items-baseline gap-x-3"
            style={{ fontSize: 'clamp(20px,2.6vw,30px)' }}
          >
            <span className="font-alt" style={{ color: 'var(--text-b)' }}>
              {t.rotPrefix}
            </span>
            <span
              data-text={t.words[wordIdx]}
              className={`glitch font-alt whitespace-nowrap ${glitching ? 'is-glitching' : ''}`}
              style={{ color: 'var(--accent)' }}
            >
              {t.words[wordIdx]}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 max-w-[500px] text-base leading-[1.75]"
            style={{ color: 'var(--text-b)' }}
          >
            {t.heroDesc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="mt-9 flex flex-wrap gap-3.5"
          >
            <Magnetic
              data-cursor-hover
              href="#works"
              className="btn-pop sheen rounded-2xl px-[22px] py-3.5 text-sm font-semibold"
            >
              {t.cta1}
            </Magnetic>
            <Magnetic
              data-cursor-hover
              href="#contact"
              className="glass sheen rounded-2xl px-[22px] py-3.5 text-sm font-semibold"
              style={{ color: 'var(--text-h)' }}
            >
              {t.cta2}
            </Magnetic>
            <Magnetic
              data-cursor-hover
              href={social.cv}
              download
              className="glass sheen rounded-2xl px-[22px] py-3.5 text-sm font-semibold"
              style={{ color: 'var(--accent)', border: '1px solid var(--accent-brd)' }}
            >
              {t.cta3}
            </Magnetic>
          </motion.div>
        </div>

        {/* framed portrait card */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass relative order-first mx-auto w-full max-w-[400px] overflow-hidden rounded-[28px] min-[861px]:order-none"
          style={{ aspectRatio: '4/4.7' }}
        >
          {/* inner atmosphere */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 60% at 50% 100%, rgba(139,92,246,.24), transparent 65%), radial-gradient(ellipse 70% 50% at 80% 0%, rgba(236,72,153,.18), transparent 60%), radial-gradient(ellipse 60% 40% at 10% 20%, rgba(34,211,238,.12), transparent 60%)',
            }}
          />
          {/* slow sheen drifting across the glass */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-y-0 w-1/3 -skew-x-12"
            style={{ background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.07), transparent)' }}
            animate={{ x: ['-140%', '420%'] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2.5 }}
          />

          {imgOk ? (
            <>
              {/* glowing pedestal behind the lower body so the crop melts into light */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[46%]"
                style={{
                  background:
                    'radial-gradient(ellipse 85% 70% at 50% 100%, rgba(139,92,246,.4), rgba(236,72,153,.16) 55%, transparent 78%)',
                  filter: 'blur(6px)',
                }}
              />
              <img
                src="/ifan.png"
                alt="Muhammad Ifan Sidiq Maulana"
                onError={() => setImgOk(false)}
                className="absolute bottom-0 left-1/2 h-[94%] w-auto -translate-x-1/2 object-contain"
                style={{
                  filter: 'drop-shadow(0 20px 40px rgba(0,0,0,.5))',
                  WebkitMaskImage: 'linear-gradient(to bottom, #000 72%, rgba(0,0,0,.55) 88%, transparent 99%)',
                  maskImage: 'linear-gradient(to bottom, #000 72%, rgba(0,0,0,.55) 88%, transparent 99%)',
                }}
              />
            </>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <User size={110} strokeWidth={1.2} style={{ color: 'var(--accent)' }} />
            </div>
          )}

          <Corner pos="tl" />
          <Corner pos="tr" />
          <Corner pos="bl" />
          <Corner pos="br" />

          {/* meta strip inside the frame */}
          <div className="absolute inset-x-5 bottom-4 z-[2] flex items-center justify-between">
            <span
              className="glass-deep rounded-full px-3.5 py-2 text-[12px] font-semibold whitespace-nowrap"
              style={{ color: 'var(--text-h)' }}
            >
              {t.sticker}
            </span>
            <span
              className="glass-deep flex items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-semibold whitespace-nowrap"
              style={{ color: 'var(--accent)' }}
            >
              <span className="animate-greenpulse h-2 w-2 rounded-full bg-emerald-400" />
              Fullstack Dev
            </span>
          </div>
        </motion.div>
      </div>

      {/* stats strip */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1, ease: [0.2, 0.7, 0.2, 1] }}
        className="glass-deep mt-14 grid grid-cols-2 rounded-[24px] min-[861px]:grid-cols-4"
      >
        {stats.map((s, i) => (
          <Stat key={s.labelKey} s={s} index={i} label={t[s.labelKey]} />
        ))}
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        data-cursor-hover
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="mx-auto mt-10 flex flex-col items-center gap-2 text-[11px] font-mono tracking-[2.5px] uppercase"
        style={{ color: 'var(--text-dim)' }}
      >
        scroll
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown size={14} style={{ color: 'var(--accent)' }} />
        </motion.span>
      </motion.a>
    </section>
  );
}
