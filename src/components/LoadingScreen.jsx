import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = '';
    }, 1900);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9000] flex items-center justify-center bg-[#0A0E1A]"
        >
          <div className="text-center">
            <div
              className="text-gradient font-heading font-bold leading-none"
              style={{ fontSize: 'clamp(56px,12vw,120px)' }}
            >
              MISM
            </div>
            <div
              className="mt-3.5 pl-3 font-mono text-[13px] uppercase text-slate-400"
              style={{ letterSpacing: '11px' }}
            >
              IVANKA
            </div>
            <div className="mt-8 flex justify-center gap-2.5">
              <span className="animate-dotload h-[11px] w-[11px] rounded-full bg-blue-500" />
              <span
                className="animate-dotload h-[11px] w-[11px] rounded-full bg-violet-500"
                style={{ animationDelay: '0.2s' }}
              />
              <span
                className="animate-dotload h-[11px] w-[11px] rounded-full bg-pink-500"
                style={{ animationDelay: '0.4s' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
