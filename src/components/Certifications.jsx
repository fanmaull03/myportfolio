import { AnimatePresence, motion } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLang } from '../context/LangContext';
import { useCertifications } from '../hooks/usePortfolioData';
import { certFilters } from '../data/certifications';
import { rgba, glowShadow } from '../lib/color';
import CertModal from './CertModal';

const PAGE_SIZE = 8;

function CertCard({ cert, onOpen }) {
  const [imgOk, setImgOk] = useState(true);

  return (
    <motion.div
      layout
      data-cursor-hover
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
      onClick={() => onOpen(cert)}
      className="glass relative cursor-pointer overflow-hidden rounded-[20px] p-4"
      style={{ boxShadow: glowShadow(cert.color) }}
    >
      <div
        className="flex h-[150px] w-full items-center justify-center overflow-hidden rounded-2xl"
        style={{ background: `linear-gradient(140deg, ${rgba(cert.color, 0.35)}, ${rgba(cert.color, 0.08)})` }}
      >
        {imgOk && cert.image ? (
          <img
            src={cert.image}
            alt={cert.title}
            onError={() => setImgOk(false)}
            className="h-full w-full object-cover"
          />
        ) : (
          <Award size={40} style={{ color: cert.color }} strokeWidth={1.4} />
        )}
      </div>
      <h3
        className="mt-3 font-heading text-[15px] leading-snug font-semibold"
        style={{ color: 'var(--text-h)' }}
      >
        {cert.title}
      </h3>
    </motion.div>
  );
}

export default function Certifications() {
  const { t } = useLang();
  const { certifications, loading, error } = useCertifications();
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () => certifications.filter((c) => filter === 'all' || c.category === filter),
    [certifications, filter]
  );

  useEffect(() => {
    setPage(1);
  }, [filter]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative z-[2] mx-auto max-w-[1180px] px-6 pt-10 pb-[70px]"
    >
      <div className="mb-3 font-mono text-[13px] tracking-[2px] text-amber-400">{t.ebCert}</div>
      <h2
        className="mb-[26px] font-heading font-bold tracking-[-1px]"
        style={{ fontSize: 'clamp(30px,4.5vw,52px)', color: 'var(--text-h)' }}
      >
        {t.tCert}
      </h2>

      <div className="mb-[30px] flex flex-wrap gap-2.5">
        {certFilters.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              data-cursor-hover
              onClick={() => setFilter(f.key)}
              className={
                active
                  ? 'cursor-pointer rounded-full border-none px-[18px] py-2.5 text-[13.5px] font-semibold whitespace-nowrap text-white shadow-[0_6px_18px_rgba(251,191,36,.35)] transition-all'
                  : 'glass cursor-pointer rounded-full px-[18px] py-2.5 text-[13.5px] font-medium whitespace-nowrap transition-all'
              }
              style={
                active
                  ? { background: 'linear-gradient(120deg,#FBBF24,#F59E0B)' }
                  : { color: 'var(--text-b)' }
              }
            >
              {t[f.labelKey]}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="glass rounded-[20px] p-10 text-center text-sm" style={{ color: 'var(--text-b)' }}>
          {t.certLoading}
        </div>
      ) : error ? (
        <div className="glass rounded-[20px] p-10 text-center text-sm" style={{ color: 'var(--text-b)' }}>
          {t.certError}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-[20px] p-10 text-center text-sm" style={{ color: 'var(--text-b)' }}>
          {t.certEmpty}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {paginated.map((c) => (
                <CertCard key={c.title} cert={c} onOpen={setSelected} />
              ))}
            </AnimatePresence>
          </div>

          {pageCount > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                data-cursor-hover
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                aria-label="Previous page"
                className="glass flex h-9 w-9 items-center justify-center rounded-full disabled:cursor-not-allowed disabled:opacity-35"
                style={{ color: 'var(--text-h)' }}
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    data-cursor-hover
                    onClick={() => setPage(n)}
                    aria-label={`Page ${n}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-[12.5px] font-semibold transition-all"
                    style={
                      n === page
                        ? { background: 'linear-gradient(120deg,#FBBF24,#F59E0B)', color: '#fff' }
                        : { color: 'var(--text-b)' }
                    }
                  >
                    {n}
                  </button>
                ))}
              </div>

              <button
                data-cursor-hover
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                disabled={page === pageCount}
                aria-label="Next page"
                className="glass flex h-9 w-9 items-center justify-center rounded-full disabled:cursor-not-allowed disabled:opacity-35"
                style={{ color: 'var(--text-h)' }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}

      <CertModal cert={selected} onClose={() => setSelected(null)} />
    </motion.section>
  );
}
