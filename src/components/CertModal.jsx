import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../context/LangContext';

// Portal-rendered for the same reason as ProjectModal: it must escape the
// transformed whileInView ancestor to stay truly viewport-fixed.
export default function CertModal({ cert, onClose }) {
  const { t, lang } = useLang();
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
          className="fixed inset-0 z-[500] flex items-center justify-center bg-black/75 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-deep glass-modal relative max-h-[88vh] w-full max-w-[720px] overflow-y-auto rounded-[16px]"
          >
            {/* accent hairline along the top edge */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px]"
              style={{ background: 'var(--accent)' }}
            />

            <div
              className="relative flex items-start justify-between gap-4 p-5"
              style={{
                background: 'var(--accent-bg)',
                borderBottom: '1px solid var(--glass-brd)',
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
                  style={{
                    background: 'var(--accent-bg)',
                    border: '1px solid var(--glass-brd)',
                  }}
                >
                  <Award size={18} style={{ color: 'var(--text-b)' }} />
                </div>
                <h2 className="font-heading text-xl font-bold" style={{ color: 'var(--text-h)' }}>
                  {cert.title}
                </h2>
              </div>
              <button
                data-cursor-hover
                onClick={onClose}
                aria-label="Close"
                className="glass flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full transition-transform hover:scale-105"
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
                  style={{ border: '1px solid var(--glass-brd)' }}
                />
              ) : (
                <div
                  className="flex h-[280px] w-full items-center justify-center rounded-2xl"
                  style={{
                    background: 'var(--accent-bg)',
                    border: '1px solid var(--glass-brd)',
                  }}
                >
                  <Award size={64} style={{ color: 'var(--text-b)' }} strokeWidth={1.4} />
                </div>
              )}

              {cert.desc && (
                <p className="mt-4 text-sm leading-[1.7]" style={{ color: 'var(--text-b)' }}>
                  {cert.desc[lang]}
                </p>
              )}

              {cert.driveUrl && (
                <a
                  data-cursor-hover
                  href={cert.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pop sheen mt-5 inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold"
                >
                  <ExternalLink size={15} /> {t.viewCertificate}
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
