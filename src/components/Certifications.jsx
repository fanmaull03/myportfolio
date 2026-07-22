import { AnimatePresence, motion } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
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
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
      onClick={() => onOpen(cert)}
      className="glass sheen relative w-[270px] flex-shrink-0 cursor-pointer snap-start overflow-hidden rounded-[20px] p-4"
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
            onError={() => setImgOk(false)}
            className="h-full w-full object-cover"
          />
        ) : (
          <Award size={40} style={{ color: cert.color }} strokeWidth={1.4} />
        )}
        <span
          className="absolute top-2.5 left-2.5 rounded-full px-2 py-[3px] font-mono text-[10px]"
          style={{ background: 'rgba(0,0,0,.45)', color: '#f4f1e8', border: `1px solid ${rgba(cert.color, 0.4)}` }}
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

export default function Certifications() {
  const { t } = useLang();
  const { certifications, loading, error } = useCertifications();
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const scroller = useRef(null);

  const filtered = useMemo(
    () => certifications.filter((c) => filter === 'all' || c.category === filter),
    [certifications, filter]
  );

  const scrollBy = (dir) => scroller.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });

  return (
    <section className="relative z-[2] mx-auto max-w-[1180px] px-6 pt-10 pb-[80px]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeader eyebrow={t.ebCert} title={t.tCert} />
        <div className="mb-1 flex gap-2.5">
          <button
            data-cursor-hover
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
            className="glass flex h-11 w-11 items-center justify-center rounded-full transition-transform hover:scale-105"
            style={{ color: 'var(--accent)' }}
          >
            <ChevronLeft size={17} />
          </button>
          <button
            data-cursor-hover
            onClick={() => scrollBy(1)}
            aria-label="Scroll right"
            className="glass flex h-11 w-11 items-center justify-center rounded-full transition-transform hover:scale-105"
            style={{ color: 'var(--accent)' }}
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      <div className="mt-8 mb-[26px] flex flex-wrap gap-2.5">
        {certFilters.map((f) => {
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
        <div
          ref={scroller}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
          style={{
            maskImage: 'linear-gradient(90deg, #000 88%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, #000 88%, transparent)',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((c, i) => (
              <CertCard key={c.title} cert={c} index={i} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </div>
      )}

      <CertModal cert={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
