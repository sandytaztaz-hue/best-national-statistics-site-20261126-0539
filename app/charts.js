/* Korea in Numbers — hand-drawn canvas charts. No libraries, no network:
   every chart is drawn from KOREA_DATA in data.js. */
'use strict';

var INK = '#1c2b3a';
var GRID = '#dbe2e9';
var MUTED = '#6b7d8e';
var NAVY = '#0b2a4a';
var BLUE = '#1d4ed8';
var RED = '#c0392b';
var GOLD = '#b45309';

/* Size a canvas for the device pixel ratio and return its 2d context plus
   the drawing size in CSS pixels. */
function chartContext(canvas) {
  var dpr = window.devicePixelRatio || 1;
  var cssW = canvas.clientWidth || canvas.width;
  var cssH = canvas.clientHeight || canvas.height;
  var attrW = canvas.getAttribute('width');
  var attrH = canvas.getAttribute('height');
  if (attrW) cssW = Math.min(cssW, Number(attrW));
  if (attrH) cssH = Math.min(cssH, Number(attrH));
  if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
  }
  var ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssW, cssH);
  return { ctx: ctx, w: cssW, h: cssH };
}

function drawAxesBox(ctx, x0, y0, x1, y1) {
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
}

/* Line chart with a labelled point at every x. Labels alternate above and
   below the point so neighbours never touch. opts: points [{label, value}],
   yMin, yMax, yTicks, refLine {value, label}, highlightIndex, color. */
function drawLineChart(canvas, opts) {
  var box = chartContext(canvas);
  var ctx = box.ctx;
  var padL = 44, padR = 14, padT = 26, padB = 30;
  var x0 = padL, x1 = box.w - padR, y0 = padT, y1 = box.h - padB;
  var span = opts.yMax - opts.yMin;
  var xAt = function (i) { return x0 + (i / (opts.points.length - 1)) * (x1 - x0); };
  var yAt = function (v) { return y1 - ((v - opts.yMin) / span) * (y1 - y0); };

  ctx.font = '11px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  opts.yTicks.forEach(function (t) {
    var y = yAt(t);
    ctx.strokeStyle = GRID;
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    ctx.fillStyle = MUTED;
    ctx.fillText(String(t), x0 - 6, y);
  });
  drawAxesBox(ctx, x0, y0, x1, y1);

  if (opts.refLine) {
    var ry = yAt(opts.refLine.value);
    ctx.strokeStyle = RED;
    ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(x0, ry); ctx.lineTo(x1, ry); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = RED;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(opts.refLine.label, x0 + 6, ry - 4);
  }

  ctx.strokeStyle = opts.color || BLUE;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  opts.points.forEach(function (p, i) {
    if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
    else ctx.lineTo(xAt(i), yAt(p.value));
  });
  ctx.stroke();

  opts.points.forEach(function (p, i) {
    var x = xAt(i), y = yAt(p.value);
    var isHi = i === opts.highlightIndex;
    ctx.beginPath();
    ctx.arc(x, y, isHi ? 5.5 : 3.5, 0, Math.PI * 2);
    ctx.fillStyle = isHi ? RED : (opts.color || BLUE);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    var label = (typeof p.value === 'number' && p.value % 1 !== 0)
      ? p.value.toFixed(2) : String(p.value);
    ctx.font = (isHi ? 'bold 12px' : '11px') + ' -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    ctx.fillStyle = isHi ? RED : INK;
    ctx.textAlign = 'center';
    if (i % 2 === 0) { ctx.textBaseline = 'bottom'; ctx.fillText(label, x, y - 8); }
    else { ctx.textBaseline = 'top'; ctx.fillText(label, x, y + 8); }
    ctx.font = '11px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    ctx.fillStyle = MUTED;
    ctx.textBaseline = 'top';
    ctx.fillText(p.label, x, y1 + 7);
  });
}

/* Vertical bar chart. opts: bars [{label, value, color, note}], yMax,
   valueFmt(v), highlightIndex. Value labels sit on top of each bar. */
function drawBarChart(canvas, opts) {
  var box = chartContext(canvas);
  var ctx = box.ctx;
  var padL = 44, padR = 10, padT = 24, padB = 30;
  var x0 = padL, x1 = box.w - padR, y0 = padT, y1 = box.h - padB;
  var yAt = function (v) { return y1 - (v / opts.yMax) * (y1 - y0); };
  var n = opts.bars.length;
  var slot = (x1 - x0) / n;
  var barW = Math.min(120, slot * 0.52);

  ctx.font = '11px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  var ticks = opts.ticks || 4;
  for (var t = 0; t <= ticks; t++) {
    var v = (opts.yMax / ticks) * t;
    var y = yAt(v);
    ctx.strokeStyle = GRID;
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    ctx.fillStyle = MUTED;
    ctx.fillText(opts.valueFmt(v), x0 - 6, y);
  }
  drawAxesBox(ctx, x0, y0, x1, y1);

  opts.bars.forEach(function (b, i) {
    var cx = x0 + slot * (i + 0.5);
    var top = yAt(b.value);
    ctx.fillStyle = b.color || BLUE;
    ctx.fillRect(cx - barW / 2, top, barW, y1 - top);
    if (i === opts.highlightIndex) {
      ctx.strokeStyle = RED;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(cx - barW / 2, top, barW, y1 - top);
    }
    ctx.font = 'bold 13px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(opts.valueFmt(b.value), cx, top - 5);
    ctx.font = '11px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    ctx.fillStyle = MUTED;
    ctx.textBaseline = 'top';
    wrapLabel(ctx, b.label, cx, y1 + 7, slot - 6);
    if (b.note) {
      ctx.fillStyle = MUTED;
      ctx.fillText(b.note, cx, y1 + 20);
    }
  });
}

/* Horizontal bar chart for many labelled rows (regions). opts: bars
   [{label, value}], valueFmt(v). Names on the left, values at bar ends. */
function drawHBarChart(canvas, opts) {
  var box = chartContext(canvas);
  var ctx = box.ctx;
  var padL = 118, padR = 84, padT = 8, padB = 8;
  var x0 = padL, x1 = box.w - padR, y0 = padT, y1 = box.h - padB;
  var n = opts.bars.length;
  var slot = (y1 - y0) / n;
  var barH = Math.min(13, slot * 0.55);
  var maxV = Math.max.apply(null, opts.bars.map(function (b) { return b.value; }));

  ctx.font = '11.5px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
  opts.bars.forEach(function (b, i) {
    var cy = y0 + slot * (i + 0.5);
    var w = (b.value / maxV) * (x1 - x0);
    ctx.fillStyle = i === 0 ? GOLD : (i < 3 ? BLUE : NAVY);
    ctx.fillRect(x0, cy - barH / 2, w, barH);
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.label, x0 - 8, cy);
    ctx.textAlign = 'left';
    ctx.fillStyle = MUTED;
    ctx.fillText(opts.valueFmt(b.value), x0 + w + 7, cy);
  });
}

/* Draw a short label on one line, or two lines when it is too wide. */
function wrapLabel(ctx, text, cx, y, maxW) {
  if (ctx.measureText(text).width <= maxW) {
    ctx.fillText(text, cx, y);
    return;
  }
  var words = text.split(' ');
  var line1 = words[0];
  var rest = words.slice(1).join(' ');
  ctx.fillText(line1, cx, y);
  ctx.fillText(rest, cx, y + 12);
}
