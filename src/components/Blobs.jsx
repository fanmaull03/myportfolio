const BLOBS = [
  { top: '-8%', left: '-5%', size: '46vw', color: '#3B82F6', duration: '20s', delay: '0s' },
  { top: '5%', right: '-8%', size: '42vw', color: '#8B5CF6', duration: '26s', delay: '-4s' },
  { bottom: '-10%', left: '20%', size: '40vw', color: '#EC4899', duration: '23s', delay: '-8s' },
  { top: '40%', left: '35%', size: '34vw', color: '#22D3EE', duration: '28s', delay: '-12s' },
  { bottom: '8%', right: '5%', size: '30vw', color: '#FBBF24', duration: '24s', delay: '-6s' },
];

export default function Blobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-700"
      style={{ opacity: 'var(--blob-op, .55)' }}
    >
      {BLOBS.map((b, i) => (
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
            filter: 'blur(120px)',
            background: `radial-gradient(circle, ${b.color}, transparent 70%)`,
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
        />
      ))}
    </div>
  );
}
