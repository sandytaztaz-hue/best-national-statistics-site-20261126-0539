// charts.js — plain hand-written canvas charts. No library, no network.
// Every chart is drawn from KDATA with the canvas 2D API only.

const CHART = {
  ink: '#14213D',
  muted: '#5A6478',
  grid: '#E3E7EE',
  red: '#CD2E3A',
  blue: '#0047A0',
  amber: '#E8A317',
  lightBlue: '#7FA8D9',
  lightRed: '#E8A0A5',
};

// Size a canvas to its CSS box at device pixel ratio, then hand back a context
// already scaled so drawing code works in CSS pixels.
function fitCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return null;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step0 = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const norm = step0 / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step * 0.5; v += step) ticks.push(v);
  return { lo, hi, ticks };
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return String(Math.round(v));
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// Line chart with labelled axes, a zero line when the range crosses zero,
// value labels on every point, and an optional highlighted year marker.
function drawLineChart(canvas, labels, values, opts) {
  const fit = fitCanvas(canvas);
  if (!fit) return;
  const { ctx, w, h } = fit;
  const color = opts.color || CHART.blue;
  const padL = 44, padR = 14, padT = 26, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  let min = Math.min.apply(null, values), max = Math.max.apply(null, values);
  const pad = (max - min) * 0.18 || 1;
  min -= pad; max += pad;
  const t = niceTicks(min, max, 4);
  const x = (i) => padL + (iw * i) / (labels.length - 1);
  const y = (v) => padT + ih * (1 - (v - t.lo) / (t.hi - t.lo));

  ctx.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = CHART.muted;
  t.ticks.forEach((tv) => {
    ctx.fillText(fmtTick(tv), padL - 8, y(tv));
    ctx.strokeStyle = CHART.grid;
    ctx.beginPath(); ctx.moveTo(padL, y(tv)); ctx.lineTo(w - padR, y(tv)); ctx.stroke();
  });
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  labels.forEach((lb, i) => ctx.fillText(String(lb), x(i), h - padB + 8));

  // Area fill under the line.
  ctx.beginPath();
  values.forEach((v, i) => { if (i === 0) ctx.moveTo(x(i), y(v)); else ctx.lineTo(x(i), y(v)); });
  ctx.lineTo(x(values.length - 1), padT + ih);
  ctx.lineTo(x(0), padT + ih);
  ctx.closePath();
  ctx.fillStyle = color + '1A';
  ctx.fill();

  // The line itself.
  ctx.beginPath();
  values.forEach((v, i) => { if (i === 0) ctx.moveTo(x(i), y(v)); else ctx.lineTo(x(i), y(v)); });
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Points, value labels, and the selected-year highlight.
  values.forEach((v, i) => {
    const hl = opts.highlightIndex === i;
    ctx.beginPath();
    ctx.arc(x(i), y(v), hl ? 6 : 3.5, 0, Math.PI * 2);
    ctx.fillStyle = hl ? CHART.amber : color;
    ctx.fill();
    if (hl) { ctx.strokeStyle = CHART.ink; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.fillStyle = hl ? CHART.ink : CHART.muted;
    ctx.font = (hl ? 'bold 12px' : '11px') + ' system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    const label = (opts.format ? opts.format(v) : String(v));
    // Clamp the label's centre so edge points never clip outside the canvas.
    const labelW = ctx.measureText(label).width;
    const lx = Math.max(padL + labelW / 2, Math.min(w - padR - labelW / 2, x(i)));
    ctx.fillText(label, lx, y(v) - (hl ? 12 : 8));
  });
  ctx.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif';
}

// Vertical bar chart with value labels on top of each bar.
function drawBarChart(canvas, labels, values, opts) {
  const fit = fitCanvas(canvas);
  if (!fit) return;
  const { ctx, w, h } = fit;
  const color = opts.color || CHART.blue;
  const padL = 44, padR = 10, padT = 26, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  const max = Math.max.apply(null, values) * 1.12;
  const t = niceTicks(0, max, 4);
  const slot = iw / labels.length;
  const bw = Math.min(64, slot * 0.55);
  const y = (v) => padT + ih * (1 - v / t.hi);

  ctx.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = CHART.muted;
  t.ticks.forEach((tv) => {
    ctx.fillText(fmtTick(tv), padL - 8, y(tv));
    ctx.strokeStyle = CHART.grid;
    ctx.beginPath(); ctx.moveTo(padL, y(tv)); ctx.lineTo(w - padR, y(tv)); ctx.stroke();
  });
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  labels.forEach((lb, i) => ctx.fillText(String(lb), padL + slot * (i + 0.5), h - padB + 8));

  values.forEach((v, i) => {
    const cx = padL + slot * (i + 0.5);
    const hl = opts.highlightIndex === i;
    ctx.fillStyle = hl ? CHART.amber : color;
    ctx.fillRect(cx - bw / 2, y(v), bw, padT + ih - y(v));
    if (hl) { ctx.strokeStyle = CHART.ink; ctx.lineWidth = 1.5; ctx.strokeRect(cx - bw / 2, y(v), bw, padT + ih - y(v)); }
    ctx.fillStyle = CHART.ink;
    ctx.font = (hl ? 'bold 12px' : '11px') + ' system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.textBaseline = 'bottom';
    ctx.fillText(opts.format ? opts.format(v) : String(v), cx, y(v) - 5);
  });
  ctx.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif';
}

// Horizontal bar chart: long category labels on the left, bars to the right.
function drawHBarChart(canvas, labels, values, opts) {
  const fit = fitCanvas(canvas);
  if (!fit) return;
  const { ctx, w, h } = fit;
  const color = opts.color || CHART.blue;
  const padL = 132, padR = 64, padT = 8, padB = 8;
  const iw = w - padL - padR, ih = h - padT - padB;
  const max = Math.max.apply(null, values) * 1.08;
  const slot = ih / labels.length;
  const bh = Math.min(20, slot * 0.6);

  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  labels.forEach((lb, i) => {
    const cy = padT + slot * (i + 0.5);
    const v = values[i];
    ctx.fillStyle = (opts.highlight && opts.highlight(i)) ? CHART.amber : color;
    ctx.fillRect(padL, cy - bh / 2, (iw * v) / max, bh);
    ctx.fillStyle = CHART.ink;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(lb, padL - 8, cy);
    ctx.textAlign = 'left';
    ctx.fillText(opts.format ? opts.format(v) : String(v), padL + (iw * v) / max + 6, cy);
  });
}
