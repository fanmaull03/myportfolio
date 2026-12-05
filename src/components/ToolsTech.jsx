import { useLang } from '../context/LangContext';
import { techCategories } from '../data/skills';

export default function ToolsTech() {
  const { t } = useLang();

  return (
    <section
      id="index"
      className="relative border-b px-5 py-20 sm:px-10 sm:py-28 lg:px-20 lg:py-32"
      style={{ backgroundColor: 'var(--paper)', borderColor: 'var(--line)', color: 'var(--ink)' }}
    >
      <div className="mx-auto max-w-[1260px]">
        <div
          className="flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end"
          style={{ borderColor: 'var(--line)' }}
        >
          <div>
            <p
              className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
              style={{ color: 'var(--accent-text)' }}
            >
              {t.ebTools}
            </p>
            <h2
              className="font-editorial mt-2 font-bold"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', lineHeight: 1.04 }}
            >
              {t.tTools}
              <span style={{ color: 'var(--accent)' }}>.</span>
            </h2>
          </div>

          <p className="font-mono text-[11px] tracking-[0.12em] uppercase" style={{ color: 'var(--ink-muted)' }}>
            CAPABILITIES TABLE // 04 DISCIPLINES
          </p>
        </div>

        {/* Magazine Table-of-Contents Technical Index with Row Inversion */}
        <div className="mt-8 border-b" style={{ borderColor: 'var(--line)' }}>
          {techCategories.map((cat, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            return (
              <div
                key={cat.titleKey}
                className="group grid grid-cols-1 gap-4 border-t px-4 py-6 transition-colors duration-200 hover:bg-[var(--ink)] hover:text-[var(--paper)] sm:px-6 lg:grid-cols-12 lg:items-center"
                style={{ borderColor: 'var(--line)' }}
              >
                {/* Index Number */}
                <div className="flex items-center justify-between lg:col-span-2">
                  <span
                    className="font-mono text-xs font-semibold tracking-[0.14em] transition-colors group-hover:text-[var(--accent)]"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    SEC.{num}
                  </span>
                  <span className="font-mono text-[10px] uppercase opacity-70 lg:hidden">
                    {cat.items.length} TOOLS
                  </span>
                </div>

                {/* Category Title */}
                <div className="lg:col-span-4">
                  <h3 className="font-editorial text-2xl font-bold sm:text-[28px]">
                    {t[cat.titleKey]}
                  </h3>
                </div>

                {/* Tech Items */}
                <div className="flex flex-wrap gap-2 lg:col-span-5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="border border-current/40 px-2.5 py-1 font-mono text-[11.5px] font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Right count column */}
                <div className="hidden text-right font-mono text-[11px] tracking-[0.12em] uppercase opacity-75 lg:col-span-1 lg:block">
                  [{String(cat.items.length).padStart(2, '0')}]
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
