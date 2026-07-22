export function rgba(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

export function glowShadow(hex) {
  return `inset 0 1px 0 rgba(255,255,255,.1), 0 14px 44px rgba(0,0,0,.3), 0 0 56px ${rgba(hex, 0.12)}`;
}
