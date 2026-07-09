export function FlagID({ size = 20 }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 30 20" className="rounded-[3px]">
      <rect width="30" height="10" fill="#E70011" />
      <rect y="10" width="30" height="10" fill="#FFFFFF" />
    </svg>
  );
}

export function FlagUS({ size = 20 }) {
  const stripeH = 40 / 13;
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 60 40" className="rounded-[3px]">
      <rect width="60" height="40" fill="#FFFFFF" />
      {Array.from({ length: 13 }, (_, i) =>
        i % 2 === 0 ? <rect key={i} y={i * stripeH} width="60" height={stripeH} fill="#B22234" /> : null
      )}
      <rect width="26" height={stripeH * 7} fill="#3C3B6E" />
      {Array.from({ length: 6 }, (_, r) =>
        Array.from({ length: 3 }, (_, c) => (
          <circle
            key={`${r}-${c}`}
            cx={4 + c * 8 + (r % 2 === 1 ? 4 : 0)}
            cy={3 + r * 4.2}
            r="1"
            fill="#FFFFFF"
          />
        ))
      )}
    </svg>
  );
}
