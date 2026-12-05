import { useLang } from '../context/LangContext';
import { techCategories, traits } from '../data/skills';

export default function ToolsTech() {
  const { lang, t } = useLang();

  return (
    <section
      id="index"
      className="relative border-b py-20 sm:py-28"
      style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper)' }}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Chapter Header */}
        <div
          className="mb-10 flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-[11px] tracking-[0.16em] uppercase"
          style={{ borderColor: 'var(--ink)' }}
        >
          <span>CHAPTER 04 — {lang === 'id' ? 'INDEKS TEKNIS & KAPABILITAS' : 'TECHNICAL INDEX & CAPABILITIES'}</span>
          <span style={{ color: 'var(--ink-muted)' }}>P. 04 / 05</span>
        </div>

        {/* Title Row */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
              {lang === 'id' ? '04A — INDEKS TEKNOLOGI' : '04A — TECHNICAL INDEX'}
            </p>
            <h2 className="font-display-serif mt-2 text-[40px] leading-[1.02] font-bold sm:text-[58px]">
              {t.tTools}.
            </h2>
          </div>
          <p className="max-w-[380px] font-mono text-[11px] leading-relaxed tracking-[0.08em] uppercase" style={{ color: 'var(--ink-muted)' }}>
            {lang === 'id'
              ? 'DAFTAR ISI KAPABILITAS TEKNIS — ARAHKAN KURSOR UNTUK MEMBALIK TINTA.'
              : 'MAGAZINE TABLE OF CONTENTS — HOVER ANY ROW FOR INK INVERSION.'}
          </p>
        </div>

        {/* Editorial Table of Contents (Hover Row Inversion) */}
        <div className="mt-12 border-t" style={{ borderColor: 'var(--ink)' }}>
          {/* Column Header Strip */}
          <div
            className="hidden grid-cols-12 border-b px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase md:grid"
            style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)', color: 'var(--ink-muted)' }}
          >
            <div className="col-span-2">REF CODE</div>
            <div className="col-span-3">DISCIPLINE</div>
            <div className="col-span-6">STACK &amp; INSTRUMENTS</div>
            <div className="col-span-1 text-right">QTY</div>
          </div>

          {techCategories.map((cat, idx) => (
            <div
              key={cat.titleKey}
              tabIndex={0}
              className="index-row grid grid-cols-1 gap-4 px-4 py-6 md:grid-cols-12 md:items-center md:gap-4 md:py-7"
            >
              {/* Index Number */}
              <div className="flex items-center justify-between md:col-span-2 md:block">
                <span className="font-mono text-xs font-bold tracking-[0.14em] uppercase" style={{ color: 'var(--accent)' }}>
                  IDX-0{idx + 1}
                </span>
                <span className="index-muted font-mono text-[11px] md:hidden">
                  [{String(cat.items.length).padStart(2, '0')} ITEMS]
                </span>
              </div>

              {/* Category Title */}
              <div className="md:col-span-3">
                <h3 className="font-display-serif text-2xl leading-tight font-bold sm:text-[26px]">
                  {t[cat.titleKey]}
                </h3>
              </div>

              {/* Stack Badges */}
              <div className="flex flex-wrap gap-2 md:col-span-6">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="index-badge border px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.04em]"
                    style={{ borderColor: 'var(--ink)' }}
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Count */}
              <div className="index-muted hidden text-right font-mono text-xs md:col-span-1 md:block">
                {String(cat.items.length).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>

        {/* Archival Working Traits / Editorial Principles Strip (from skills.js traits) */}
        <div className="mt-14">
          <div className="mb-4 font-mono text-[10px] tracking-[0.16em] uppercase" style={{ color: 'var(--ink-muted)' }}>
            {lang === 'id' ? 'KARAKTER & GAYA KERJA // ARSIP PRIBADI' : 'WORKING TRAITS & PROFILE MARKERS'}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {traits.map((trait, idx) => (
              <span
                key={trait}
                className="ink-shadow-sm border px-3.5 py-2 font-mono text-[11px] font-medium uppercase"
                style={{
                  borderColor: 'var(--ink)',
                  backgroundColor: idx % 3 === 0 ? 'var(--paper-alt)' : 'var(--paper-elevated)',
                }}
              >
                <span className="mr-1.5" style={{ color: 'var(--accent)' }}>
                  #{String(idx + 1).padStart(2, '0')}
                </span>
                {trait}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
