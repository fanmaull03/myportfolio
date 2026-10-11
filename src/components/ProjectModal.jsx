import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../context/LangContext';
import { categoryIconFor } from '../lib/projectIcons';

// Rendered via a portal so this fixed overlay always covers the true
// viewport, even though it's mounted inside a Framer Motion section
// whose whileInView transform would otherwise become its containing block.
export default function ProjectModal({ project, onClose }) {
  const { t, lang } = useLang();
  const [imgOk, setImgOk] = useState(true);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    setImgOk(true);
    setSlide(0);
  }, [project]);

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
          className="fixed inset-0 z-[500] flex items-center justify-center bg-black/75 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-deep glass-modal relative max-h-[88vh] w-full max-w-[640px] overflow-y-auto rounded-[16px]"
          >
            {/* accent hairline along the top edge */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px]"
              style={{ background: 'var(--accent)' }}
            />

            <div
              className="relative p-6"
              style={{
                background: 'var(--accent-bg)',
                borderBottom: '1px solid var(--glass-brd)',
              }}
            >
              <button
                data-cursor-hover
                onClick={onClose}
                aria-label="Close"
                className="glass absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-105"
                style={{ color: 'var(--text-h)' }}
              >
                <X size={17} />
              </button>

              <div className="flex items-start gap-3 pr-12">
                <div
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl"
                  style={{
                    background: 'var(--accent-bg)',
                    border: '1px solid var(--glass-brd)',
                  }}
                >
                  {Icon && <Icon size={20} style={{ color: 'var(--text-b)' }} />}
                </div>
                <h2
                  className="font-heading text-2xl leading-tight font-bold"
                  style={{ color: 'var(--text-h)' }}
                >
                  {project.title}
                </h2>
              </div>

              <div className="mt-4 flex flex-wrap gap-[7px]">
                {project.tech.map((tc) => (
                  <span
                    key={tc}
                    className="rounded-lg px-2.5 py-[5px] font-mono text-[11.5px]"
                    style={{
                      color: 'var(--text-h)',
                      background: 'var(--accent-bg)',
                      border: '1px solid var(--glass-brd)',
                    }}
                  >
                    {tc}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6">
              {imgOk && project.images?.length > 0 ? (
                <div className="relative">
                  <div
                    className="relative h-[360px] w-full overflow-hidden rounded-2xl"
                    style={{
                      border: '1px solid var(--glass-brd)',
                      background: 'var(--accent-bg)',
                    }}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.img
                        key={project.images[slide]}
                        src={project.images[slide]}
                        alt={project.title}
                        onError={() => setImgOk(false)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="absolute inset-0 h-full w-full object-contain"
                      />
                    </AnimatePresence>
                  </div>

                  {project.images.length > 1 && (
                    <>
                      <button
                        data-cursor-hover
                        onClick={() => setSlide((s) => (s - 1 + project.images.length) % project.images.length)}
                        aria-label="Previous image"
                        className="glass absolute top-1/2 left-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full"
                        style={{ color: 'var(--text-h)' }}
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        data-cursor-hover
                        onClick={() => setSlide((s) => (s + 1) % project.images.length)}
                        aria-label="Next image"
                        className="glass absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full"
                        style={{ color: 'var(--text-h)' }}
                      >
                        <ChevronRight size={16} />
                      </button>
                      <div className="mt-3 flex justify-center gap-2">
                        {project.images.map((src, i) => (
                          <button
                            key={src}
                            data-cursor-hover
                            onClick={() => setSlide(i)}
                            aria-label={`Go to image ${i + 1}`}
                            className="h-2 rounded-full transition-all"
                            style={{
                              width: i === slide ? 18 : 8,
                              background: i === slide ? 'var(--accent)' : 'var(--line)',
                            }}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div
                  className="flex h-[180px] items-center justify-center rounded-2xl"
                  style={{
                    background: 'var(--accent-bg)',
                    border: '1px solid var(--glass-brd)',
                  }}
                >
                  <span
                    className="text-gradient font-alt text-3xl font-extrabold"
                    style={{ letterSpacing: '-1px' }}
                  >
                    {project.title}
                  </span>
                </div>
              )}

              <div
                className="mt-6 mb-2 flex items-center gap-3 font-mono text-[12px] tracking-[2px] uppercase"
                style={{ color: 'var(--accent)' }}
              >
                <span aria-hidden="true" className="inline-block h-px w-7" style={{ background: 'var(--accent-brd)' }} />
                {t.aboutProject}
              </div>
              <p className="text-[15px] leading-[1.75]" style={{ color: 'var(--text-b)' }}>
                {project.desc[lang]}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  data-cursor-hover
                  href={project.demoUrl || project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pop sheen inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold"
                >
                  <ExternalLink size={15} /> {t.viewLive}
                </a>
                {project.githubUrl && (
                  <a
                    data-cursor-hover
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass sheen inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold"
                    style={{ color: 'var(--text-h)' }}
                  >
                    <SiGithub size={15} /> GitHub
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
