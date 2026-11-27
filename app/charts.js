// Hand-drawn SVG charts for DompetKu — no library, so the first load
// stays small and every chart is plain SVG in the page.

import { rp, rpShort, idNum } from './format.js';

// A donut chart of spending by category, with a legend beside it.
export function donutChart(slices, opts = {}) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = 82;
  const stroke = 30;
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  let offset = 25; // start at the top
  const arcs = slices.map((s) => {
    const frac = s.value / total;
    const dash = frac * 2 * Math.PI * r;
    const gap = 2 * Math.PI * r - dash;
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${stroke}" stroke-dasharray="${dash.toFixed(1)} ${gap.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}"/>`;
    offset += dash;
    return el;
  }).join('');
  const legend = slices.map((s) => `<li><span class="dot" style="background:${s.color}"></span>${s.label}<b>${rpShort(s.value)}</b></li>`).join('');
  return `<div class="donut-wrap"><svg class="chart donut" viewBox="0 0 ${size} ${size}" role="img" aria-label="${opts.aria ?? 'Grafik donat pengeluaran'}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eee5d3" stroke-width="${stroke}"/>${arcs}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" fill="#4a3a30">Total belanja</text><text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="17" font-weight="700" fill="#2e2118">${rpShort(total)}</text></svg><ul class="legend">${legend}</ul></div>`;
}

// A horizontal bar chart: budget vs actual per category, with a marker
// showing where the budget line sits.
export function budgetBars(rows, opts = {}) {
  const width = opts.width ?? 960;
  const rowH = 44;
  const height = rows.length * rowH + 14;
  const padL = opts.labelWidth ?? 150;
  const padR = 300; // room for the full "Rp 2.980.000 / Rp 3.000.000" label
  const max = Math.max(...rows.map((r) => Math.max(r.budget, r.spent)), 1);
  const body = rows.map((r, i) => {
    const y = 8 + i * rowH;
    const bw = ((width - padL - padR) * r.budget) / max;
    const sw = ((width - padL - padR) * r.spent) / max;
    const over = r.spent > r.budget;
    const fill = over ? '#c53030' : '#2e7d5b';
    return `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="13.5" fill="#2e2118">${r.label}</text>`
      + `<rect x="${padL}" y="${y}" width="${bw.toFixed(1)}" height="14" rx="4" fill="#e6dcc4"/>`
      + `<rect x="${padL}" y="${y}" width="${Math.max(2, sw).toFixed(1)}" height="14" rx="4" fill="${fill}"/>`
      + `<text x="${padL + bw + 8}" y="${y + 13}" font-size="12.5" font-weight="700" fill="${over ? '#c53030' : '#4a3a30'}">${rp(r.spent)} / ${rp(r.budget)}${over ? ' · lewat' : ''}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${opts.aria ?? 'Grafik batang anggaran per kategori'}">${body}</svg>`;
}

// A simple progress bar (HTML, not SVG) for a savings goal.
export function progressBar(frac) {
  const pct = Math.min(100, Math.max(0, frac * 100));
  return `<div class="progress" role="img" aria-label="${pct.toFixed(0)} persen tercapai"><div class="progress-fill" style="width:${pct.toFixed(1)}%"></div></div>`;
}
