// charts.js — small hand-written canvas chart helpers. No chart library.
// Every chart draws with plain 2D canvas calls, scales for the device pixel
// ratio so text stays crisp, and draws its own axes, gridlines and labels.

const CHART = {
  ink: '#16324F',
  muted: '#5B6B7C',
  grid: '#D8DEE6',
  teal: '#0E7C7B',
  amber: '#D9930D',
  lightTeal: '#7FBFBF',
  lightAmber: '#EFC97A',
  navyFill: '#16324F',
};

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.font = '12px -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
  return { ctx, width, height };
}

function niceMax(max) {
  if (max <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function drawAxes(ctx, pad, width, height, yMax, yTicks, yLabel) {
  ctx.strokeStyle = CHART.grid;
  ctx.fillStyle = CHART.muted;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= yTicks; i++) {
    const v = (yMax * i) / yTicks;
    const y = pad.top + (height - pad.top - pad.bottom) * (1 - i / yTicks);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(yLabel(v), pad.left - 8, y);
  }
  ctx.strokeStyle = '#9AA7B5';
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, height - pad.bottom);
  ctx.lineTo(width - pad.right, height - pad.bottom);
  ctx.stroke();
}

// Line chart. points: [{label, value}]. highlightLabel marks one point.
function drawLineChart(canvas, points, opts) {
  const o = opts || {};
  const height = o.height || 240;
  const s = setupCanvas(canvas, height);
  const ctx = s.ctx;
  const width = s.width;
  const pad = { top: 14, right: 14, bottom: 28, left: 52 };
  const values = points.map(function (p) { return p.value; });
  const min = o.min !== undefined ? o.min : Math.min.apply(null, values.concat([0]));
  const max = o.max !== undefined ? o.max : niceMax(Math.max.apply(null, values));
  const span = max - min || 1;
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const xAt = function (i) {
    return pad.left + (points.length === 1 ? plotW / 2 : (plotW * i) / (points.length - 1));
  };
  const yAt = function (v) {
    return pad.top + plotH * (1 - (v - min) / span);
  };
  drawAxes(ctx, pad, width, height, max, 4, function (v) {
    return (o.yFormat ? o.yFormat(v) : v.toFixed(0));
  });
  // Value labels on the x axis (points carry `label`, or a `year`).
  ctx.fillStyle = CHART.muted;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  points.forEach(function (p, i) {
    ctx.fillText(String(p.label !== undefined ? p.label : p.year), xAt(i), height - pad.bottom + 8);
  });
  // Line.
  ctx.strokeStyle = o.color || CHART.teal;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  points.forEach(function (p, i) {
    if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
    else ctx.lineTo(xAt(i), yAt(p.value));
  });
  ctx.stroke();
  // Points, with the highlighted year ringed in amber.
  points.forEach(function (p, i) {
    const lab = p.label !== undefined ? p.label : p.year;
    const isHi = o.highlightLabel !== undefined && String(lab) === String(o.highlightLabel);
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), isHi ? 6 : 4, 0, Math.PI * 2);
    ctx.fillStyle = isHi ? CHART.amber : (o.color || CHART.teal);
    ctx.fill();
    if (isHi) {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    // Value label above the point; end points align inward so the text
    // never hangs off the chart edge.
    ctx.fillStyle = CHART.ink;
    ctx.textBaseline = 'bottom';
    if (i === 0) { ctx.textAlign = 'left'; }
    else if (i === points.length - 1) { ctx.textAlign = 'right'; }
    else { ctx.textAlign = 'center'; }
    const lx = i === 0 ? xAt(i) + 4 : (i === points.length - 1 ? xAt(i) - 4 : xAt(i));
    ctx.fillText((o.valueFormat ? o.valueFormat(p.value) : p.value.toFixed(2)), lx, yAt(p.value) - 8);
  });
}

