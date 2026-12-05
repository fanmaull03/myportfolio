import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ExternalLink, Layers, X } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { useLang } from '../context/LangContext';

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
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (project.images?.length > 1) {
        if (e.key === 'ArrowRight') {
          setSlide((s) => (s + 1) % project.images.length);
        } else if (e.key === 'ArrowLeft') {
          setSlide((s) => (s - 1 + project.images.length) % project.images.length);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasValidLiveLink = Boolean(project.demoUrl || (project.link && project.link !== '#'));

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Specification Sheet`}
      onClick={onClose}
      className="fixed inset-0 z-[500] flex items-center justify-center bg-[#111111]/75 p-4 backdrop-blur-[2px]"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="ink-shadow-lg relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto"
        style={{ backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
      >
        {/* Top Specification Sheet Header */}
        <div
          className="sticky top-0 z-20 flex items-center justify-between border-b px-5 py-3.5"
          style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
        >
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] uppercase">
            <span className="inline-block h-2 w-2" style={{ backgroundColor: 'var(--accent)' }} />
            <span>SPEC SHEET // {project.slug.toUpperCase()}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specification sheet"
            className="ink-btn flex h-9 w-9 items-center justify-center"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-5 sm:p-8">
          {/* Title & Category Stamp */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--ink)' }}>
            <div>
              <div className="font-mono text-[10px] tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
                {project.cats.join(' · ')}
              </div>
              <h2 className="font-display-serif mt-1 text-3xl leading-tight font-bold sm:text-4xl">
                {project.title}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((tc) => (
                <span
                  key={tc}
                  className="border px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase"
                  style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
                >
                  {tc}
                </span>
              ))}
            </div>
          </div>

          {/* Image Plate Gallery */}
          <div className="mt-6">
            {imgOk && project.images?.length > 0 ? (
              <div>
                <div
                  className="relative flex h-[280px] w-full items-center justify-center overflow-hidden border sm:h-[380px]"
                  style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
                >
                  <img
                    src={project.images[slide]}
                    alt={`${project.title} screenshot ${slide + 1}`}
                    onError={() => setImgOk(false)}
                    className="h-full w-full object-contain"
                  />

                  {project.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => setSlide((s) => (s - 1 + project.images.length) % project.images.length)}
                        aria-label="Previous plate"
                        className="ink-btn absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlide((s) => (s + 1) % project.images.length)}
                        aria-label="Next plate"
                        className="ink-btn absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </>
                  )}
                </div>

                {project.images.length > 1 && (
                  <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase">
                    <span style={{ color: 'var(--ink-muted)' }}>
                      PLATE {String(slide + 1).padStart(2, '0')} / {String(project.images.length).padStart(2, '0')}
                    </span>
                    <div className="flex gap-1.5">
                      {project.images.map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setSlide(idx)}
                          aria-label={`View plate ${idx + 1}`}
                          className="h-6 min-w-[28px] border font-mono text-[10px]"
                          style={{
                            borderColor: 'var(--ink)',
                            backgroundColor: idx === slide ? 'var(--ink)' : 'var(--paper)',
                            color: idx === slide ? 'var(--paper)' : 'var(--ink)',
                          }}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div
                className="flex h-[180px] flex-col items-center justify-center border p-6 text-center"
                style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
              >
                <Layers size={28} strokeWidth={1.4} />
                <span className="mt-2 font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                  ARCHIVAL RECORD // NO SCREENSHOT PLATE
                </span>
              </div>
            )}
          </div>

          {/* Editorial Description */}
          <div className="mt-7 border-t pt-5" style={{ borderColor: 'var(--ink-faint)' }}>
            <div className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
              {t.aboutProject}
            </div>
            <p className="mt-3 text-[15px] leading-[1.8]" style={{ color: 'var(--ink)' }}>
              {project.desc[lang]}
            </p>
          </div>

          {/* Action Footer */}
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t pt-5" style={{ borderColor: 'var(--ink)' }}>
            {hasValidLiveLink && (
              <a
                href={project.demoUrl || project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-btn-accent inline-flex h-11 items-center gap-2 px-5 font-mono text-xs font-semibold tracking-[0.12em] uppercase"
              >
                <ExternalLink size={14} />
                <span>{project.demoUrl ? t.viewLive : lang === 'id' ? 'BUKA TAUTAN' : 'OPEN LINK'}</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-btn inline-flex h-11 items-center gap-2 px-5 font-mono text-xs font-semibold tracking-[0.12em] uppercase"
              >
                <SiGithub size={14} />
                <span>GITHUB REPO</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="ink-btn ml-auto inline-flex h-11 items-center px-4 font-mono text-xs uppercase"
            >
              {lang === 'id' ? 'TUTUP [ESC]' : 'CLOSE [ESC]'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
