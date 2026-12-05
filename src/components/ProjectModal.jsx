import { ChevronLeft, ChevronRight, ExternalLink, FileText, GitBranch, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../context/LangContext';

export default function ProjectModal({ project, archiveCode = 'ARCHIVE #01', onClose }) {
  const { t, lang } = useLang();
  const [index, setIndex] = useState(0);
  const [imgOk, setImgOk] = useState(true);
  const images = project?.images ?? [];

  useEffect(() => {
    setIndex(0);
    setImgOk(true);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (images.length > 1 && e.key === 'ArrowRight') {
        setImgOk(true);
        setIndex((i) => (i + 1) % images.length);
      }
      if (images.length > 1 && e.key === 'ArrowLeft') {
        setImgOk(true);
        setIndex((i) => (i - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, images.length]);

  if (!project) return null;

  return createPortal(
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-spec-title"
      className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="print-border print-shadow-lg max-h-[90vh] w-full max-w-[780px] overflow-y-auto"
        style={{ backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
      >
        {/* Print Spec Sheet Top Strip */}
        <div
          className="flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-7"
          style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--line)' }}
        >
          <div>
            <p
              className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
              style={{ color: 'var(--accent-text)' }}
            >
              SPEC SHEET // {archiveCode}
            </p>
            <h2
              id="project-spec-title"
              className="font-editorial mt-1 text-2xl leading-tight font-bold sm:text-3xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            className="print-border inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
            style={{ backgroundColor: 'var(--paper)' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7">
          {/* Screenshot Gallery */}
          {imgOk && images[index] ? (
            <div className="print-border overflow-hidden bg-[#151412]">
              <div className="relative flex h-[240px] items-center justify-center sm:h-[380px]">
                <img
                  src={images[index]}
                  alt={`${project.title} screenshot ${index + 1}`}
                  onError={() => setImgOk(false)}
                  className="h-full w-full object-contain"
                />
              </div>

              {images.length > 1 && (
                <div
                  className="flex items-center justify-between border-t px-3 py-2"
                  style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--line)' }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setImgOk(true);
                      setIndex((i) => (i - 1 + images.length) % images.length);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-1 px-2 font-mono text-xs font-semibold uppercase hover:text-[var(--accent-text)]"
                  >
                    <ChevronLeft size={16} />
                    <span>PREV</span>
                  </button>
                  <span className="font-mono text-xs font-semibold">
                    FIG. {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setImgOk(true);
                      setIndex((i) => (i + 1) % images.length);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-1 px-2 font-mono text-xs font-semibold uppercase hover:text-[var(--accent-text)]"
                  >
                    <span>NEXT</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div
              className="print-border flex h-[190px] flex-col items-center justify-center gap-2 p-6 text-center"
              style={{ backgroundColor: 'var(--paper-alt)', color: 'var(--ink-muted)' }}
            >
              <FileText size={30} strokeWidth={1.5} />
              <span className="font-mono text-xs tracking-[0.12em] uppercase">{t.noPreview}</span>
            </div>
          )}

          {/* Tech Stamps */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tc) => (
              <span
                key={tc}
                className="print-border px-2.5 py-1 font-mono text-[11px] font-medium uppercase"
                style={{ backgroundColor: 'var(--paper-alt)' }}
              >
                {tc}
              </span>
            ))}
          </div>

          {/* Description */}
          <div className="mt-6 border-t pt-5" style={{ borderColor: 'var(--line-soft)' }}>
            <p
              className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
              style={{ color: 'var(--accent-text)' }}
            >
              {t.aboutProject}
            </p>
            <p className="mt-2.5 text-[15px] leading-[1.8]" style={{ color: 'var(--ink)' }}>
              {project.desc[lang]}
            </p>
          </div>

          {/* Action Links */}
          <div
            className="mt-7 flex flex-wrap items-center gap-3 border-t pt-5"
            style={{ borderColor: 'var(--line)' }}
          >
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="print-border print-shadow inline-flex min-h-[44px] items-center gap-2 px-5 font-mono text-xs font-semibold tracking-[0.1em] uppercase"
                style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
              >
                <ExternalLink size={15} />
                <span>{t.viewLive}</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="print-border print-shadow inline-flex min-h-[44px] items-center gap-2 px-5 font-mono text-xs font-semibold tracking-[0.1em] uppercase"
                style={{ backgroundColor: 'var(--ink)', color: 'var(--paper)' }}
              >
                <GitBranch size={15} />
                <span>{t.viewRepo}</span>
              </a>
            )}

            {!project.demoUrl && !project.githubUrl && (
              <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                {t.privateProjectNote}
              </span>
            )}

            <button
              type="button"
              onClick={onClose}
              className="print-border ml-auto inline-flex min-h-[44px] items-center px-4 font-mono text-xs font-semibold uppercase hover:bg-[var(--ink)] hover:text-[var(--paper)]"
            >
              {t.closeLabel}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
