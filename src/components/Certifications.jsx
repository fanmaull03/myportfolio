import { ArrowLeft, Award, Download, ExternalLink, Eye } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { certifications, certFilters } from '../data/certifications';
import CertModal from './CertModal';

export default function Certifications({ standalone = false }) {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState('all');
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [failedImgs, setFailedImgs] = useState({});

  const filtered = useMemo(
    () =>
      certifications
        .map((item, idx) => ({
          ...item,
          code: `CERT-${String(idx + 1).padStart(2, '0')}`,
        }))
        .filter((c) => filter === 'all' || c.category === filter),
    [filter]
  );

  const previewCert = filtered[hoveredIdx] ?? filtered[0] ?? null;

  return (
    <section
      id="certifications"
      className={`relative border-b px-5 sm:px-10 lg:px-20 ${
        standalone ? 'min-h-[100dvh] pt-28 pb-24' : 'py-20 sm:py-28 lg:py-32'
      }`}
      style={{ backgroundColor: 'var(--paper)', borderColor: 'var(--line)', color: 'var(--ink)' }}
    >
      <div className="mx-auto max-w-[1260px]">
        {standalone && (
          <Link
            to="/"
            className="mb-4 inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase hover:text-[var(--accent-text)]"
          >
            <ArrowLeft size={14} />
            <span>{t.backHome}</span>
          </Link>
        )}

        {/* Section Header + Bulk ZIP Download */}
        <div
          className="flex flex-col justify-between gap-6 border-b pb-6 lg:flex-row lg:items-end"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <p
              className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
              style={{ color: 'var(--accent-text)' }}
            >
              {t.ebCert}
            </p>
            <h2
              className="font-editorial mt-2 font-bold"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', lineHeight: 1.04 }}
            >
              {t.tCert}
              <span style={{ color: 'var(--accent)' }}>.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/certifications.zip"
              download
              className="print-border print-shadow inline-flex min-h-[44px] items-center gap-2 px-4 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-transform hover:-translate-y-0.5 active:translate-y-0"
              style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
            >
              <Download size={14} />
              <span>{t.downloadAllCerts}</span>
            </a>

            {!standalone && (
              <Link
                to="/certifications"
                className="print-border inline-flex min-h-[44px] items-center px-4 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
                style={{ backgroundColor: 'var(--paper-alt)' }}
              >
                {t.viewAllCerts}
              </Link>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter certifications">
          {certFilters.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(f.key);
                  setHoveredIdx(0);
                }}
                className="print-border inline-flex min-h-[44px] items-center px-3.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors"
                style={{
                  backgroundColor: active ? 'var(--ink)' : 'var(--paper-alt)',
                  color: active ? 'var(--paper)' : 'var(--ink)',
                }}
              >
                {t[f.labelKey]}
              </button>
            );
          })}
        </div>

        {/* Catalogue Rows + Newspaper Clipping Preview Frame */}
        {filtered.length === 0 ? (
          <div
            className="print-border mt-8 p-10 text-center"
            style={{ backgroundColor: 'var(--paper-alt)' }}
          >
            <p className="font-mono text-sm">{t.certEmpty}</p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="print-border print-shadow mt-5 inline-flex min-h-[44px] items-center px-5 font-mono text-xs font-semibold uppercase"
              style={{ backgroundColor: 'var(--accent)', color: '#111111' }}
            >
              {t.resetFilter}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left: Numbered Index Catalogue (CERT-01 .. CERT-07) */}
            <div className="border-b lg:col-span-7" style={{ borderColor: 'var(--line)' }}>
              {filtered.map((cert, idx) => {
                const isPreviewed = previewCert?.code === cert.code;
                return (
                  <button
                    key={cert.code}
                    type="button"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onClick={() => setSelected(cert)}
                    className="group flex min-h-[72px] w-full flex-col justify-between gap-2 border-t px-4 py-4 text-left transition-colors sm:flex-row sm:items-center sm:gap-4"
                    style={{
                      borderColor: 'var(--line)',
                      backgroundColor: isPreviewed ? 'var(--ink)' : 'transparent',
                      color: isPreviewed ? 'var(--paper)' : 'var(--ink)',
                    }}
                  >
                    <div className="flex min-w-0 items-baseline gap-3 sm:gap-4">
                      <span
                        className="shrink-0 font-mono text-xs font-semibold tracking-[0.12em]"
                        style={{ color: isPreviewed ? 'var(--accent)' : 'var(--accent-text)' }}
                      >
                        {cert.code}
                      </span>
                      <span className="font-editorial text-lg leading-snug font-bold sm:text-xl">
                        {cert.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
                      <span className="border border-current/40 px-2 py-0.5 font-mono text-[10px] uppercase">
                        {cert.category}
                      </span>
                      <Eye size={15} className="opacity-80" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Newspaper Clipping Preview Frame */}
            <aside className="lg:sticky lg:top-24 lg:col-span-5">
              {previewCert && (
                <div
                  className="print-border print-shadow-lg p-4 sm:p-5"
                  style={{ backgroundColor: 'var(--paper-alt)' }}
                >
                  <div
                    className="mb-3 flex items-center justify-between border-b pb-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <span style={{ color: 'var(--accent-text)' }}>
                      CLIPPING // {previewCert.code}
                    </span>
                    <span>{previewCert.category}</span>
                  </div>

                  {/* Certificate Image Frame */}
                  <button
                    type="button"
                    onClick={() => setSelected(previewCert)}
                    aria-label={`Inspect ${previewCert.title}`}
                    className="print-border group relative block aspect-[4/3] w-full overflow-hidden bg-[#171614]"
                  >
                    {previewCert.image && !failedImgs[previewCert.code] ? (
                      <img
                        src={previewCert.image}
                        alt={previewCert.title}
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [previewCert.code]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#F4F2EC]">
                        <Award size={36} strokeWidth={1.5} />
                        <span className="font-mono text-xs">{previewCert.code}</span>
                      </div>
                    )}
                  </button>

                  <h3 className="font-editorial mt-4 text-xl leading-snug font-bold">
                    {previewCert.title}
                  </h3>
                  <p
                    className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {previewCert.desc[lang]}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t pt-4" style={{ borderColor: 'var(--line-soft)' }}>
                    <button
                      type="button"
                      onClick={() => setSelected(previewCert)}
                      className="print-border inline-flex min-h-[44px] items-center px-4 font-mono text-[11px] font-semibold uppercase transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
                      style={{ backgroundColor: 'var(--paper)' }}
                    >
                      {t.inspectCaseStudy.split(' ')[0]} FULL VIEW
                    </button>

                    {previewCert.driveUrl && (
                      <a
                        href={previewCert.driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 px-2 font-mono text-[11px] font-semibold uppercase underline underline-offset-4 hover:text-[var(--accent-text)]"
                      >
                        <ExternalLink size={14} />
                        <span>{t.viewCertificate}</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </aside>
          </div>
        )}
      </div>

      <CertModal cert={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
