// Korea in Numbers — chart drawing module.
// Every chart is drawn by hand on <canvas>: no libraries, no network.
// Colours: red for the fertility story, deep blue for population,
// gold for the chip story, navy for axes and text.

const INK = "#16222e";
const MUTED = "#55677a";
const GRID = "#d8e0e8";
const RED = "#b3261e";
const BLUE = "#1f4e79";
const GOLD = "#a8860a";
const NAVY = "#0b2545";

function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const cssW = canvas.clientWidth || canvas.width;
  const cssH = canvas.clientHeight || canvas.height;
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.font = "12px 'Segoe UI', Arial, sans-serif";
  ctx.fillStyle = INK;
  ctx.strokeStyle = INK;
  return { ctx, w: cssW, h: cssH };
}

function niceCeil(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / p;
  const nf = f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10;
  return nf * p;
}

// Line chart with every point labelled. `highlightYear` draws that
// year's point larger with a ring. On narrow canvases the value labels
// alternate above and below the point so none overlap.
export function drawLineChart(canvas, points, opts) {
  const { ctx, w, h } = setup(canvas);
  const padL = 44, padR = 14, padT = 26, padB = 30;
  const values = points.map((p) => p.value);
  const minV = Math.min(...values, opts.floor ?? Infinity);
  const maxV = Math.max(...values, opts.ceiling ?? -Infinity);
  const lo = opts.floor !== undefined ? Math.min(minV, opts.floor) : minV - 0.1;
  const hi = opts.ceiling !== undefined ? Math.max(maxV, opts.ceiling) : maxV + 0.1;
  const x = (i) => padL + (i * (w - padL - padR)) / (points.length - 1);
  const y = (v) => padT + ((hi - v) * (h - padT - padB)) / (hi - lo);
  const narrow = w < 560;

  // Gridlines and y-axis labels.
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  const steps = 4;
  for (let s = 0; s <= steps; s++) {
    const v = lo + ((hi - lo) * s) / steps;
    const yy = y(v);
    ctx.beginPath();
    ctx.moveTo(padL, yy);
    ctx.lineTo(w - padR, yy);
    ctx.stroke();
    ctx.fillText(v.toFixed(1), padL - 8, yy);
  }

  // Reference line (e.g. the 2.1 replacement level).
  if (opts.reference !== undefined) {
    ctx.save();
    ctx.strokeStyle = RED;
    ctx.setLineDash([6, 5]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, y(opts.reference.value));
    ctx.lineTo(w - padR, y(opts.reference.value));
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = RED;
    ctx.textAlign = "left";
    ctx.fillText(opts.reference.label, padL + 4, y(opts.reference.value) - 10);
  }

  // The line itself.
  ctx.strokeStyle = opts.color || RED;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(x(i), y(p.value));
    else ctx.lineTo(x(i), y(p.value));
  });
  ctx.stroke();

  // Points and labels.
  ctx.textAlign = "center";
  points.forEach((p, i) => {
    const px = x(i), py = y(p.value);
    const isHi = opts.highlightYear === p.year;
    ctx.beginPath();
    ctx.arc(px, py, isHi ? 6.5 : 4, 0, Math.PI * 2);
    ctx.fillStyle = isHi ? GOLD : opts.color || RED;
    ctx.fill();
    if (isHi) {
      ctx.beginPath();
      ctx.arc(px, py, 10, 0, Math.PI * 2);
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.fillStyle = INK;
    ctx.font = (isHi ? "bold 12px" : "11px") + " 'Segoe UI', Arial, sans-serif";
    const above = !narrow || i % 2 === 0;
    ctx.textBaseline = above ? "bottom" : "top";
    ctx.fillText(p.value.toFixed(2), px, py + (above ? -8 : 8));
    ctx.font = "12px 'Segoe UI', Arial, sans-serif";
  });

  // Year labels.
  ctx.fillStyle = MUTED;
  ctx.textBaseline = "top";
  ctx.textAlign = "center";
  points.forEach((p, i) => {
    ctx.fillText(String(p.year), x(i), h - padB + 8);
  });
}

// Vertical bar chart with a value label on top of every bar.
export function drawBarChart(canvas, bars, opts) {
  const { ctx, w, h } = setup(canvas);
  const padL = 54, padR = 14, padT = 28, padB = 30;
  const maxV = niceCeil(Math.max(...bars.map((b) => b.value)) * 1.08);
  const y = (v) => padT + ((maxV - v) * (h - padT - padB)) / maxV;
  const slot = (w - padL - padR) / bars.length;
  const barW = Math.min(120, slot * 0.55);

  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let s = 0; s <= 4; s++) {
    const v = (maxV * s) / 4;
    ctx.beginPath();
    ctx.moveTo(padL, y(v));
    ctx.lineTo(w - padR, y(v));
    ctx.stroke();
    ctx.fillText(opts.formatAxis ? opts.formatAxis(v) : String(v), padL - 8, y(v));
  }

  bars.forEach((b, i) => {
    const cx = padL + slot * i + slot / 2;
    ctx.fillStyle = b.color || opts.color || BLUE;
    ctx.fillRect(cx - barW / 2, y(b.value), barW, h - padB - y(b.value));
    ctx.fillStyle = INK;
    ctx.font = "bold 13px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(b.label, cx, y(b.value) - 6);
    ctx.font = "12px 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = MUTED;
    ctx.textBaseline = "top";
    ctx.fillText(b.name, cx, h - padB + 8);
  });
}

// Horizontal bar chart: one labelled bar per row, best for many rows.
export function drawHBarChart(canvas, bars, opts) {
  const { ctx, w, h } = setup(canvas);
  const padL = 132, padR = 74, padT = 8, padB = 8;
  const maxV = Math.max(...bars.map((b) => b.value));
  const rowH = (h - padT - padB) / bars.length;
  const barH = Math.min(20, rowH * 0.62);
  ctx.font = "12px 'Segoe UI', Arial, sans-serif";

  bars.forEach((b, i) => {
    const cy = padT + rowH * i + rowH / 2;
    ctx.fillStyle = INK;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(b.name, padL - 10, cy);
    ctx.fillStyle = b.color || opts.color || BLUE;
    const bw = ((w - padL - padR) * b.value) / maxV;
    ctx.fillRect(padL, cy - barH / 2, bw, barH);
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.fillText(b.label, padL + bw + 8, cy);
  });
}