// Vertical bar chart. bars: [{label, value}].
function drawBarChart(canvas, bars, opts) {
  const o = opts || {};
  const height = o.height || 240;
  const s = setupCanvas(canvas, height);
  const ctx = s.ctx;
  const width = s.width;
  const pad = { top: 22, right: 14, bottom: 28, left: 52 };
  const values = bars.map(function (b) { return b.value; });
  const max = o.max !== undefined ? o.max : niceMax(Math.max.apply(null, values));
  const plotH = height - pad.top - pad.bottom;
  drawAxes(ctx, pad, width, height, max, 4, function (v) {
    return (o.yFormat ? o.yFormat(v) : v.toFixed(0));
  });
  const slot = (width - pad.left - pad.right) / bars.length;
  const barW = Math.min(56, slot * 0.6);
  bars.forEach(function (b, i) {
    const x = pad.left + slot * i + (slot - barW) / 2;
    const h = (plotH * b.value) / max;
    const y = pad.top + plotH - h;
    ctx.fillStyle = (o.highlightLabel !== undefined && String(b.label) === String(o.highlightLabel))
      ? CHART.amber : (o.color || CHART.teal);
    ctx.fillRect(x, y, barW, h);
    ctx.fillStyle = CHART.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText((o.valueFormat ? o.valueFormat(b.value) : b.value.toFixed(1)), x + barW / 2, y - 4);
    ctx.fillStyle = CHART.muted;
    ctx.textBaseline = 'top';
    ctx.fillText(String(b.label), x + barW / 2, height - pad.bottom + 8);
  });
}

// Grouped vertical bars: groups [{label, a, b}] with legend labels aLabel/bLabel.
function drawGroupedBars(canvas, groups, aLabel, bLabel, opts) {
  const o = opts || {};
  const height = o.height || 260;
  const s = setupCanvas(canvas, height);
  const ctx = s.ctx;
  const width = s.width;
  const pad = { top: 30, right: 14, bottom: 28, left: 52 };
  const all = [];
  groups.forEach(function (g) { all.push(g.a, g.b); });
  const max = o.max !== undefined ? o.max : niceMax(Math.max.apply(null, all));
  const plotH = height - pad.top - pad.bottom;
  drawAxes(ctx, pad, width, height, max, 4, function (v) { return v.toFixed(0); });
  // Legend.
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = CHART.teal;
  ctx.fillRect(pad.left, 8, 12, 12);
  ctx.fillStyle = CHART.ink;
  ctx.fillText(aLabel, pad.left + 17, 14);
  const bX = pad.left + 17 + ctx.measureText(aLabel).width + 24;
  ctx.fillStyle = CHART.amber;
  ctx.fillRect(bX, 8, 12, 12);
  ctx.fillStyle = CHART.ink;
  ctx.fillText(bLabel, bX + 17, 14);
  const slot = (width - pad.left - pad.right) / groups.length;
  const barW = Math.min(34, slot * 0.28);
  groups.forEach(function (g, i) {
    const cx = pad.left + slot * i + slot / 2;
    [['a', g.a, CHART.teal], ['b', g.b, CHART.amber]].forEach(function (pair, k) {
      const v = pair[1];
      const h = (plotH * v) / max;
      const x = cx + (k === 0 ? -barW - 3 : 3);
      const y = pad.top + plotH - h;
      ctx.fillStyle = pair[2];
      ctx.fillRect(x, y, barW, h);
      if (k === 0) {
        ctx.fillStyle = CHART.ink;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(v.toFixed(1), cx, y - 4);
      }
    });
    ctx.fillStyle = CHART.muted;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(String(g.label), cx, height - pad.bottom + 8);
  });
}

// Horizontal bar chart. bars: [{label, value}]. Longest bar on top.
function drawHBarChart(canvas, bars, opts) {
  const o = opts || {};
  const rowH = o.rowHeight || 30;
  const height = o.height || (bars.length * rowH + 34);
  const s = setupCanvas(canvas, height);
  const ctx = s.ctx;
  const width = s.width;
  const pad = { top: 8, right: 64, bottom: 10, left: 118 };
  const values = bars.map(function (b) { return b.value; });
  const max = o.max !== undefined ? o.max : niceMax(Math.max.apply(null, values));
  const plotW = width - pad.left - pad.right;
  bars.forEach(function (b, i) {
    const y = pad.top + i * rowH;
    const barH = 18;
    const w = (plotW * b.value) / max;
    ctx.fillStyle = i === 0 ? CHART.teal : (i < 3 ? CHART.lightTeal : '#B9CBD8');
    ctx.fillRect(pad.left, y, w, barH);
    ctx.fillStyle = CHART.ink;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(b.label), pad.left - 8, y + barH / 2);
    ctx.textAlign = 'left';
    ctx.fillText((o.valueFormat ? o.valueFormat(b.value) : b.value.toFixed(1)), pad.left + w + 6, y + barH / 2);
  });
}
