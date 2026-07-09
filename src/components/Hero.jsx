import { AnimatePresence, motion } from 'framer-motion';
import { User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLang } from '../context/LangContext';
import Magnetic from './Magnetic';

export default function Hero() {
  const { t, lang } = useLang();
  const [wordIdx, setWordIdx] = useState(0);
  const [imgOk, setImgOk] = useState(true);

  useEffect(() => {
    setWordIdx(0);
  }, [lang]);

  useEffect(() => {
    const id = setInterval(() => setWordIdx((i) => (i + 1) % t.words.length), 2400);
    return () => clearInterval(id);
  }, [t.words.length]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative z-[2] mx-auto max-w-[1180px] px-6 pt-[170px] pb-[60px]"
    >
      <div className="grid grid-cols-1 items-center gap-12 min-[861px]:[grid-template-columns:1.15fr_.85fr]">
        <div>
          <div
            className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-medium"
            style={{ color: 'var(--text-b)' }}
          >
            <span className="inline-flex items-center gap-2">
              <span className="animate-greenpulse h-[9px] w-[9px] rounded-full bg-green-500" />
              {t.status}
            </span>
            <span className="h-3.5 w-px" style={{ background: 'var(--glass-brd)' }} />
            <span className="inline-flex items-center gap-1.5">📍 {t.location}</span>
          </div>

          <h1
            className="mt-[22px] font-heading font-bold leading-[1.02] tracking-[-1.5px]"
            style={{ fontSize: 'clamp(34px,7vw,80px)' }}
          >
            <span className="block whitespace-nowrap" style={{ color: 'var(--text-h)' }}>
              {t.name1}
            </span>
            <span className="text-gradient block whitespace-nowrap">{t.name2}</span>
          </h1>

          <div
            className="mt-[22px] flex flex-wrap items-baseline gap-2 font-mono"
            style={{ fontSize: 'clamp(16px,2.2vw,22px)', color: 'var(--text-b)' }}
          >
            <span className="opacity-80">{t.rotPrefix}</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIdx}
                initial={{ opacity: 0, x: -6 }}
                animate={{
                  opacity: [0, 1, 0.3, 1, 0.5, 1],
                  x: [-6, 2, -3, 1, -1, 0],
                  textShadow: [
                    '0 0 0 rgba(0,0,0,0)',
                    '-3px 0 #EC4899, 3px 0 #22D3EE',
                    '2px 0 #22D3EE, -2px 0 #EC4899',
                    '-2px 0 #EC4899, 2px 0 #3B82F6',
                    '1px 0 #22D3EE, -1px 0 #EC4899',
                    '0 0 0 rgba(0,0,0,0)',
                  ],
                }}
                exit={{ opacity: 0, x: 6, transition: { duration: 0.12 } }}
                transition={{ duration: 0.55, times: [0, 0.15, 0.35, 0.55, 0.8, 1], ease: 'linear' }}
                className="inline-block font-medium text-cyan-400"
              >
                {t.words[wordIdx]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p
            className="mt-[22px] max-w-[520px] text-base leading-[1.7]"
            style={{ color: 'var(--text-b)' }}
          >
            {t.heroDesc}
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Magnetic
              data-cursor-hover
              href="#works"
              className="rounded-2xl px-[22px] py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(59,130,246,.35)]"
              style={{ background: 'linear-gradient(120deg,#3B82F6,#6366F1)' }}
            >
              {t.cta1}
            </Magnetic>
            <Magnetic
              data-cursor-hover
              href="#contact"
              className="glass rounded-2xl px-[22px] py-3.5 text-sm font-semibold"
              style={{ color: 'var(--text-h)' }}
            >
              {t.cta2}
            </Magnetic>
            <Magnetic
              data-cursor-hover
              href="#"
              className="rounded-2xl px-[22px] py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(236,72,153,.3)]"
              style={{ background: 'linear-gradient(120deg,#EC4899,#F59E0B)' }}
            >
              {t.cta3}
            </Magnetic>
          </div>
        </div>

        <div className="relative order-first flex min-h-[380px] items-center justify-center min-[861px]:order-none min-[861px]:min-h-[520px]">
          <div
            aria-hidden="true"
            className="animate-floaty absolute rounded-full opacity-40 blur-[58px]"
            style={{
              width: 'min(450px,90vw)',
              height: 'min(450px,90vw)',
              background:
                'conic-gradient(from 200deg,#3B82F6,#8B5CF6,#EC4899,#22D3EE,#FBBF24,#3B82F6)',
            }}
          />
          <div
            aria-hidden="true"
            className="glass absolute rounded-full backdrop-blur-md"
            style={{ width: 'min(410px,84vw)', height: 'min(410px,84vw)' }}
          />
          <div
            aria-hidden="true"
            className="animate-spin-slow absolute rounded-full border-[1.5px] border-dashed border-white/16"
            style={{ width: 'min(462px,92vw)', height: 'min(462px,92vw)' }}
          />

          {imgOk ? (
            <img
              src="/ifan.png"
              alt="Muhamad Ifan Sidiq Maulana"
              onError={() => setImgOk(false)}
              className="animate-floaty relative z-[2]"
              style={{
                width: 'min(430px,86vw)',
                height: 'auto',
                filter: 'drop-shadow(0 24px 44px rgba(0,0,0,.55))',
                WebkitMaskImage: 'linear-gradient(to bottom,#000 74%,transparent 97%)',
                maskImage: 'linear-gradient(to bottom,#000 74%,transparent 97%)',
              }}
            />
          ) : (
            <div
              className="animate-floaty relative z-[2] flex items-center justify-center rounded-full"
              style={{
                width: 'min(360px,72vw)',
                height: 'min(360px,72vw)',
                background: 'linear-gradient(135deg,#3B82F6,#8B5CF6,#EC4899)',
              }}
            >
              <User size={110} className="text-white/90" strokeWidth={1.4} />
            </div>
          )}

          <div
            className="glass absolute z-[3] top-[9%] right-[1%] rotate-6 rounded-full px-[15px] py-2.5 text-[13px] font-semibold shadow-[0_8px_24px_rgba(0,0,0,.25)]"
            style={{ color: 'var(--text-h)' }}
          >
            {t.sticker}
          </div>
          <div
            className="glass absolute z-[3] bottom-[16%] left-0 flex -rotate-[5deg] items-center gap-2 rounded-full px-[15px] py-2.5 text-[13px] font-semibold shadow-[0_8px_24px_rgba(0,0,0,.25)]"
            style={{ color: 'var(--text-h)' }}
          >
            <span className="animate-greenpulse h-2 w-2 rounded-full bg-green-500" />
            Fullstack Dev
          </div>

          <span
            aria-hidden="true"
            className="animate-floaty absolute z-[3] top-[20%] left-[12%] h-3.5 w-3.5 rounded-full bg-cyan-400"
            style={{ boxShadow: '0 0 18px #22D3EE' }}
          />
          <span
            aria-hidden="true"
            className="animate-floaty absolute z-[3] bottom-[26%] right-[9%] h-2.5 w-2.5 rounded-full bg-pink-500"
            style={{ boxShadow: '0 0 16px #EC4899', animationDelay: '-2s' }}
          />
        </div>
      </div>
    </motion.section>
  );
}
