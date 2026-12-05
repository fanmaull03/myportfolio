import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { useLang } from '../context/LangContext';
import { social } from '../data/social';

function LinkedInMark({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

// Deterministic bar widths for crisp SVG barcode graphic
const BARCODE_PATTERN = [
  3, 1, 2, 1, 4, 1, 1, 2, 3, 1, 2, 2, 1, 3, 1, 2, 1, 1, 4, 2, 1, 2, 3, 1, 1, 2, 2, 1, 3, 1, 4, 1, 2, 1, 1, 3, 2, 1,
];

export default function Contact() {
  const { lang, t } = useLang();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(social.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = social.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  const [emailUser, emailDomain] = social.email.split('@');

  const socialStickers = [
    {
      label: 'GitHub',
      handle: '@fanmaull03',
      href: social.github,
      icon: SiGithub,
      bg: '#111111',
      fg: '#F4F2EC',
      rotate: '-2.5deg',
      external: true,
    },
    {
      label: 'LinkedIn',
      handle: '/in/muhammadifan-m',
      href: social.linkedin,
      icon: LinkedInMark,
      bg: 'var(--paper)',
      fg: 'var(--ink)',
      rotate: '2.2deg',
      external: true,
    },
    {
      label: 'Email',
      handle: social.email,
      href: `mailto:${social.email}`,
      icon: Mail,
      bg: 'var(--accent)',
      fg: '#FAF8F3',
      rotate: '-1.5deg',
      external: false,
    },
    {
      label: lang === 'id' ? 'Unduh CV' : 'Resume PDF',
      handle: 'ATS Edition 2026',
      href: social.cv,
      icon: Download,
      bg: 'var(--sticky)',
      fg: '#111111',
      rotate: '1.8deg',
      download: 'CV_MuhammadIfanSidiqMaulanaa_ATS.pdf',
    },
  ];

  // Build barcode rectangles x-positions
  let cursorX = 0;
  const barcodeRects = BARCODE_PATTERN.map((w, idx) => {
    const x = cursorX;
    cursorX += w * 2.4;
    return { x, w: w * 2.1, dark: idx % 2 === 0 };
  });

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28"
      style={{ backgroundColor: 'var(--paper)', color: 'var(--ink)' }}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Chapter Header */}
        <div
          className="mb-10 flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-[11px] tracking-[0.16em] uppercase"
          style={{ borderColor: 'var(--ink)' }}
        >
          <span>CHAPTER 05 — {lang === 'id' ? 'HUBUNGI SAYA' : "LET'S TALK"}</span>
          <span style={{ color: 'var(--ink-muted)' }}>P. 05 / 05</span>
        </div>

        {/* Giant Interactive Editorial Email Headline (inspired by video 00:46) */}
        <div className="mb-14">
          <p className="max-w-[540px] text-[15px] leading-[1.7]" style={{ color: 'var(--ink-muted)' }}>
            {t.contactDesc}
          </p>

          <button
            type="button"
            onClick={handleCopyEmail}
            title="Click to copy email address"
            className="group mt-5 block max-w-full text-left"
          >
            <div
              className="font-display-serif break-all leading-[0.94] font-black transition-opacity group-hover:opacity-80"
              style={{ fontSize: 'clamp(2.4rem, 8.2vw, 7.2rem)', letterSpacing: '-0.03em' }}
            >
              {emailUser}
            </div>
            <div
              className="font-editorial-serif break-all leading-[0.94] italic"
              style={{
                fontSize: 'clamp(2.2rem, 7.6vw, 6.8rem)',
                letterSpacing: '-0.02em',
                color: 'var(--accent)',
              }}
            >
              @{emailDomain}
            </div>
            <span className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
              {copied ? (
                <span className="font-bold" style={{ color: 'var(--accent)' }}>
                  ✓ COPIED TO CLIPBOARD!
                </span>
              ) : (
                <span>{lang === 'id' ? 'KLIK UNTUK SALIN ALAMAT EMAIL' : 'CLICK TO COPY EMAIL ADDRESS'}</span>
              )}
            </span>
          </button>
        </div>

        {/* Physical Boarding Pass / Archival Editorial Ticket */}
        <div
          className="ink-shadow-lg relative overflow-visible"
          style={{ backgroundColor: 'var(--paper-alt)' }}
        >
          {/* Upper Ticket Header Strip */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 sm:px-8"
            style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--ink)', color: 'var(--paper)' }}
          >
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
              <span className="inline-block h-2.5 w-2.5" style={{ backgroundColor: 'var(--accent)' }} />
              <span>STATUS: OPEN FOR OPPORTUNITIES &amp; COLLABORATION</span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase opacity-75">
              BOARDING PASS // VOL. 2026
            </span>
          </div>

          {/* Main Ticket Body */}
          <div className="grid grid-cols-1 gap-8 p-6 sm:p-9 lg:grid-cols-12">
            {/* Left Side: Vinyl Sleeve / Boarding Pass Metadata (SIDE A / SIDE B) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
                  <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                  <span>SIDE A // PROFILE</span>
                </div>
                <dl className="space-y-3 text-sm">
                  <div className="border-b pb-2.5" style={{ borderColor: 'var(--ink-faint)' }}>
                    <dt className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                      A1 · BUILDER
                    </dt>
                    <dd className="mt-0.5 font-semibold">Muhammad Ifan Sidiq Maulana</dd>
                  </div>
                  <div className="border-b pb-2.5" style={{ borderColor: 'var(--ink-faint)' }}>
                    <dt className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                      A2 · COORDINATES
                    </dt>
                    <dd className="mt-0.5 font-mono text-xs">7°23&apos;S 109°21&apos;E // Purbalingga, ID</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                      A3 · ACADEMIC BASE
                    </dt>
                    <dd className="mt-0.5">Informatics Undergraduate — UNSOED</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-4">
                <div className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                  SIDE B // DISPATCH
                </div>
                <dl className="space-y-3 text-sm">
                  <div className="border-b pb-2.5" style={{ borderColor: 'var(--ink-faint)' }}>
                    <dt className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                      B1 · PRIMARY TRACKS
                    </dt>
                    <dd className="mt-0.5">Full-Stack Web, AI/ML, Computer Vision &amp; OCR</dd>
                  </div>
                  <div className="border-b pb-2.5" style={{ borderColor: 'var(--ink-faint)' }}>
                    <dt className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                      B2 · AVAILABILITY
                    </dt>
                    <dd className="mt-0.5">
                      {lang === 'id'
                        ? 'Internship, Full-Time & Proyek Kolaborasi 2026'
                        : 'Internships, Full-Time Roles & Project Collaborations'}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                      B3 · DIRECT INBOX
                    </dt>
                    <dd className="mt-0.5 font-mono text-xs">{social.email}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Side: Tilted Print Social Stickers + Copy Email Stamp Button */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="grid grid-cols-2 gap-3.5">
                {socialStickers.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      download={item.download}
                      className="ink-shadow group flex flex-col justify-between p-3.5 transition-transform duration-200 hover:rotate-0 hover:-translate-y-1"
                      style={{
                        backgroundColor: item.bg,
                        color: item.fg,
                        transform: `rotate(${item.rotate})`,
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <Icon size={16} />
                        <ArrowUpRight size={13} className="opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <div className="mt-3">
                        <div className="font-display-serif text-lg leading-tight font-bold">
                          {item.label}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-[9.5px] opacity-80">
                          {item.handle}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Interactive Copy Email Button with Rubber Stamp Feedback */}
              <div className="relative">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`flex h-12 w-full items-center justify-center gap-2.5 font-mono text-xs font-bold tracking-[0.16em] uppercase ${
                    copied ? 'ink-btn-accent' : 'ink-btn'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check size={16} />
                      <span>COPIED TO CLIPBOARD!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} />
                      <span>COPY EMAIL ADDRESS</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Perforated Tear Line with Semicircular Left & Right Ticket Notches */}
          <div className="relative flex items-center">
            {/* Left Semicircular Die-Cut Notch */}
            <span
              aria-hidden="true"
              className="absolute -left-[15px] z-10 h-7 w-7 rounded-full border"
              style={{
                backgroundColor: 'var(--paper)',
                borderColor: 'var(--ink)',
              }}
            />
            {/* Mask left outer edge of notch */}
            <span
              aria-hidden="true"
              className="absolute -left-[18px] z-20 h-8 w-4"
              style={{ backgroundColor: 'var(--paper)' }}
            />

            <div className="w-full border-t-2 border-dashed" style={{ borderColor: 'var(--ink)' }} />

            {/* Right Semicircular Die-Cut Notch */}
            <span
              aria-hidden="true"
              className="absolute -right-[15px] z-10 h-7 w-7 rounded-full border"
              style={{
                backgroundColor: 'var(--paper)',
                borderColor: 'var(--ink)',
              }}
            />
            {/* Mask right outer edge of notch */}
            <span
              aria-hidden="true"
              className="absolute -right-[18px] z-20 h-8 w-4"
              style={{ backgroundColor: 'var(--paper)' }}
            />
          </div>

          {/* Lower Ticket Stub: Copyright + SVG Barcode */}
          <div
            className="flex flex-col items-start justify-between gap-5 px-6 py-5 sm:flex-row sm:items-center sm:px-9"
            style={{ backgroundColor: 'var(--paper-elevated)' }}
          >
            <div className="font-mono text-[10px] leading-relaxed tracking-[0.14em] uppercase" style={{ color: 'var(--ink-muted)' }}>
              <div className="font-semibold" style={{ color: 'var(--ink)' }}>
                © 2026 MUHAMMAD IFAN SIDIQ MAULANA
              </div>
              <div>ISSUE 001 · VOL. 2026 · 33⅓ RPM · {t.footerRights.toUpperCase()}</div>
            </div>

            {/* Decorative Archival SVG Barcode */}
            <div className="flex flex-col items-start sm:items-end">
              <svg
                aria-hidden="true"
                viewBox={`0 0 ${Math.ceil(cursorX)} 38`}
                className="h-9 w-[170px] sm:w-[195px]"
                preserveAspectRatio="none"
              >
                {barcodeRects.map(
                  (bar, idx) =>
                    bar.dark && (
                      <rect
                        key={idx}
                        x={bar.x}
                        y="0"
                        width={bar.w}
                        height="38"
                        fill="var(--ink)"
                      />
                    )
                )}
              </svg>
              <span className="mt-1 font-mono text-[9.5px] tracking-[0.22em] uppercase" style={{ color: 'var(--ink-muted)' }}>
                ISSUE 001 // V-2026
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
