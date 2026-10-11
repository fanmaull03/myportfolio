import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const LETTERS = ['M', 'I', 'S', 'M'];

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = '';
    }, 2200);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          className="fixed inset-0 z-[9000] flex items-center justify-center"
          style={{ background: 'var(--bg)' }}
        >
          <div className="relative text-center">
            <div className="flex justify-center overflow-hidden">
              {LETTERS.map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.15 + i * 0.11, ease: [0.16, 1, 0.3, 1] }}
                  className="text-gradient inline-block font-heading font-bold leading-none"
                  style={{ fontSize: 'clamp(64px,13vw,130px)', letterSpacing: '-2px' }}
                >
                  {ch}
                </motion.span>
              ))}
            </div>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="glow-hairline mx-auto mt-6 w-[240px]"
            />

            <motion.div
              initial={{ opacity: 0, letterSpacing: '4px' }}
              animate={{ opacity: 1, letterSpacing: '11px' }}
              transition={{ duration: 1.1, delay: 0.7, ease: 'easeOut' }}
              className="text-gradient mt-5 pl-3 font-alt text-[17px] font-bold uppercase"
            >
              Ivanka
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 flex justify-center gap-2.5"
            >
              {[0, 0.2, 0.4].map((d) => (
                <span
                  key={d}
                  className="animate-dotload h-[7px] w-[7px] rounded-full"
                  style={{ background: 'var(--accent)', animationDelay: `${d}s` }}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
