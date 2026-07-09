import { AnimatePresence, motion } from 'framer-motion';
import { Award, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../context/LangContext';
import { rgba } from '../lib/color';

// Portal-rendered for the same reason as ProjectModal: it must escape the
// transformed whileInView ancestor to stay truly viewport-fixed.
export default function CertModal({ cert, onClose }) {
  const { lang } = useLang();
  const [imgOk, setImgOk] = useState(true);

  useEffect(() => {
    setImgOk(true);
  }, [cert]);

  useEffect(() => {
    if (!cert) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [cert, onClose]);

  return createPortal(
    <AnimatePresence>
      {cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-[720px] overflow-y-auto rounded-[24px]"
            style={{ background: 'var(--bg)', border: '1px solid var(--glass-brd)' }}
          >
            <div
              className="relative flex items-start justify-between gap-4 p-5"
              style={{ background: rgba(cert.color, 0.16), borderBottom: `1px solid ${rgba(cert.color, 0.3)}` }}
            >
              <h2 className="font-heading text-xl font-bold" style={{ color: 'var(--text-h)' }}>
                {cert.title}
              </h2>
              <button
                data-cursor-hover
                onClick={onClose}
                aria-label="Close"
                className="glass flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full"
                style={{ color: 'var(--text-h)' }}
              >
                <X size={17} />
              </button>
            </div>

            <div className="p-5">
              {imgOk && cert.image ? (
                <img
                  src={cert.image}
                  alt={cert.title}
                  onError={() => setImgOk(false)}
                  className="w-full rounded-2xl"
                />
              ) : (
                <div
                  className="flex h-[280px] w-full items-center justify-center rounded-2xl"
                  style={{
                    background: `linear-gradient(140deg, ${rgba(cert.color, 0.35)}, ${rgba(cert.color, 0.08)})`,
                  }}
                >
                  <Award size={64} style={{ color: cert.color }} strokeWidth={1.4} />
                </div>
              )}

              {cert.desc && (
                <p className="mt-4 text-sm leading-[1.7]" style={{ color: 'var(--text-b)' }}>
                  {cert.desc[lang]}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
