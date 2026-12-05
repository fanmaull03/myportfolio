export function rgba(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

export function glowShadow(hex) {
  return `inset 0 1px 0 rgba(255,255,255,.35), 0 8px 32px rgba(0,0,0,.14), 0 0 40px ${rgba(hex, 0.16)}`;
}
