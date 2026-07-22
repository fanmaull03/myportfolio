// Electric atmosphere layer: slow-drifting aurora orbs in violet, fuchsia,
// indigo and cyan, over a fine engineering grid and film grain.
const AURORA = [
  { top: '-12%', left: '-8%', size: '52vw', color: 'rgba(139,92,246,0.2)', duration: '30s', delay: '0s' },
  { top: '0%', right: '-12%', size: '48vw', color: 'rgba(236,72,153,0.16)', duration: '36s', delay: '-8s' },
  { bottom: '-18%', left: '14%', size: '46vw', color: 'rgba(79,70,229,0.22)', duration: '32s', delay: '-14s' },
  { top: '42%', left: '38%', size: '36vw', color: 'rgba(34,211,238,0.12)', duration: '40s', delay: '-20s' },
  { bottom: '4%', right: '2%', size: '32vw', color: 'rgba(163,230,53,0.08)', duration: '34s', delay: '-5s' },
];

const NOISE_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function Blobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* aurora orbs */}
      <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: 'var(--blob-op, 1)' }}>
        {AURORA.map((b, i) => (
          <div
            key={i}
            className="animate-blobfloat absolute rounded-full"
            style={{
              top: b.top,
              left: b.left,
              right: b.right,
              bottom: b.bottom,
              width: b.size,
              height: b.size,
              filter: 'blur(110px)',
              background: `radial-gradient(circle, ${b.color}, transparent 68%)`,
              animationDuration: b.duration,
              animationDelay: b.delay,
            }}
          />
        ))}
      </div>

      {/* fine engineering grid, faded towards the edges */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 'var(--grid-op, 0.05)',
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          color: 'var(--text-h)',
          maskImage: 'radial-gradient(ellipse 90% 70% at 50% 30%, #000 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 70% at 50% 30%, #000 30%, transparent 100%)',
        }}
      />

      {/* film grain — subtle analog texture */}
      <div
        className="absolute inset-0"
        style={{ opacity: 'var(--noise-op, 0.05)', backgroundImage: NOISE_URI, backgroundSize: '160px 160px' }}
      />

      {/* top violet haze, like light catching the glass edge */}
      <div
        className="absolute inset-x-0 top-0 h-[42vh]"
        style={{
          background: 'radial-gradient(ellipse 65% 100% at 50% -30%, rgba(139,92,246,0.12), transparent 70%)',
        }}
      />
    </div>
  );
}
