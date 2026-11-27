/* Korea in Numbers — page wiring: the reference-year selector, the
   Population tabs, and every chart. The year selector drives the KPI
   cards (nearest published year where a series has no value for the
   picked year, labelled as such), the births card, the chart highlight
   and the highlighted row of each by-year table. */
'use strict';

var currentYear = 2024;

/* Overview KPI values by year. A missing year falls back to the nearest
   published year; the source line then says so. */
var KPI_SERIES = {
  population: { values: { 2024: '51.75M', 2025: '51.82M' }, source: 'Statistics Korea' },
  gdp: { values: { 2024: '$1,881bn' }, source: 'IMF WEO Oct 2026' },
  growth: { values: { 2024: '+2.2%' }, source: 'IMF WEO Oct 2026' },
  inflation: { values: { 2024: '2.3%' }, source: 'IMF WEO Oct 2026' },
  unemployment: { values: { 2024: '2.8%' }, source: 'IMF WEO Oct 2026' },
  fertility: { values: { 2021: '0.81', 2022: '0.78', 2023: '0.72', 2024: '0.75', 2025: '0.80' }, source: 'Statistics Korea' },
  life: { values: { 2024: '83.53 yrs' }, source: '5th highest in the world' },
  exports: { values: { 2024: '$683.8bn' }, source: 'all-time record' },
  births: { values: { 2023: '230,028', 2024: '238,343', 2025: '254,341' }, source: 'Statistics Korea' }
};

function kpiYearLabel(key, year) {
  var def = KPI_SERIES[key];
  var near = nearestYear(def.values, year);
  var base = near + ' · ' + def.source;
  return near === year ? base : base + ' — nearest published year';
}

function renderKpis(year) {
  Object.keys(KPI_SERIES).forEach(function (key) {
    var def = KPI_SERIES[key];
    var near = nearestYear(def.values, year);
    var valueEl = document.querySelector('[data-kpi="' + key + '"]');
    var srcEl = document.querySelector('[data-kpi-src="' + key + '"]');
    if (valueEl) valueEl.textContent = def.values[near];
    if (srcEl) srcEl.textContent = kpiYearLabel(key, year);
  });
  var birthYearEl = document.querySelector('[data-birth-year]');
  if (birthYearEl) birthYearEl.textContent = String(nearestYear(KPI_SERIES.births.values, year));
}

/* ---------- charts ---------- */

function fertilityPoints() {
  return Object.keys(KOREA_DATA.fertility).sort().map(function (y) {
    return { label: y, value: KOREA_DATA.fertility[y] };
  });
}

function drawAllCharts() {
  var fertility = fertilityPoints();
  var hi = fertility.findIndex(function (p) { return Number(p.label) === currentYear; });

  var ov = document.getElementById('overviewChart');
  if (ov) {
    drawBarChart(ov, {
      yMax: 750,
      ticks: 2,
      valueFmt: function (v) { return '$' + Math.round(v) + 'bn'; },
      bars: [
        { label: 'Total exports 2024', value: KOREA_DATA.totalExports2024, color: NAVY, note: 'all-time record' },
        { label: 'Chips 2024', value: KOREA_DATA.chips2024, color: GOLD },
        { label: 'Chips 2025', value: KOREA_DATA.chips2025, color: GOLD, note: '+22.3% YoY' }
      ]
    });
  }

  var fc = document.getElementById('fertilityChart');
  if (fc) {
    drawLineChart(fc, {
      points: fertility,
      yMin: 0, yMax: 2.2,
      yTicks: [0, 0.5, 1.0, 1.5, 2.0],
      refLine: { value: 2.1, label: 'Replacement level 2.1' },
      highlightIndex: hi,
      color: RED
    });
  }

  var bc = document.getElementById('birthsChart');
  if (bc) {
    drawBarChart(bc, {
      yMax: 400000,
      valueFmt: function (v) { return formatNumber(Math.round(v)); },
      bars: [
        { label: 'Births 2023', value: KOREA_DATA.births[2023], color: BLUE },
        { label: 'Births 2024', value: KOREA_DATA.births[2024], color: BLUE },
        { label: 'Deaths 2024', value: KOREA_DATA.deaths[2024], color: RED },
        { label: 'Births 2025', value: KOREA_DATA.births[2025], color: BLUE }
      ]
    });
  }

  var rc = document.getElementById('regionsChart');
  if (rc) {
    drawHBarChart(rc, {
      valueFmt: function (v) { return formatNumber(v); },
      bars: KOREA_DATA.regions.map(function (r) { return { label: r.name, value: r.pop }; })
    });
  }

  var tc = document.getElementById('tradeChart');
  if (tc) {
    drawBarChart(tc, {
      yMax: 750,
      valueFmt: function (v) { return '$' + Math.round(v) + 'bn'; },
      bars: [
        { label: 'Total exports 2024', value: KOREA_DATA.totalExports2024, color: NAVY, note: 'all-time record' },
        { label: 'Chips 2024', value: KOREA_DATA.chips2024, color: GOLD },
        { label: 'Chips 2025', value: KOREA_DATA.chips2025, color: GOLD, note: '+22.3% YoY' }
      ]
    });
  }

  var tech = document.getElementById('techChart');
  if (tech) {
    drawBarChart(tech, {
      yMax: 200,
      valueFmt: function (v) { return '$' + Math.round(v) + 'bn'; },
      bars: [
        { label: 'Chips 2024', value: KOREA_DATA.chips2024, color: GOLD, note: '20.8% of exports' },
        { label: 'Chips 2025', value: KOREA_DATA.chips2025, color: GOLD, note: '+22.3% YoY' }
      ]
    });
  }
}

/* ---------- year selector ---------- */

function highlightYearRows(year) {
  document.querySelectorAll('[data-year-row]').forEach(function (row) {
    row.classList.toggle('year-picked', Number(row.getAttribute('data-year-row')) === year);
  });
}

function setYear(year) {
  currentYear = year;
  document.querySelectorAll('.year-picker button').forEach(function (btn) {
    var on = Number(btn.getAttribute('data-year')) === year;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  renderKpis(year);
  highlightYearRows(year);
  drawAllCharts();
}

/* ---------- tabs ---------- */

function initTabs() {
  var tabs = document.querySelectorAll('.tabs button[data-tab]');
  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabs.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        var panel = document.getElementById('panel-' + b.getAttribute('data-tab'));
        if (panel) panel.hidden = !on;
      });
      drawAllCharts();
    });
  });
}

/* ---------- boot ---------- */

function initYearPicker() {
  document.querySelectorAll('.year-picker button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setYear(Number(btn.getAttribute('data-year')));
    });
  });
}

initYearPicker();
initTabs();
initAllTables();
setYear(2024);
window.addEventListener('resize', drawAllCharts);
