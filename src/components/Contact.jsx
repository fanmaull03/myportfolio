import { ArrowUpRight, Check, Copy, Download, GitBranch, Mail } from 'lucide-react';
import { useState } from 'react';
import { useLang } from '../context/LangContext';
import { social } from '../data/social';

function TicketBarcode() {
  const widths = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 3, 1, 2];
  let x = 0;
  return (
    <div className="flex flex-col items-start sm:items-end">
      <svg width="168" height="40" viewBox="0 0 168 40" aria-hidden="true">
        {widths.map((w, i) => {
          const rect = (
            <rect
              key={i}
              x={x}
              y={0}
              width={w * 2.4}
              height={i === 0 || i === widths.length - 1 ? 40 : 32}
              fill="currentColor"
            />
          );
          x += w * 2.4 + (i % 2 === 0 ? 2.1 : 1.7);
          return rect;
        })}
      </svg>
      <span className="mt-1 font-mono text-[10px] tracking-[0.18em] uppercase opacity-75">
        MISM-2026-PBG-ID
      </span>
    </div>
  );
}

export default function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${social.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative px-5 py-20 sm:px-10 sm:py-28 lg:px-20 lg:py-32"
      style={{ backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
    >
      <div className="mx-auto max-w-[1120px]">
        <p
          className="mb-4 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
          style={{ color: 'var(--accent-text)' }}
        >
          CHAPTER 05 / DISPATCH & CONTACT
        </p>

        {/* Physical Boarding Pass / Ticket Container */}
        <div
          className="print-border print-shadow-lg relative overflow-hidden"
          style={{ backgroundColor: 'var(--paper-surface)' }}
        >
          {/* Top Carrier Bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-8"
            style={{ backgroundColor: 'var(--ink)', color: 'var(--paper)', borderColor: 'var(--line)' }}
          >
            <div className="font-mono text-xs font-semibold tracking-[0.16em] uppercase">
              {t.boardingPassTitle}
            </div>
            <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-[0.12em] uppercase">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <span>STATUS: {t.status}</span>
            </div>
          </div>

          {/* Ticket Main Section */}
          <div className="p-6 sm:p-10">
            {/* Flight-style Route Metadata */}
            <div
              className="grid grid-cols-2 gap-4 border-b pb-6 sm:grid-cols-4"
              style={{ borderColor: 'var(--line-soft)' }}
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                  {t.boardingFrom}
                </p>
                <p className="mt-1 font-mono text-xs font-semibold uppercase">PBG // UNSOED</p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                  {t.boardingTo}
                </p>
                <p className="mt-1 font-mono text-xs font-semibold uppercase">YOUR PROJECT</p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                  {t.boardingGate}
                </p>
                <p className="mt-1 font-mono text-xs font-semibold uppercase">VOL. 2026</p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                  {t.boardingSeat}
                </p>
                <p className="mt-1 font-mono text-xs font-semibold uppercase">FULL-STACK / AI</p>
              </div>
            </div>

            {/* Big Editorial Headline & Copy Email Action */}
            <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2
                  className="font-editorial font-bold"
                  style={{ fontSize: 'clamp(2rem, 4.5vw, 3.6rem)', lineHeight: 1.06 }}
                >
                  {t.contactHead}
                </h2>
                <p
                  className="mt-3 max-w-[50ch] text-[15px] leading-relaxed"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {t.contactDesc}
                </p>

                <div className="mt-6">
                  <p
                    className="font-editorial break-all text-2xl font-bold sm:text-4xl"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {social.email}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopy}
                      aria-live="polite"
                      className="print-border print-shadow inline-flex min-h-[46px] items-center gap-2.5 px-5 font-mono text-xs font-semibold tracking-[0.12em] uppercase transition-transform hover:-translate-y-0.5 active:translate-y-0"
                      style={{
                        backgroundColor: copied ? 'var(--sticky)' : 'var(--accent)',
                        color: '#111111',
                      }}
                    >
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                      <span>{copied ? t.copiedStamp : t.copyEmailBtn}</span>
                    </button>

                    <a
                      href={`mailto:${social.email}`}
                      className="print-border inline-flex min-h-[46px] items-center gap-2 px-4 font-mono text-xs font-semibold tracking-[0.1em] uppercase transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
                      style={{ backgroundColor: 'var(--paper-alt)' }}
                    >
                      <Mail size={15} />
                      <span>MAILTO</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right: Verified Social Dispatch Links */}
              <div className="flex flex-col gap-2.5 lg:col-span-5">
                <p
                  className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  VERIFIED CHANNELS
                </p>

                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="print-border flex min-h-[50px] items-center justify-between px-4 py-2.5 font-mono text-xs font-semibold transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
                  style={{ backgroundColor: 'var(--paper-alt)' }}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <GitBranch size={16} />
                    <span>GITHUB</span>
                  </span>
                  <span className="opacity-80">@fanmaull03</span>
                </a>

                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="print-border flex min-h-[50px] items-center justify-between px-4 py-2.5 font-mono text-xs font-semibold transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
                  style={{ backgroundColor: 'var(--paper-alt)' }}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ArrowUpRight size={16} />
                    <span>LINKEDIN</span>
                  </span>
                  <span className="opacity-80">muhammadifan-m</span>
                </a>

                <a
                  href={social.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="print-border flex min-h-[50px] items-center justify-between px-4 py-2.5 font-mono text-xs font-semibold transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
                  style={{ backgroundColor: 'var(--paper-alt)' }}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Download size={16} />
                    <span>{t.cta3.toUpperCase()}</span>
                  </span>
                  <span className="opacity-80">PDF // ATS</span>
                </a>
              </div>
            </div>
          </div>

          {/* Perforated Tear Line with Semi-Circular Cutout Notches */}
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="print-border absolute -left-4 h-8 w-8 rounded-full"
              style={{ backgroundColor: 'var(--paper)' }}
            />
            <div
              className="w-full border-t-2 border-dashed"
              style={{ borderColor: 'var(--line)' }}
            />
            <span
              aria-hidden="true"
              className="print-border absolute -right-4 h-8 w-8 rounded-full"
              style={{ backgroundColor: 'var(--paper)' }}
            />
          </div>

          {/* Bottom Tear-Off Stub with Barcode & Copyright */}
          <div
            className="flex flex-col items-start justify-between gap-6 px-6 py-6 sm:flex-row sm:items-center sm:px-10"
            style={{ backgroundColor: 'var(--paper-alt)' }}
          >
            <div className="space-y-1 font-mono text-[11px] tracking-[0.1em] uppercase">
              <p className="font-semibold">© 2026 MUHAMMAD IFAN SIDIQ MAULANA.</p>
              <p style={{ color: 'var(--ink-muted)' }}>
                {t.boardingPassSub} · {t.footerRights}
              </p>
            </div>

            <TicketBarcode />
          </div>
        </div>
      </div>
    </section>
  );
}
