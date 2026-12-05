import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, Download, Eye } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { useCertifications } from '../hooks/usePortfolioData';
import { certFilters } from '../data/certifications';
import CertModal from './CertModal';

export default function Certifications({ standalone = false }) {
  const { lang, t } = useLang();
  const { certifications, loading, error } = useCertifications();
  const [filter, setFilter] = useState('all');
  const [previewIdx, setPreviewIdx] = useState(0);
  const [selectedCert, setSelectedCert] = useState(null);

  const filtered = useMemo(
    () => certifications.filter((c) => filter === 'all' || c.category === filter),
    [certifications, filter]
  );

  const availableFilters = useMemo(
    () => certFilters.filter((f) => f.key === 'all' || certifications.some((c) => c.category === f.key)),
    [certifications]
  );

  const activePreview = filtered[previewIdx] || filtered[0] || null;

  return (
    <section
      id="certifications"
      className={`relative border-b ${standalone ? 'pt-28 pb-24' : 'py-20 sm:py-28'}`}
      style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper)' }}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header Bar */}
        <div
          className="mb-10 flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-[11px] tracking-[0.16em] uppercase"
          style={{ borderColor: 'var(--ink)' }}
        >
          <span>
            {standalone
              ? `ARCHIVE // ${lang === 'id' ? 'KATALOG SERTIFIKASI LENGKAP' : 'FULL CERTIFICATIONS ARCHIVE'}`
              : `CHAPTER 04B — ${lang === 'id' ? 'ARSIP SERTIFIKASI' : 'CERTIFICATIONS ARCHIVE'}`}
          </span>
          <span style={{ color: 'var(--ink-muted)' }}>
            CERT-01 — CERT-{String(certifications.length).padStart(2, '0')}
          </span>
        </div>

        {/* Title & Full Archive ZIP Download Button */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
              {t.ebCert}
            </p>
            <h2 className="font-display-serif mt-2 text-[40px] leading-[1.02] font-bold sm:text-[58px]">
              {t.tCert}.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/certifications.zip"
              download="certifications.zip"
              className="ink-btn-accent inline-flex h-11 items-center gap-2 px-5 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              <Download size={14} />
              <span>{lang === 'id' ? 'UNDUH SEMUA (.ZIP)' : 'DOWNLOAD ARCHIVE (.ZIP)'}</span>
            </a>

            {!standalone && (
              <Link
                to="/certifications"
                className="ink-btn inline-flex h-11 items-center gap-1.5 px-4 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase"
              >
                <span>{t.viewAllCerts}</span>
                <ArrowUpRight size={14} />
              </Link>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {availableFilters.map((f) => {
            const isActive = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => {
                  setFilter(f.key);
                  setPreviewIdx(0);
                }}
                className="border px-3.5 py-2 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors"
                style={{
                  borderColor: 'var(--ink)',
                  backgroundColor: isActive ? 'var(--ink)' : 'var(--paper)',
                  color: isActive ? 'var(--paper)' : 'var(--ink)',
                  boxShadow: isActive ? 'var(--hard-shadow-sm)' : 'none',
                }}
              >
                {t[f.labelKey]}
              </button>
            );
          })}
        </div>

        {/* Loading / Error / Empty / Catalog Content */}
        {loading ? (
          <div className="ink-shadow mt-10 p-10 text-center font-mono text-xs uppercase" style={{ backgroundColor: 'var(--paper-alt)' }}>
            {t.certLoading}
          </div>
        ) : error ? (
          <div className="ink-shadow mt-10 p-10 text-center font-mono text-xs uppercase" style={{ backgroundColor: 'var(--paper-alt)' }}>
            {t.certError}
          </div>
        ) : filtered.length === 0 ? (
          <div className="ink-shadow mt-10 p-10 text-center font-mono text-xs uppercase" style={{ backgroundColor: 'var(--paper-alt)' }}>
            {t.certEmpty}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left: Numbered Archival Catalog Rows (CERT-01 .. CERT-08) */}
            <div className="border-t lg:col-span-7" style={{ borderColor: 'var(--ink)' }}>
              {filtered.map((cert, idx) => {
                const isSelectedPreview = activePreview?.title === cert.title;
                const certCode = `CERT-${String(idx + 1).padStart(2, '0')}`;

                return (
                  <button
                    key={cert.title}
                    type="button"
                    onMouseEnter={() => setPreviewIdx(idx)}
                    onFocus={() => setPreviewIdx(idx)}
                    onClick={() => {
                      setPreviewIdx(idx);
                      setSelectedCert(cert);
                    }}
                    className={`index-row group flex w-full flex-col gap-2 px-4 py-4 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-5 ${
                      isSelectedPreview ? 'index-row-active' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:items-center">
                      <span
                        className="shrink-0 font-mono text-[11px] font-bold tracking-[0.12em] uppercase"
                        style={{ color: 'var(--accent)' }}
                      >
                        {certCode}
                      </span>
                      <div>
                        <h3 className="font-display-serif text-lg leading-snug font-bold sm:text-xl">
                          {cert.title}
                        </h3>
                        <p className="index-muted mt-1 line-clamp-1 text-xs">
                          {cert.desc?.[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 pl-16 sm:pl-0">
                      <span
                        className="index-badge border px-2 py-0.5 font-mono text-[10px] uppercase"
                        style={{ borderColor: 'var(--ink)' }}
                      >
                        {cert.category}
                      </span>
                      <Eye size={15} className="shrink-0 opacity-70 transition-opacity group-hover:opacity-100" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Sticky Newspaper Clipping Preview Frame */}
            <div className="lg:sticky lg:top-24 lg:col-span-5">
              {activePreview && (
                <div
                  className="ink-shadow-lg relative p-5"
                  style={{ backgroundColor: 'var(--paper-elevated)' }}
                >
                  <div className="masking-tape" aria-hidden="true" />

                  <div
                    className="flex items-center justify-between border-b pb-2.5 font-mono text-[10px] tracking-[0.14em] uppercase"
                    style={{ borderColor: 'var(--ink)' }}
                  >
                    <span className="font-bold" style={{ color: 'var(--accent)' }}>
                      CLIPPING // CERT-{String(previewIdx + 1).padStart(2, '0')}
                    </span>
                    <span style={{ color: 'var(--ink-muted)' }}>{activePreview.category}</span>
                  </div>

                  {/* Certificate Image Clipping Frame */}
                  <div
                    onClick={() => setSelectedCert(activePreview)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCert(activePreview);
                      }
                    }}
                    className="group relative mt-4 aspect-[4/3] w-full cursor-pointer overflow-hidden border"
                    style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
                  >
                    {activePreview.image ? (
                      <img
                        src={activePreview.image}
                        alt={activePreview.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Award size={48} strokeWidth={1.3} />
                      </div>
                    )}
                    <div
                      className="absolute right-2.5 bottom-2.5 border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase"
                      style={{
                        borderColor: 'var(--ink)',
                        backgroundColor: 'var(--paper)',
                        color: 'var(--ink)',
                      }}
                    >
                      {lang === 'id' ? 'KLIK PERBESAR' : 'CLICK TO INSPECT'}
                    </div>
                  </div>

                  <h3 className="font-display-serif mt-4 text-xl leading-snug font-bold">
                    {activePreview.title}
                  </h3>
                  {activePreview.desc?.[lang] && (
                    <p className="mt-2 text-[13px] leading-[1.65]" style={{ color: 'var(--ink-muted)' }}>
                      {activePreview.desc[lang]}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(activePreview)}
                      className="ink-btn inline-flex h-10 flex-1 items-center justify-center gap-1.5 px-4 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase"
                    >
                      <Eye size={14} />
                      <span>{lang === 'id' ? 'LIHAT DOKUMEN' : 'OPEN DOCUMENT'}</span>
                    </button>
                    {activePreview.driveUrl && (
                      <a
                        href={activePreview.driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ink-btn-accent inline-flex h-10 items-center gap-1.5 px-4 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase"
                      >
                        <span>DRIVE</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <CertModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  );
}
