import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../context/LangContext';
import { categoryIconFor } from '../lib/projectIcons';
import { rgba } from '../lib/color';

// Rendered via a portal so this fixed overlay always covers the true
// viewport, even though it's mounted inside a Framer Motion section
// whose whileInView transform would otherwise become its containing block.
export default function ProjectModal({ project, onClose }) {
  const { t, lang } = useLang();

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const Icon = project ? categoryIconFor(project.cats) : null;

  return createPortal(
    <AnimatePresence>
      {project && (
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
            className="max-h-[88vh] w-full max-w-[640px] overflow-y-auto rounded-[24px]"
            style={{ background: 'var(--bg)', border: '1px solid var(--glass-brd)' }}
          >
            <div
              className="relative p-6"
              style={{ background: `linear-gradient(135deg, ${rgba(project.accent, 0.35)}, ${rgba(project.accent, 0.08)})` }}
            >
              <button
                data-cursor-hover
                onClick={onClose}
                aria-label="Close"
                className="glass absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full"
                style={{ color: 'var(--text-h)' }}
              >
                <X size={17} />
              </button>

              <div className="flex items-start gap-3 pr-12">
                <div
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl"
                  style={{
                    background: rgba(project.accent, 0.2),
                    border: `1px solid ${rgba(project.accent, 0.45)}`,
                  }}
                >
                  {Icon && <Icon size={20} style={{ color: project.accent }} />}
                </div>
                <div>
                  <h2
                    className="font-heading text-2xl leading-tight font-bold"
                    style={{ color: 'var(--text-h)' }}
                  >
                    {project.title}
                  </h2>
                  <span
                    className="mt-2 inline-block rounded-full px-[10px] py-[3px] text-[11px] font-semibold text-white"
                    style={{ background: rgba(project.accent, 0.9) }}
                  >
                    {project.badge[lang]}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-[7px]">
                {project.tech.map((tc) => (
                  <span
                    key={tc}
                    className="rounded-lg px-2.5 py-[5px] font-mono text-[11.5px]"
                    style={{
                      color: 'var(--text-h)',
                      background: rgba(project.accent, 0.16),
                      border: `1px solid ${rgba(project.accent, 0.35)}`,
                    }}
                  >
                    {tc}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6">
              <div
                className="flex h-[180px] items-center justify-center rounded-2xl"
                style={{
                  background: `linear-gradient(140deg, ${rgba(project.accent, 0.35)}, ${rgba(project.accent, 0.08)})`,
                }}
              >
                <span
                  className="font-heading text-3xl font-bold opacity-70"
                  style={{ color: project.accent }}
                >
                  {project.title}
                </span>
              </div>

              <div className="mt-6 mb-2 font-mono text-[12px] tracking-[2px] text-violet-400 uppercase">
                {t.aboutProject}
              </div>
              <p className="text-[15px] leading-[1.75]" style={{ color: 'var(--text-b)' }}>
                {project.desc[lang]}
              </p>

              <a
                data-cursor-hover
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white"
                style={{ background: `linear-gradient(120deg, ${project.accent}, ${rgba(project.accent, 0.7)})` }}
              >
                <ExternalLink size={15} /> {t.viewLive}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
