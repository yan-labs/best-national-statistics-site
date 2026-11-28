// SVG charts drawn in code — no chart library, no network. Each builder takes
// plain data and returns an SVG string the page drops into the document.

function niceTicks(min, max, count) {
  const step = (max - min) / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += size) ticks.push(v);
  return ticks;
}

function fmt(n) {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

// A line chart with labelled axes and a dot on every point.
export function lineChart({ points, width = 640, height = 280, color = '#b3402e', unit = '', label = '' }) {
  const padL = 56, padR = 14, padT = 18, padB = 30;
  const xs = points.map((p) => p.year);
  const ys = points.map((p) => p.value);
  let min = Math.min(...ys), max = Math.max(...ys);
  if (min === max) { min -= 1; max += 1; }
  const span = (max - min) * 0.12;
  min -= span; max += span;
  const x = (i) => padL + (i / (points.length - 1)) * (width - padL - padR);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (height - padT - padB);
  const ticks = niceTicks(min, max, 4);
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1).toFixed(1)},${y(min).toFixed(1)} L${x(0).toFixed(1)},${y(min).toFixed(1)} Z`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label} line chart" class="chart">
    ${ticks.map((t) => `<line x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}" class="grid"/>
      <text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" class="axis">${fmt(t)}${unit}</text>`).join('')}
    <path d="${area}" fill="${color}" fill-opacity="0.10"/>
    <path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${points.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.5" fill="${color}" stroke="#fff" stroke-width="1.5">
        <title>${p.year}: ${fmt(p.value)}${unit}</title></circle>`).join('')}
    ${points.map((p, i) => (i % 2 === 0 || i === points.length - 1)
      ? `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" class="axis">${p.year}</text>` : '').join('')}
  </svg>`;
}

// Vertical bars, one per item, value labelled on top.
export function barChart({ items, width = 640, height = 280, color = '#1f4e79', unit = '', label = '' }) {
  const padL = 48, padR = 10, padT = 26, padB = 30;
  const max = Math.max(...items.map((i) => i.value)) * 1.12;
  const slot = (width - padL - padR) / items.length;
  const bw = Math.min(64, slot * 0.62);
  const y = (v) => padT + (1 - v / max) * (height - padT - padB);
  const ticks = niceTicks(0, max, 4);
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label} bar chart" class="chart">
    ${ticks.map((t) => `<line x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}" class="grid"/>
      <text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" class="axis">${fmt(t)}${unit}</text>`).join('')}
    ${items.map((it, i) => {
      const cx = padL + slot * i + slot / 2;
      return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y(it.value).toFixed(1)}" width="${bw.toFixed(1)}"
          height="${(height - padB - y(it.value)).toFixed(1)}" rx="3" fill="${color}">
        <title>${it.label}: ${fmt(it.value)}${unit}</title></rect>
      <text x="${cx}" y="${(y(it.value) - 7).toFixed(1)}" text-anchor="middle" class="barval">${fmt(it.value)}${unit}</text>
      <text x="${cx}" y="${height - 8}" text-anchor="middle" class="axis">${it.label}</text>`;
    }).join('')}
  </svg>`;
}

// Horizontal bars with the label on the left and the value on the right.
export function hbarChart({ items, width = 640, unit = '', label = '', color = '#1f4e79' }) {
  const rowH = 34, padT = 8, labelW = 190, valW = 64;
  const height = padT + items.length * rowH + 8;
  const max = Math.max(...items.map((i) => i.value));
  const barW = width - labelW - valW - 16;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" class="chart">
    ${items.map((it, i) => {
      const cy = padT + i * rowH + rowH / 2;
      const w = Math.max(2, (it.value / max) * barW);
      return `<text x="0" y="${cy + 4}" class="hbar-label">${it.label}</text>
      <rect x="${labelW}" y="${cy - 10}" width="${w.toFixed(1)}" height="20" rx="3" fill="${color}">
        <title>${it.label}: ${fmt(it.value)}${unit}</title></rect>
      <text x="${labelW + w + 8}" y="${cy + 4}" class="barval">${fmt(it.value)}${unit}</text>`;
    }).join('')}
  </svg>`;
}

// A donut with a legend; each slice gets a title for hover readers.
export function donutChart({ items, size = 260, label = '' }) {
  const colors = ['#b3402e', '#1f4e79', '#2e7d6b', '#d9a441', '#6b4a8a', '#7a7a72'];
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.58;
  const total = items.reduce((s, i) => s + i.value, 0);
  let angle = -Math.PI / 2;
  const slices = items.map((it, i) => {
    const frac = it.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)}
      L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z"
      fill="${colors[i % colors.length]}"><title>${it.label}: ${fmt(it.value)}%</title></path>`;
  }).join('');
  const legend = items.map((it, i) => `<span class="legend-item"><i style="background:${colors[i % colors.length]}"></i>${it.label} — ${fmt(it.value)}%</span>`).join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${label} donut chart" class="chart donut">
      ${slices}
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">${fmt(total)}%</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="axis">of total</text>
    </svg>
    <div class="legend">${legend}</div>
  </div>`;
}
