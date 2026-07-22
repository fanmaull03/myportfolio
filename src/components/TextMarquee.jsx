import * as ReactFastMarquee from 'react-fast-marquee';

// Same CJS interop dance as Marquee.jsx.
const FastMarquee = ReactFastMarquee.default?.default ?? ReactFastMarquee.default;

// Giant editorial ticker: items alternate between solid and hollow display
// type, separated by gold diamonds — a fashion-house banner, not a chip row.
export default function TextMarquee({ items, speed = 60, direction = 'left' }) {
  return (
    <div
      className="relative z-[2] my-4 overflow-hidden py-8"
      style={{
        maskImage: 'linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)',
        WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)',
      }}
    >
      <FastMarquee gradient={false} speed={speed} direction={direction} autoFill>
        {items.map((label, i) => (
          <div key={label} className="flex flex-shrink-0 items-center">
            <span
              className={`whitespace-nowrap font-heading font-bold uppercase ${
                i % 2 === 0 ? 'text-outline' : ''
              }`}
              style={{
                fontSize: 'clamp(30px,4.5vw,56px)',
                letterSpacing: '-1px',
                lineHeight: 1,
                color: i % 2 === 0 ? undefined : 'var(--text-h)',
                opacity: i % 2 === 0 ? 1 : 0.9,
              }}
            >
              {label}
            </span>
            <span aria-hidden="true" className="mx-7 text-[13px]" style={{ color: 'var(--accent)' }}>
              ✦
            </span>
          </div>
        ))}
      </FastMarquee>
    </div>
  );
}
