// charts.js — hand-written canvas charts. No library, no network.
// Every chart is drawn with the 2D canvas API from plain arrays.
(function () {
  var INK = '#14213D';
  var MUTED = '#5A6478';
  var RED = '#CD2E3A';
  var BLUE = '#0047A0';
  var AMBER = '#E8A317';
  var GRID = '#E3E7EE';

  function setup(canvas) {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 860;
    var h = canvas.clientHeight || 260;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  function axes(ctx, w, h, pad) {
    ctx.strokeStyle = GRID;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, h - pad.b);
    ctx.lineTo(w - pad.r, h - pad.b);
    ctx.stroke();
  }

  function label(ctx, text, x, y, align, color, bold) {
    ctx.fillStyle = color || MUTED;
    ctx.font = (bold ? '700 ' : '') + '12px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.textAlign = align || 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
  }

  // Line chart: labels (years) along x, numeric values along y.
  // Values are always labelled at the data points when showValues is set,
  // so a reader never has to guess a number off the axis.
  function drawLineChart(canvas, labels, values, opts) {
    var o = opts || {};
    var s = setup(canvas);
    var ctx = s.ctx, w = s.w, h = s.h;
    var pad = { l: 52, r: 16, t: 18, b: 30 };
    var min = Math.min.apply(null, values);
    var max = Math.max.apply(null, values);
    var span = max - min || 1;
    min = min - span * 0.15;
    max = max + span * 0.15;
    axes(ctx, w, h, pad);
    var xAt = function (i) { return pad.l + (i / (labels.length - 1)) * (w - pad.l - pad.r); };
    var yAt = function (v) { return pad.t + (1 - (v - min) / (max - min)) * (h - pad.t - pad.b); };
    // Gridlines + y labels (4 steps).
    for (var g = 0; g <= 4; g++) {
      var gv = min + (max - min) * g / 4;
      var gy = yAt(gv);
      ctx.strokeStyle = GRID;
      ctx.beginPath(); ctx.moveTo(pad.l, gy); ctx.lineTo(w - pad.r, gy); ctx.stroke();
      label(ctx, o.fmt ? o.fmt(gv) : gv.toFixed(1), pad.l - 8, gy, 'right');
    }
    ctx.strokeStyle = o.color || BLUE;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    values.forEach(function (v, i) { if (i === 0) ctx.moveTo(xAt(i), yAt(v)); else ctx.lineTo(xAt(i), yAt(v)); });
    ctx.stroke();
    values.forEach(function (v, i) {
      ctx.fillStyle = o.color || BLUE;
      ctx.beginPath(); ctx.arc(xAt(i), yAt(v), 3.5, 0, Math.PI * 2); ctx.fill();
      if (o.showValues) {
        // Keep end-point labels clear of the y-axis labels: pull the first
        // and last value labels inward instead of centring them on the point.
        var lx = Math.min(Math.max(xAt(i), pad.l + 24), w - pad.r - 24);
        label(ctx, o.fmt ? o.fmt(v) : String(v), lx, yAt(v) - 14, 'center', INK, true);
      }
    });
    labels.forEach(function (lb, i) { label(ctx, String(lb), xAt(i), h - pad.b + 16, 'center'); });
    if (o.note) label(ctx, o.note, w - pad.r, pad.t - 8, 'right', MUTED);
  }

  // Vertical bar chart.
  function drawBarChart(canvas, labels, values, opts) {
    var o = opts || {};
    var s = setup(canvas);
    var ctx = s.ctx, w = s.w, h = s.h;
    var pad = { l: 52, r: 16, t: 26, b: 30 };
    var max = Math.max.apply(null, values) * 1.12;
    axes(ctx, w, h, pad);
    var slot = (w - pad.l - pad.r) / labels.length;
    var barW = Math.min(64, slot * 0.55);
    values.forEach(function (v, i) {
      var bh = (v / max) * (h - pad.t - pad.b);
      var x = pad.l + slot * i + (slot - barW) / 2;
      var y = h - pad.b - bh;
      ctx.fillStyle = (o.colors && o.colors[i]) || BLUE;
      ctx.fillRect(x, y, barW, bh);
      label(ctx, o.fmt ? o.fmt(v) : String(v), x + barW / 2, y - 12, 'center', INK, true);
      label(ctx, String(labels[i]), x + barW / 2, h - pad.b + 16, 'center');
    });
    label(ctx, '0', pad.l - 8, h - pad.b, 'right');
    if (o.note) label(ctx, o.note, w - pad.r, pad.t - 8, 'right', MUTED);
  }

  // Horizontal bar chart for region populations.
  function drawHBarChart(canvas, rows, opts) {
    var o = opts || {};
    var s = setup(canvas);
    var ctx = s.ctx, w = s.w, h = s.h;
    var pad = { l: 152, r: 72, t: 10, b: 10 }; // left room fits the longest name, "South Chungcheong", at 12px
    var max = Math.max.apply(null, rows.map(function (r) { return r.value; })) * 1.05;
    var rowH = (h - pad.t - pad.b) / rows.length;
    rows.forEach(function (r, i) {
      var y = pad.t + rowH * i;
      var bw = (r.value / max) * (w - pad.l - pad.r);
      label(ctx, r.name, pad.l - 8, y + rowH / 2, 'right', INK);
      ctx.fillStyle = i === 0 ? RED : BLUE;
      ctx.fillRect(pad.l, y + 5, bw, rowH - 10);
      label(ctx, o.fmt ? o.fmt(r.value) : String(r.value), pad.l + bw + 6, y + rowH / 2, 'left', INK, true);
    });
  }

  window.KCHARTS = {
    drawLineChart: drawLineChart,
    drawBarChart: drawBarChart,
    drawHBarChart: drawHBarChart,
    colors: { ink: INK, red: RED, blue: BLUE, amber: AMBER }
  };
})();
