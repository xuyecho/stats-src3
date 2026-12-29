// charts.js — small dependency-free SVG charts for PetaAngka.
// One job: turn number series into labelled, accessible inline SVG.
// Every chart carries its values as text, so a screenshot alone tells the story.

const INK = '#22303a';
const FAINT = '#8a94a0';
const GRID = '#e3ddd0';
const TEAL = '#0e7c7b';
const RUST = '#c2451e';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// Round axis bounds for bars: zero is always on the scale, so a bar's
// length stays proportional to its value.
function bounds(values, padFrac = 0.12) {
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  if (lo > 0) lo = Math.min(0, lo - (hi - lo) * padFrac);
  if (hi < 0) hi = 0;
  const span = hi - lo || 1;
  return [lo - span * 0.04, hi + span * padFrac];
}

// Padded data-range bounds for lines: a trend is read by its shape, so
// the scale hugs the data (the axis labels still state the true values).
function paddedBounds(values) {
  const lo = Math.min(...values), hi = Math.max(...values);
  const span = hi - lo || 1;
  return [lo - span * 0.12, hi + span * 0.22];
}

// Line chart of {year, value} points with end labels and light gridlines.
export function lineChart(points, opts = {}) {
  const w = opts.w ?? 640, h = opts.h ?? 240;
  const padL = 44, padR = 14, padT = 16, padB = 26;
  const iw = w - padL - padR, ih = h - padT - padB;
  const [lo, hi] = paddedBounds(points.map((p) => p.value));
  const x = (i) => padL + (i / (points.length - 1)) * iw;
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * ih;
  const fmt = opts.fmt ?? ((v) => String(v));
  let out = `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label ?? 'line chart')}">`;
  for (let g = 0; g <= 3; g++) {
    const v = lo + ((hi - lo) * g) / 3, yy = y(v);
    out += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${GRID}"/>`;
    out += `<text class="axis" x="${padL - 6}" y="${yy + 3}" text-anchor="end">${esc(fmt(v))}</text>`;
  }
  if (lo < 0) out += `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="${FAINT}" stroke-dasharray="3 3"/>`;
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  out += `<path d="${d}" fill="none" stroke="${opts.color ?? TEAL}" stroke-width="2.5" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    out += `<circle cx="${x(i)}" cy="${y(p.value)}" r="3" fill="${opts.color ?? TEAL}"/>`;
    if (i % 2 === 0 || i === points.length - 1)
      out += `<text class="axis" x="${x(i)}" y="${h - 8}" text-anchor="middle">${p.year}</text>`;
  });
  const first = points[0], last = points[points.length - 1];
  out += `<text class="pt" x="${x(0)}" y="${y(first.value) - 9}">${esc(fmt(first.value))}</text>`;
  out += `<text class="pt" x="${x(points.length - 1)}" y="${y(last.value) - 9}" text-anchor="end">${esc(fmt(last.value))}</text>`;
  return out + '</svg>';
}

// Vertical bars for a {year, value} series; negative bars turn rust.
export function barChart(points, opts = {}) {
  const w = opts.w ?? 640, h = opts.h ?? 240;
  const padL = 40, padR = 10, padT = 18, padB = 26;
  const iw = w - padL - padR, ih = h - padT - padB;
  const [lo, hi] = bounds(points.map((p) => p.value));
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * ih;
  const bw = (iw / points.length) * 0.62;
  const fmt = opts.fmt ?? ((v) => String(v));
  let out = `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label ?? 'bar chart')}">`;
  out += `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="${FAINT}"/>`;
  points.forEach((p, i) => {
    const cx = padL + (iw / points.length) * (i + 0.5);
    const top = y(Math.max(0, p.value)), bot = y(Math.min(0, p.value));
    out += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top}" width="${bw}" height="${Math.max(1, bot - top)}" rx="2" fill="${p.value < 0 ? RUST : (opts.color ?? TEAL)}"/>`;
    out += `<text class="pt" x="${cx}" y="${p.value < 0 ? bot + 13 : top - 5}" text-anchor="middle">${esc(fmt(p.value))}</text>`;
    if (i % 2 === 0 || i === points.length - 1)
      out += `<text class="axis" x="${cx}" y="${h - 8}" text-anchor="middle">${p.year}</text>`;
  });
  return out + '</svg>';
}

// Horizontal labelled bars for ranked categories, largest first.
export function hBarChart(rows, opts = {}) {
  const rowH = 26, w = opts.w ?? 640, labelW = opts.labelW ?? 168;
  const h = rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const fmt = opts.fmt ?? ((v) => String(v));
  let out = `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label ?? 'ranked bars')}">`;
  rows.forEach((r, i) => {
    const yy = i * rowH + 4;
    const bw = ((w - labelW - 64) * r.value) / max;
    out += `<text class="row-label" x="0" y="${yy + 15}">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${yy + 3}" width="${Math.max(2, bw)}" height="13" rx="2" fill="${opts.color ?? TEAL}"/>`;
    out += `<text class="pt" x="${labelW + bw + 6}" y="${yy + 15}">${esc(fmt(r.value))}</text>`;
  });
  return out + '</svg>';
}

// One 100% stacked bar with a legend under it (age structure, shares).
export function stackedBar(parts, opts = {}) {
  const w = opts.w ?? 640, h = 30;
  const colors = opts.colors ?? [TEAL, '#e0a458', RUST, '#5b7fa6'];
  let x = 0;
  let out = `<svg class="chart" viewBox="0 0 ${w} ${h + 24}" role="img" aria-label="${esc(opts.label ?? 'share bar')}">`;
  parts.forEach((p, i) => {
    const bw = (p.value / 100) * w;
    out += `<rect x="${x.toFixed(1)}" y="0" width="${Math.max(0, bw - 1.5).toFixed(1)}" height="${h}" rx="3" fill="${colors[i % colors.length]}"/>`;
    if (bw > 56) out += `<text class="seg" x="${(x + bw / 2).toFixed(1)}" y="${h / 2 + 4}" text-anchor="middle">${p.value}%</text>`;
    x += bw;
  });
  let lx = 0;
  parts.forEach((p, i) => {
    const label = `${p.label} ${p.value}%`;
    out += `<rect x="${lx}" y="${h + 8}" width="9" height="9" fill="${colors[i % colors.length]}"/><text class="axis" x="${lx + 13}" y="${h + 17}">${esc(label)}</text>`;
    lx += label.length * 6.4 + 26;
  });
  return out + '</svg>';
}

export const chartColors = { INK, FAINT, TEAL, RUST };
