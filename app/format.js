// Rupiah and number formatting for DompetKu. Indonesian grouping uses
// dots: Rp 12.500.000, and decimals (when shown) use a comma: 4,75%.

export function idNum(value, decimals = 0) {
  const fixed = Number(value).toFixed(decimals);
  const [whole, frac] = fixed.split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return frac === undefined ? grouped : `${grouped},${frac}`;
}

export function rp(value) {
  return `Rp ${idNum(value)}`;
}

// Short form for chart labels: 2,5 jt.
export function rpShort(value) {
  if (Math.abs(value) >= 1000000) return `${idNum(value / 1000000, 1)} jt`;
  if (Math.abs(value) >= 1000) return `${idNum(value / 1000, 0)} rb`;
  return idNum(value);
}

export function pct(part, whole) {
  if (!whole) return '0%';
  return `${idNum((part / whole) * 100, 1)}%`;
}

export function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
