import { Award, ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../context/LangContext';

export default function CertModal({ cert, onClose }) {
  const { lang, t } = useLang();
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

  if (!cert) return null;

  return createPortal(
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-clipping-title"
      className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="print-border print-shadow-lg max-h-[90vh] w-full max-w-[680px] overflow-y-auto"
        style={{ backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
      >
        <div
          className="flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-7"
          style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--line)' }}
        >
          <div>
            <p
              className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
              style={{ color: 'var(--accent-text)' }}
            >
              {cert.code ?? 'CERT'} // {cert.category}
            </p>
            <h2
              id="cert-clipping-title"
              className="font-editorial mt-1 text-2xl leading-tight font-bold"
            >
              {cert.title}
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

        <div className="p-5 sm:p-7">
          {imgOk && cert.image ? (
            <div className="print-border overflow-hidden bg-[#171614]">
              <img
                src={cert.image}
                alt={cert.title}
                onError={() => setImgOk(false)}
                className="max-h-[420px] w-full object-contain"
              />
            </div>
          ) : (
            <div
              className="print-border flex h-[180px] items-center justify-center gap-3"
              style={{ backgroundColor: 'var(--paper-alt)' }}
            >
              <Award size={32} />
              <span className="font-mono text-xs uppercase">{cert.code ?? 'CERTIFICATE'}</span>
            </div>
          )}

          <p className="mt-5 text-[15px] leading-[1.8]" style={{ color: 'var(--ink)' }}>
            {cert.desc[lang]}
          </p>

          <div
            className="mt-6 flex flex-wrap items-center gap-3 border-t pt-5"
            style={{ borderColor: 'var(--line)' }}
          >
            {cert.driveUrl && (
              <a
                href={cert.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="print-border print-shadow inline-flex min-h-[44px] items-center gap-2 px-5 font-mono text-xs font-semibold tracking-[0.1em] uppercase"
                style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
              >
                <ExternalLink size={15} />
                <span>{t.viewCertificate}</span>
              </a>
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
