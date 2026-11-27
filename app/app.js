// app.js — behaviour for the K-STATS site: nav, year selector, tabs,
// chart toggles, region search/sort/reset, CSV downloads, chart drawing.
// No fetch, no network: everything comes from window.KDATA (data.js).
(function () {
  var D = window.KDATA;
  var C = window.KCHARTS;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  function fmtInt(n) { return n.toLocaleString('en-US'); }
  function fmtMoney(v) { return '$' + v.toFixed(1) + 'bn'; }

  // ---------- Year selector ----------
  var currentYear = 2024;
  var yearSel = $('#yearSelect');
  var yearNote = $('#yearNote');

  function nearestYear(year, key) {
    if (D.years[year] && D.years[year][key] != null) return { year: year, v: D.years[year][key] };
    var ys = Object.keys(D.years).map(Number).sort(function (a, b) { return a - b; });
    // Start from the first year that actually has this series (births start 2023),
    // so the fallback never lands on a year with no value.
    var best = null;
    ys.forEach(function (y) { if (best === null && D.years[y][key] != null) best = y; });
    ys.forEach(function (y) { if (D.years[y][key] != null && Math.abs(y - year) < Math.abs(best - year)) best = y; });
    return { year: best, v: D.years[best][key] };
  }

  function fmtYearValue(key, v) {
    if (key === 'gdpBn') return '$' + fmtInt(v) + ' bn';
    if (key === 'tfr') return v.toFixed(2);
    return v.toFixed(1) + '%';
  }

  function updateYear() {
    var y = Number(yearSel.value);
    currentYear = y;
    var usedNearest = false;
    $$('#overviewKpis .kpi').forEach(function (card) {
      var key = card.getAttribute('data-year-key');
      if (!key) return;
      var r = nearestYear(y, key);
      card.querySelector('.kpi-value').textContent = fmtYearValue(key, r.v);
      var note = card.querySelector('.kpi-note');
      note.textContent = (r.year === y ? y : 'Nearest year: ' + r.year) + ' · ' + D.yearLabels[key].split(' — ')[1];
      if (r.year !== y) usedNearest = true;
    });
    var b = nearestYear(y, 'births');
    var birthsEl = $('#kpiBirths');
    if (birthsEl) {
      birthsEl.textContent = b.v == null ? '—' : fmtInt(b.v);
      $('#kpiBirthsNote').textContent = b.v == null
        ? 'No births figure published for ' + y + ' — nearest: ' + b.year
        : 'Live births, ' + b.year + ' · Statistics Korea';
    }
    yearNote.textContent = 'Showing ' + y + (usedNearest ? ' — some series show the nearest available year, labelled on the card.' : ' — all year figures below are for ' + y + '.');
    drawEconomyChart();
    drawPricesChart();
  }

  // ---------- Charts ----------
  var econMode = 'growth';
  var priceTab = 'inflation';

  function drawTfrChart() {
    var labels = D.tfrSeries.map(function (p) { return p.y; });
    var values = D.tfrSeries.map(function (p) { return p.v; });
    C.drawLineChart($('#tfrChart'), labels, values, {
      color: C.colors.red, showValues: false,
      fmt: function (v) { return v.toFixed(2); },
      note: 'Replacement level 2.1 — children per woman'
    });
  }

  function drawEconomyChart() {
    var ys = [2021, 2022, 2023, 2024, 2025];
    if (econMode === 'growth') {
      C.drawLineChart($('#econChart'), ys, ys.map(function (y) { return D.years[y].growth; }), {
        color: C.colors.blue, showValues: true,
        fmt: function (v) { return v.toFixed(1) + '%'; },
        note: 'Real GDP growth, % — IMF WEO, Oct 2026'
      });
    } else {
      C.drawBarChart($('#econChart'), ys, ys.map(function (y) { return D.years[y].gdpBn; }), {
        fmt: function (v) { return '$' + fmtInt(v) + 'bn'; },
        note: 'GDP, $bn — IMF WEO, Oct 2026'
      });
    }
  }

  function drawPricesChart() {
    var ys = [2021, 2022, 2023, 2024, 2025];
    if (priceTab === 'inflation') {
      C.drawLineChart($('#pricesChart'), ys, ys.map(function (y) { return D.years[y].inflation; }), {
        color: C.colors.red, showValues: true,
        fmt: function (v) { return v.toFixed(1) + '%'; },
        note: 'Inflation, average consumer prices — IMF WEO, Oct 2026'
      });
    } else {
      C.drawLineChart($('#pricesChart'), ys, ys.map(function (y) { return D.years[y].unemployment; }), {
        color: C.colors.blue, showValues: true,
        fmt: function (v) { return v.toFixed(1) + '%'; },
        note: 'Unemployment rate — IMF WEO, Oct 2026'
      });
    }
  }

  function drawChipChart() {
    C.drawBarChart($('#chipChart'),
      D.chipSeries.map(function (p) { return p.y; }),
      D.chipSeries.map(function (p) { return p.v; }), {
        colors: [C.colors.blue, C.colors.blue, C.colors.red],
        fmt: function (v) { return fmtMoney(v); },
        note: 'Semiconductor exports, $bn'
      });
  }

  function drawRegionChart(rows) {
    var sorted = rows.slice().sort(function (a, b) { return b.pop - a.pop; });
    C.drawHBarChart($('#regionChart'), sorted.map(function (r) {
      return { name: r.name, value: r.pop };
    }), { fmt: function (v) { return (v / 1000000).toFixed(2) + 'M'; } });
  }

  // ---------- Regions table ----------
  var regionRows = D.regions.slice();
  var sortKey = 'pop';
  var sortDir = -1;
  var regionSearch = $('#regionSearch');

  function renderRegions() {
    var q = (regionSearch.value || '').trim().toLowerCase();
    var rows = D.regions.filter(function (r) {
      return !q || r.name.toLowerCase().indexOf(q) !== -1 || r.capital.toLowerCase().indexOf(q) !== -1 || r.region.toLowerCase().indexOf(q) !== -1;
    });
    rows.sort(function (a, b) {
      var av = a[sortKey], bv = b[sortKey];
      if (typeof av === 'string') return sortDir * av.localeCompare(bv);
      return sortDir * (av - bv);
    });
    regionRows = rows;
    var tbody = $('#regionBody');
    tbody.innerHTML = '';
    rows.forEach(function (r) {
      var tr = document.createElement('tr');
      [r.name, fmtInt(r.pop), r.capital, r.region, fmtInt(r.area), '₩' + fmtInt(r.grdp)].forEach(function (txt, i) {
        var td = document.createElement('td');
        td.textContent = txt;
        if (i === 1 || i === 4 || i === 5) td.className = 'num';
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    $('#regionCount').textContent = rows.length + ' of 16 divisions shown';
    $$('#regionTable th[data-sort]').forEach(function (th) {
      var k = th.getAttribute('data-sort');
      th.textContent = th.getAttribute('data-label') + (k === sortKey ? (sortDir === 1 ? ' ▲' : ' ▼') : '');
    });
    drawRegionChart(rows);
  }

  $$('#regionTable th[data-sort]').forEach(function (th) {
    th.addEventListener('click', function () {
      var k = th.getAttribute('data-sort');
      if (k === sortKey) sortDir = -sortDir; else { sortKey = k; sortDir = k === 'name' ? 1 : -1; }
      renderRegions();
    });
  });
  regionSearch.addEventListener('input', renderRegions);
  $('#regionReset').addEventListener('click', function () {
    regionSearch.value = '';
    sortKey = 'pop'; sortDir = -1;
    renderRegions();
  });

  // ---------- Tabs ----------
  function wireTabs(groupId, onSwitch) {
    var group = document.getElementById(groupId);
    var buttons = $$('#' + groupId + ' .tab-btn');
    // Panels are siblings of the tab bar (not children), so hide them by
    // the data-panel id each button names — never by a selector inside the bar.
    var panels = buttons.map(function (b) { return document.getElementById(b.getAttribute('data-panel')); });
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        panels.forEach(function (p) { if (p) p.hidden = true; });
        var panel = document.getElementById(btn.getAttribute('data-panel'));
        if (panel) panel.hidden = false;
        if (onSwitch) onSwitch(btn.getAttribute('data-tab'));
      });
    });
  }
  wireTabs('popTabs', function (tab) { if (tab === 'fertility') drawTfrChart(); });
  wireTabs('priceTabs', function (tab) {
    priceTab = tab;
    $('#pricesTitle').textContent = tab === 'inflation' ? 'Inflation 2021–2025' : 'Unemployment 2021–2025';
    drawPricesChart();
  });

  // ---------- Economy toggle ----------
  $$('#econToggle .toggle-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('#econToggle .toggle-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      econMode = btn.getAttribute('data-mode');
      $('#econTitle').textContent = econMode === 'growth' ? 'Real GDP growth 2021–2025' : 'GDP level 2021–2025';
      drawEconomyChart();
    });
  });

  // ---------- CSV downloads ----------
  function downloadCsv(filename, header, rows) {
    var lines = [header].concat(rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(',');
    }));
    var blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  $('#csvRegions').addEventListener('click', function () {
    downloadCsv('korea-regions-2025.csv',
      ['Division', 'Population', 'Capital', 'Region', 'Area km2', 'GRDP per capita KRW'],
      regionRows.map(function (r) { return [r.name, r.pop, r.capital, r.region, r.area, r.grdp]; }));
  });
  $('#csvTrade').addEventListener('click', function () {
    downloadCsv('korea-trade-destinations-2024.csv',
      ['Destination', 'Exports $bn', 'Change'],
      D.destinations.map(function (d) { return [d.name, d.value, d.change]; }));
  });

  // ---------- Nav active state ----------
  var navLinks = $$('.main-nav a');
  var sections = navLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  function onScroll() {
    var pos = window.scrollY + 120;
    var current = sections[0];
    sections.forEach(function (s) { if (s && s.offsetTop <= pos) current = s; });
    navLinks.forEach(function (a) {
      a.classList.toggle('active', current && a.getAttribute('href') === '#' + current.id);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () {
    drawTfrChart(); drawEconomyChart(); drawPricesChart(); drawChipChart(); drawRegionChart(regionRows);
  });

  // ---------- Init ----------
  yearSel.addEventListener('change', updateYear);
  updateYear();
  drawTfrChart();
  drawChipChart();
  renderRegions();
  onScroll();
})();
