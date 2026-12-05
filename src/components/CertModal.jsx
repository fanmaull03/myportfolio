import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, ExternalLink, X } from 'lucide-react';
import { useLang } from '../context/LangContext';

export default function CertModal({ cert, onClose }) {
  const { t, lang } = useLang();
  const [imgOk, setImgOk] = useState(true);

  useEffect(() => {
    setImgOk(true);
  }, [cert]);

  useEffect(() => {
    if (!cert) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [cert, onClose]);

  if (!cert) return null;

  const pages = cert.images?.length ? cert.images : cert.image ? [cert.image] : [];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} Certificate Preview`}
      onClick={onClose}
      className="fixed inset-0 z-[500] flex items-center justify-center bg-[#111111]/75 p-4 backdrop-blur-[2px]"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="ink-shadow-lg relative max-h-[90vh] w-full max-w-[760px] overflow-y-auto"
        style={{ backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
      >
        {/* Top Archival Bar */}
        <div
          className="sticky top-0 z-20 flex items-center justify-between border-b px-5 py-3.5"
          style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
        >
          <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] uppercase">
            <span className="inline-block h-2 w-2" style={{ backgroundColor: 'var(--accent)' }} />
            <span>CERTIFICATION ARCHIVE // {cert.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="ink-btn flex h-9 w-9 items-center justify-center"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-5 sm:p-7">
          <h2 className="font-display-serif text-2xl leading-tight font-bold sm:text-3xl">
            {cert.title}
          </h2>

          {/* Certificate Images */}
          <div className="mt-5">
            {imgOk && pages.length > 0 ? (
              <div className="space-y-4">
                {pages.map((src, index) => (
                  <div
                    key={src}
                    className="overflow-hidden border"
                    style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
                  >
                    <img
                      src={src}
                      alt={`${cert.title} — ${lang === 'id' ? 'halaman' : 'page'} ${index + 1}`}
                      onError={() => setImgOk(false)}
                      className="block w-full"
                    />
                    {pages.length > 1 && (
                      <div
                        className="border-t px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase"
                        style={{ borderColor: 'var(--ink)', color: 'var(--ink-muted)' }}
                      >
                        PAGE {index + 1} OF {pages.length}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="flex h-[260px] w-full flex-col items-center justify-center border"
                style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
              >
                <Award size={56} strokeWidth={1.3} />
                <span className="mt-2 font-mono text-xs uppercase" style={{ color: 'var(--ink-muted)' }}>
                  IMAGE UNAVAILABLE
                </span>
              </div>
            )}
          </div>

          {cert.desc?.[lang] && (
            <p className="mt-5 text-[14.5px] leading-[1.75]" style={{ color: 'var(--ink)' }}>
              {cert.desc[lang]}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t pt-5" style={{ borderColor: 'var(--ink)' }}>
            {cert.driveUrl && (
              <a
                href={cert.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-btn-accent inline-flex h-11 items-center gap-2 px-5 font-mono text-xs font-semibold tracking-[0.12em] uppercase"
              >
                <ExternalLink size={14} />
                <span>{t.viewCertificate}</span>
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
