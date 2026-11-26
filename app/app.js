// app.js — behaviour for Indonesia in Numbers: navigation, the reference
// year selector, chart tabs and toggles, the province search/sort table,
// and the CSV downloads. All data comes from data.js; all drawing from
// charts.js. No network requests anywhere.

(function () {
  'use strict';

  var currentYear = 2024;
  var econMode = 'growth';
  var popTab = 'age';
  var labTab = 'trend';
  var provSortKey = 'pop';
  var provSortDir = -1; // population starts largest-first
  var provQuery = '';

  function $(id) { return document.getElementById(id); }
  function on(el, ev, fn) { el.addEventListener(ev, fn); }

  // ---------- Latest releases ----------
  function renderReleases() {
    var list = $('releaseList');
    list.innerHTML = '';
    DATA.releases.forEach(function (r) {
      var li = document.createElement('li');
      var v = document.createElement('span');
      v.className = 'r-value';
      v.textContent = r.value;
      var mid = document.createElement('div');
      var t = document.createElement('div');
      t.className = 'r-title';
      t.textContent = r.title;
      var d = document.createElement('div');
      d.className = 'r-detail';
      d.textContent = r.detail;
      mid.appendChild(t);
      mid.appendChild(d);
      li.appendChild(v);
      li.appendChild(mid);
      list.appendChild(li);
    });
  }

  // ---------- Charts ----------
  function drawAllCharts() {
    drawPopChart();
    drawEconChart();
    drawLineChart($('inflChart'), DATA.inflationDec, {
      height: 260, min: 0, max: 6, highlightLabel: String(currentYear),
      valueFormat: function (v) { return v.toFixed(2) + '%'; },
      yFormat: function (v) { return v.toFixed(0) + '%'; },
    });
    drawLabChart();
    drawProvChart();
    drawGroupedBars($('tradeChart'), DATA.trade.map(function (t) {
      return { label: t.year, a: t.exports, b: t.imports };
    }), 'Exports', 'Imports', { height: 280, max: 300 });
    drawLineChart($('hdiChart'), DATA.hdi, {
      height: 260, min: 70, max: 78, highlightLabel: String(currentYear),
      valueFormat: function (v) { return v.toFixed(2); },
      yFormat: function (v) { return v.toFixed(0); },
    });
  }

  function drawPopChart() {
    var cap = $('popCaption');
    if (popTab === 'age') {
      drawBarChart($('popChart'), [
        { label: '0–14', value: DATA.population.age0to14Pct },
        { label: '15–64', value: DATA.population.age15to64Pct },
        { label: '65+', value: DATA.population.age65PlusPct },
      ], {
        height: 240, max: 80,
        valueFormat: function (v) { return v.toFixed(1) + '%'; },
        yFormat: function (v) { return v.toFixed(0) + '%'; },
      });
      cap.textContent = 'Age structure, 2024 — World Bank. Children 0–14: 24.6%, working age 15–64: 68.1%, 65 and over: 7.3%.';
    } else {
      drawBarChart($('popChart'), [
        { label: 'Urban', value: DATA.population.urbanPct },
        { label: 'Rural', value: DATA.population.ruralPct },
      ], {
        height: 240, max: 80,
        valueFormat: function (v) { return v.toFixed(1) + '%'; },
        yFormat: function (v) { return v.toFixed(0) + '%'; },
      });
      cap.textContent = 'Urbanisation, 2024 — World Bank. Urban 58.8%, rural 41.2%. More than half of Indonesians now live in towns and cities.';
    }
  }

  function drawEconChart() {
    var cap = $('econCaption');
    if (econMode === 'growth') {
      drawLineChart($('econChart'), DATA.gdpGrowth, {
        height: 260, min: 0, max: 6, highlightLabel: String(currentYear),
        valueFormat: function (v) { return v.toFixed(2) + '%'; },
        yFormat: function (v) { return v.toFixed(0) + '%'; },
      });
      cap.textContent = 'Real GDP growth, 2021–2025 — BPS. Growth has held above 5% every year since 2022.';
    } else {
      drawBarChart($('econChart'), [
        { label: 'Nominal', value: DATA.gdp.levelUsdTrillion },
        { label: 'PPP', value: DATA.gdp.pppUsdTrillion },
      ], {
        height: 260, max: 5,
        valueFormat: function (v) { return 'US$' + v.toFixed(2) + 'tn'; },
        yFormat: function (v) { return v.toFixed(0); },
      });
      cap.textContent = 'GDP level, 2024 — nominal US$1.396 trillion vs US$4.66 trillion at purchasing-power parity (World Bank). No other year has a published level in this dataset.';
    }
  }

  function drawLabChart() {
    var cap = $('labCaption');
    if (labTab === 'trend') {
      drawLineChart($('labChart'), DATA.unemployment, {
        height: 260, min: 0, max: 7, highlightLabel: String(currentYear),
        valueFormat: function (v) { return v.toFixed(2) + '%'; },
        yFormat: function (v) { return v.toFixed(0) + '%'; },
      });
      cap.textContent = 'Open unemployment rate, August, 2021–2024 — BPS Sakernas. Down from 6.49% in 2021 to 4.91% in 2024.';
    } else {
      drawBarChart($('labChart'), DATA.unemploymentByGroup.map(function (g) {
        return { label: g.group, value: g.value };
      }), {
        height: 260, max: 7,
        valueFormat: function (v) { return v.toFixed(2) + '%'; },
        yFormat: function (v) { return v.toFixed(0) + '%'; },
      });
      cap.textContent = 'Unemployment by group, August 2024 — BPS Sakernas. Urban unemployment (5.79%) runs well above rural (3.67%); men and women are near-identical.';
    }
  }

  function drawProvChart() {
    drawHBarChart($('provChart'), DATA.provinces.map(function (p) {
      return { label: p.name, value: p.popMillions };
    }), {
      height: 334, rowHeight: 30,
      valueFormat: function (v) { return v.toFixed(2) + 'm'; },
    });
  }

  // ---------- Reference year ----------
  // Nearest published value for a series of {year, value} points.
  function nearestValue(series, year) {
    var best = series[0];
    series.forEach(function (p) {
      if (Math.abs(p.year - year) < Math.abs(best.year - year)) best = p;
    });
    return best;
  }

  function setKpi(id, valueHtml, sourceText) {
    var el = $(id);
    if (el) el.innerHTML = valueHtml;
    var src = $(id + 'Src');
    if (src && sourceText) src.textContent = sourceText;
  }

  function applyYear(year) {
    currentYear = year;
    var g = nearestValue(DATA.gdpGrowth, year);
    var inf = nearestValue(DATA.inflationDec, year);
    var u = nearestValue(DATA.unemployment, year);
    var h = nearestValue(DATA.hdi, year);
    var tr = null;
    DATA.trade.forEach(function (t) { if (t.year === year) tr = t; });
    if (!tr) tr = nearestValue(DATA.trade, year);

    // Population and GDP level exist only for 2024: show them labelled.
    if (year === 2024) {
      setKpi('kpiPopulation', '281.6 <small>million</small>', 'BPS official estimate, 2024');
      setKpi('kpiGdp', 'Rp 22,133.9 <small>trillion</small>', 'BPS, 2024');
    } else {
      setKpi('kpiPopulation', '281.6 <small>million</small>', 'Nearest published figure: BPS, 2024');
      setKpi('kpiGdp', 'Rp 22,133.9 <small>trillion</small>', 'Nearest published figure: BPS, 2024');
    }
    setKpi('kpiGrowth', g.value.toFixed(2) + '<small>%</small>',
      g.year === year ? 'BPS, real GDP growth' : 'Nearest published figure: BPS, ' + g.year);
    $('kpiGrowthDelta').textContent = year === 2025 ? '2024: 5.03%' : '2025: 5.11%';
    setKpi('kpiInflation', inf.value.toFixed(2) + '<small>%</small>');
    setKpi('kpiUnemp', u.value.toFixed(2) + '<small>%</small>');
    var pov = year === 2024
      ? { value: 8.57, label: 'BPS, September 2024' }
      : { value: 8.57, label: 'Nearest published figure: BPS, Sep 2024' };
    setKpi('kpiPoverty', pov.value.toFixed(2) + '<small>%</small>', pov.label);
    setKpi('kpiHdi', h.value.toFixed(2),
      h.year === year ? 'BPS, ' + h.year : 'Nearest published figure: BPS, ' + h.year);
    setKpi('kpiExports', 'US$' + tr.exports.toFixed(1) + '<small>bn</small>',
      tr.year === year ? 'BPS / World Bank, ' + tr.year : 'Nearest published figure: ' + tr.year);

    renderTradeTable();
    drawAllCharts();
  }

  // ---------- Provinces table ----------
  function filteredProvinces() {
    var q = provQuery.trim().toLowerCase();
    var rows = DATA.provinces.filter(function (p) {
      if (!q) return true;
      return (p.name + ' ' + p.capital + ' ' + p.region).toLowerCase().indexOf(q) !== -1;
    });
    var key = provSortKey;
    var dir = provSortDir;
    rows.sort(function (a, b) {
      var av = a[key === 'pop' ? 'popMillions' : key];
      var bv = b[key === 'pop' ? 'popMillions' : key];
      if (av === null && bv === null) return 0;
      if (av === null) return 1;
      if (bv === null) return -1;
      if (typeof av === 'string') return dir * av.localeCompare(bv);
      return dir * (av - bv);
    });
    return rows;
  }

  function renderProvTable() {
    var body = $('provBody');
    body.innerHTML = '';
    var rows = filteredProvinces();
    $('provNoResults').style.display = rows.length ? 'none' : 'block';
    // Show the sort direction on the active column header.
    var arrows = { name: 'Province', capital: 'Capital', region: 'Region', pop: 'Population (m)', density: 'Density /km²' };
    document.querySelectorAll('#provTable th button').forEach(function (btn) {
      var key = btn.getAttribute('data-sort');
      var arrow = key === provSortKey ? (provSortDir > 0 ? ' ▲' : ' ▼') : ' ↕';
      btn.textContent = arrows[key] + arrow;
    });
    rows.forEach(function (p) {
      var tr = document.createElement('tr');
      var cells = [
        { text: p.name, num: false },
        { text: p.capital, num: false },
        { text: p.region, num: false },
        { text: p.popMillions.toFixed(2) + 'm', num: true },
        { text: p.density === null ? '—' : p.density.toLocaleString('en-US'), num: true },
      ];
      cells.forEach(function (c) {
        var td = document.createElement('td');
        if (c.num) td.className = 'num';
        td.textContent = c.text;
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
  }

  function resetProvinces() {
    provQuery = '';
    $('provSearch').value = '';
    provSortKey = 'pop';
    provSortDir = -1;
    renderProvTable();
  }

  // ---------- Trade table ----------
  function renderTradeTable() {
    var body = $('tradeBody');
    body.innerHTML = '';
    DATA.trade.forEach(function (t) {
      var tr = document.createElement('tr');
      if (t.year === currentYear) tr.className = 'hl';
      [['' + t.year, false], [t.exports.toFixed(1), true], [t.imports.toFixed(1), true], ['+' + t.balance.toFixed(1), true]]
        .forEach(function (c) {
          var td = document.createElement('td');
          if (c[1]) td.className = 'num';
          td.textContent = c[0];
          tr.appendChild(td);
        });
      body.appendChild(tr);
    });
  }

  // ---------- CSV download (Blob, no network) ----------
  function downloadCsv(filename, header, rows) {
    var lines = [header];
    rows.forEach(function (r) {
      lines.push(r.map(function (v) {
        var s = String(v);
        return s.indexOf(',') !== -1 || s.indexOf('"') !== -1 ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(','));
    });
    var blob = new Blob([lines.join('\n') + '\n'], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 100);
  }

  // ---------- Navigation active state ----------
  function initNav() {
    var links = Array.prototype.slice.call(document.querySelectorAll('#mainNav a'));
    var sections = links.map(function (a) {
      return document.querySelector(a.getAttribute('href'));
    }).filter(Boolean);
    function onScroll() {
      var pos = window.scrollY + 120;
      var current = sections[0];
      sections.forEach(function (s) {
        if (s.offsetTop <= pos) current = s;
      });
      links.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current.id);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    links.forEach(function (a) {
      a.addEventListener('click', function () {
        links.forEach(function (x) { x.classList.remove('active'); });
        a.classList.add('active');
      });
    });
  }

  // ---------- Wire everything up ----------
  function init() {
    renderReleases();
    renderProvTable();
    renderTradeTable();

    on($('yearSelect'), 'change', function () {
      applyYear(parseInt(this.value, 10));
    });

    // Population tabs.
    document.querySelectorAll('[data-poptab]').forEach(function (btn) {
      on(btn, 'click', function () {
        popTab = btn.getAttribute('data-poptab');
        $('popTabAge').setAttribute('aria-selected', popTab === 'age' ? 'true' : 'false');
        $('popTabUrban').setAttribute('aria-selected', popTab === 'urban' ? 'true' : 'false');
        drawPopChart();
      });
    });

    // Economy toggle.
    on($('econToggleGrowth'), 'click', function () {
      econMode = 'growth';
      $('econToggleGrowth').setAttribute('aria-pressed', 'true');
      $('econToggleLevel').setAttribute('aria-pressed', 'false');
      drawEconChart();
    });
    on($('econToggleLevel'), 'click', function () {
      econMode = 'level';
      $('econToggleLevel').setAttribute('aria-pressed', 'true');
      $('econToggleGrowth').setAttribute('aria-pressed', 'false');
      drawEconChart();
    });

    // Labour tabs.
    document.querySelectorAll('[data-labtab]').forEach(function (btn) {
      on(btn, 'click', function () {
        labTab = btn.getAttribute('data-labtab');
        $('labTabTrend').setAttribute('aria-selected', labTab === 'trend' ? 'true' : 'false');
        $('labTabGroup').setAttribute('aria-selected', labTab === 'group' ? 'true' : 'false');
        drawLabChart();
      });
    });

    // Province search / sort / reset.
    on($('provSearch'), 'input', function () {
      provQuery = this.value;
      renderProvTable();
    });
    document.querySelectorAll('#provTable th button').forEach(function (btn) {
      on(btn, 'click', function () {
        var key = btn.getAttribute('data-sort');
        if (provSortKey === key) provSortDir = -provSortDir;
        else { provSortKey = key; provSortDir = (key === 'pop' || key === 'density') ? -1 : 1; }
        renderProvTable();
      });
    });
    on($('provReset'), 'click', resetProvinces);

    // CSV downloads.
    on($('provCsv'), 'click', function () {
      downloadCsv('indonesia-provinces-top10.csv',
        ['Province', 'Capital', 'Region', 'Population (millions)', 'Density (per km2)'],
        filteredProvinces().map(function (p) {
          return [p.name, p.capital, p.region, p.popMillions.toFixed(2), p.density === null ? '' : p.density];
        }));
    });
    on($('tradeCsv'), 'click', function () {
      downloadCsv('indonesia-trade-2021-2024.csv',
        ['Year', 'Exports (US$bn)', 'Imports (US$bn)', 'Balance (US$bn)'],
        DATA.trade.map(function (t) {
          return [t.year, t.exports.toFixed(1), t.imports.toFixed(1), t.balance.toFixed(1)];
        }));
    });

    initNav();
    applyYear(2024);

    var redrawTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(redrawTimer);
      redrawTimer = setTimeout(drawAllCharts, 150);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
