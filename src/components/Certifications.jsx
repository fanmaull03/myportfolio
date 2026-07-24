import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Award } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { useCertifications } from '../hooks/usePortfolioData';
import { certFilters } from '../data/certifications';
import { rgba, glowShadow } from '../lib/color';
import CertModal from './CertModal';
import SectionHeader from './SectionHeader';

function CertCard({ cert, index, onOpen }) {
  const [imgOk, setImgOk] = useState(true);

  return (
    <motion.div
      layout
      data-cursor-hover
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
      onClick={() => onOpen(cert)}
      className="glass sheen relative cursor-pointer overflow-hidden rounded-[20px] p-4"
      style={{ boxShadow: glowShadow(cert.color) }}
    >
      <div
        className="relative flex h-[160px] w-full items-center justify-center overflow-hidden rounded-2xl"
        style={{
          background: `linear-gradient(140deg, ${rgba(cert.color, 0.22)}, ${rgba(cert.color, 0.05)})`,
          border: `1px solid ${rgba(cert.color, 0.2)}`,
        }}
      >
        {imgOk && cert.image ? (
          <img
            src={cert.image}
            alt={cert.title}
            loading="lazy"
            onError={() => setImgOk(false)}
            className="h-full w-full object-cover"
          />
        ) : (
          <Award size={40} style={{ color: cert.color }} strokeWidth={1.4} />
        )}
        <span
          className="absolute top-2.5 left-2.5 rounded-full px-2 py-[3px] font-mono text-[10px]"
          style={{ background: 'rgba(0,0,0,.45)', color: '#f2f0fa', border: `1px solid ${rgba(cert.color, 0.4)}` }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3
        className="mt-3.5 line-clamp-2 font-heading text-[15px] leading-snug font-semibold"
        style={{ color: 'var(--text-h)' }}
      >
        {cert.title}
      </h3>
    </motion.div>
  );
}

// `limit`: homepage teaser cap (hides filters). `standalone`: /certifications
// page top padding. Mirrors SelectedWorks.
export default function Certifications({ limit, standalone = false }) {
  const { t } = useLang();
  const { certifications, loading, error } = useCertifications();
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () => certifications.filter((c) => filter === 'all' || c.category === filter),
    [certifications, filter]
  );

  // Only offer filters that would actually return something, so an empty
  // category (e.g. a cert type not earned yet) doesn't show a dead chip.
  const availableFilters = useMemo(
    () => certFilters.filter((f) => f.key === 'all' || certifications.some((c) => c.category === f.key)),
    [certifications]
  );

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section
      className={`relative z-[2] mx-auto max-w-[1180px] px-6 ${standalone ? 'pt-[170px] pb-[80px]' : 'pt-10 pb-[80px]'}`}
    >
      <SectionHeader eyebrow={t.ebCert} title={t.tCert} className="mb-10" />

      {!limit && (
        <div className="mb-[36px] flex flex-wrap gap-2.5">
          {availableFilters.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                data-cursor-hover
                onClick={() => setFilter(f.key)}
                className={
                  active
                    ? 'btn-pop cursor-pointer rounded-full px-[18px] py-2.5 text-[13.5px] font-semibold whitespace-nowrap transition-all'
                    : 'glass cursor-pointer rounded-full px-[18px] py-2.5 text-[13.5px] font-medium whitespace-nowrap transition-all hover:scale-[1.03]'
                }
                style={active ? undefined : { color: 'var(--text-b)' }}
              >
                {t[f.labelKey]}
              </button>
            );
          })}
        </div>
      )}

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
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {displayed.map((c, i) => (
              <CertCard key={c.title} cert={c} index={i} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </div>
      )}

      {limit && filtered.length > limit && (
        <div className="mt-12 flex justify-center">
          <Link
            to="/certifications"
            data-cursor-hover
            className="glass sheen inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold transition-transform hover:scale-105"
            style={{ color: 'var(--accent)', border: '1px solid var(--accent-brd)' }}
          >
            {t.viewAllCerts} <ArrowRight size={16} />
          </Link>
        </div>
      )}

      <CertModal cert={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
