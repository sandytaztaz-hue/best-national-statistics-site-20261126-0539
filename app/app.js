// app.js — behaviour for the K-STATS site: nav, year selector, tabs, toggles,
// region search/sort/reset, CSV downloads, and every canvas chart.
// The site makes no network request of any kind.

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const fmtInt = (n) => n.toLocaleString('en-US');
const YEARS = KDATA.years;
let year = 2024;

// ---------- Year selector: KPIs follow the chosen year ----------
// A series with no data for a year shows its nearest year, labelled.

function setKpi(id, value, sub) {
  $(id).textContent = value;
  $(id + 'Sub').textContent = sub;
}

function applyYear() {
  const y = year;
  // Population: 2025 census exists; other years use the 2024 figure, labelled.
  if (y === 2025) setKpi('#kpiPop', '51.82M', '2025 census · Statistics Korea');
  else if (y === 2024) setKpi('#kpiPop', '51.75M', '2024 · Statistics Korea');
  else setKpi('#kpiPop', '51.75M', '2024, nearest year · Statistics Korea');
  setKpi('#kpiGdp', '$' + fmtInt(KDATA.gdpBn[y]) + 'bn', y + ' · IMF WEO Oct 2026');
  setKpi('#kpiGrowth', '+' + KDATA.gdpGrowth[y].toFixed(1) + '%', y + ' · IMF WEO Oct 2026');
  setKpi('#kpiInfl', KDATA.inflation[y].toFixed(1) + '%', y + ' · IMF WEO Oct 2026');
  setKpi('#kpiUnemp', KDATA.unemployment[y].toFixed(1) + '%', y + ' · IMF WEO Oct 2026');
  setKpi('#kpiTfr', KDATA.tfr[y].toFixed(2), y + ' · Statistics Korea');
  setKpi('#kpiLife', '83.53 yrs', y === 2024 ? '2024 · 5th highest in the world' : '2024, nearest year · 5th highest in the world');
  setKpi('#kpiExports', '$683.8bn', y === 2024 ? '2024 · all-time record' : '2024, nearest year · all-time record');
  drawAllCharts();
}

$('#yearSelect').addEventListener('change', (e) => {
  year = Number(e.target.value);
  applyYear();
});

// ---------- Nav active state ----------

const navLinks = $$('.main-nav a');
const sections = $$('main .section');
function updateNav() {
  let current = 'overview';
  sections.forEach((s) => {
    if (s.getBoundingClientRect().top <= 90) current = s.id;
  });
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.section === current));
}
window.addEventListener('scroll', updateNav, { passive: true });

// ---------- Charts ----------

function drawTfrChart() {
  const labels = Object.keys(KDATA.tfr);
  const values = labels.map((y) => KDATA.tfr[y]);
  drawLineChart($('#tfrChart'), labels, values, {
    color: CHART.red,
    highlightIndex: labels.indexOf(String(year)),
    format: (v) => v.toFixed(2),
  });
}

function drawAgeChart() {
  drawHBarChart($('#ageChart'),
    ['Under 15', 'Ages 15–64', '65 and over'],
    [10.2, 69.5, 20.3],
    { color: CHART.red, format: (v) => v.toFixed(1) + '%' });
}

let econMetric = 'growth';
function drawEconChart() {
  const labels = YEARS.map(String);
  const hi = YEARS.indexOf(year);
  if (econMetric === 'growth') {
    $('#econChartTitle').textContent = 'Real GDP growth, 2021–2025';
    $('#econNote').textContent = 'Real GDP growth, % per year · IMF World Economic Outlook, Oct 2026';
    $('#econCaption').textContent = 'Growth peaked at 4.7% in 2021, then 2.9% in 2022, 1.5% in 2023, 2.2% in 2024 and 1.1% in 2025. Source: IMF World Economic Outlook, Oct 2026.';
    drawLineChart($('#econChart'), labels, YEARS.map((y) => KDATA.gdpGrowth[y]), {
      color: CHART.blue, highlightIndex: hi, format: (v) => v.toFixed(1) + '%',
    });
  } else {
    $('#econChartTitle').textContent = 'GDP, current dollars, 2021–2025';
    $('#econNote').textContent = 'GDP in current US dollars, $bn · IMF World Economic Outlook, Oct 2026';
    $('#econCaption').textContent = 'GDP was $1,944bn in 2021, $1,803bn in 2022, $1,844bn in 2023, $1,881bn in 2024 and $1,882bn in 2025. Source: IMF World Economic Outlook, Oct 2026.';
    drawBarChart($('#econChart'), labels, YEARS.map((y) => KDATA.gdpBn[y]), {
      color: CHART.blue, highlightIndex: hi, format: (v) => '$' + fmtInt(v),
    });
  }
}

function drawPriceCharts() {
  const labels = YEARS.map(String);
  const hi = YEARS.indexOf(year);
  drawLineChart($('#inflChart'), labels, YEARS.map((y) => KDATA.inflation[y]), {
    color: CHART.amber, highlightIndex: hi, format: (v) => v.toFixed(1) + '%',
  });
  drawLineChart($('#unempChart'), labels, YEARS.map((y) => KDATA.unemployment[y]), {
    color: CHART.blue, highlightIndex: hi, format: (v) => v.toFixed(1) + '%',
  });
}

function drawRegionChart() {
  const rows = KDATA.regions;
  drawHBarChart($('#regionChart'),
    rows.map((r) => r.name),
    rows.map((r) => r.pop),
    { color: CHART.blue, format: (v) => (v / 1000000).toFixed(2) + 'M' });
}

function drawChipChart() {
  const labels = ['2023', '2024', '2025'];
  drawBarChart($('#chipChart'), labels, labels.map((y) => KDATA.semiconductorExports[y]), {
    color: CHART.blue, highlightIndex: 1, format: (v) => '$' + v.toFixed(1) + 'bn',
  });
}

function drawAllCharts() {
  drawTfrChart();
  drawEconChart();
  drawPriceCharts();
  drawRegionChart();
  drawChipChart();
  if (!$('#panelAgeing').classList.contains('hidden')) drawAgeChart();
}

// ---------- Population tabs ----------

function setPopTab(which) {
  const fertility = which === 'fertility';
  $('#tabFertility').classList.toggle('active', fertility);
  $('#tabAgeing').classList.toggle('active', !fertility);
  $('#tabFertility').setAttribute('aria-selected', String(fertility));
  $('#tabAgeing').setAttribute('aria-selected', String(!fertility));
  $('#panelFertility').classList.toggle('hidden', !fertility);
  $('#panelAgeing').classList.toggle('hidden', fertility);
  if (!fertility) drawAgeChart(); else drawTfrChart();
}
$('#tabFertility').addEventListener('click', () => setPopTab('fertility'));
$('#tabAgeing').addEventListener('click', () => setPopTab('ageing'));

// ---------- Prices & Labour tabs ----------

function setPriceTab(which) {
  const infl = which === 'inflation';
  $('#tabInflation').classList.toggle('active', infl);
  $('#tabJobs').classList.toggle('active', !infl);
  $('#tabInflation').setAttribute('aria-selected', String(infl));
  $('#tabJobs').setAttribute('aria-selected', String(!infl));
  $('#panelInflation').classList.toggle('hidden', !infl);
  $('#panelJobs').classList.toggle('hidden', infl);
  drawPriceCharts();
}
$('#tabInflation').addEventListener('click', () => setPriceTab('inflation'));
$('#tabJobs').addEventListener('click', () => setPriceTab('jobs'));

// ---------- Economy metric toggle ----------

$$('[data-econ-metric]').forEach((btn) => {
  btn.addEventListener('click', () => {
    econMetric = btn.dataset.econMetric;
    $$('[data-econ-metric]').forEach((b) => b.classList.toggle('active', b === btn));
    drawEconChart();
  });
});

// ---------- Regions table: render, search, sort, reset ----------

let regionQuery = '';
let regionSort = { key: null, dir: 1 };

function visibleRegions() {
  let rows = KDATA.regions.slice();
  const q = regionQuery.trim().toLowerCase();
  if (q) {
    rows = rows.filter((r) =>
      r.name.toLowerCase().includes(q) ||
      r.capital.toLowerCase().includes(q) ||
      r.region.toLowerCase().includes(q));
  }
  if (regionSort.key) {
    const k = regionSort.key, d = regionSort.dir;
    rows.sort((a, b) => {
      const av = a[k], bv = b[k];
      if (typeof av === 'number') return (av - bv) * d;
      return String(av).localeCompare(String(bv)) * d;
    });
  }
  return rows;
}

function renderRegions() {
  const rows = visibleRegions();
  const body = $('#regionBody');
  body.innerHTML = '';
  rows.forEach((r) => {
    const tr = document.createElement('tr');
    [r.name, r.capital, r.region].forEach((text) => {
      const td = document.createElement('td');
      td.textContent = text;
      tr.appendChild(td);
    });
    [[fmtInt(r.pop)], [fmtInt(r.area)], ['₩' + fmtInt(r.grdpPc)]].forEach(([text]) => {
      const td = document.createElement('td');
      td.className = 'num';
      td.textContent = text;
      tr.appendChild(td);
    });
    body.appendChild(tr);
  });
  $('#regionCount').textContent = 'Showing ' + rows.length + ' of 16 divisions';
  $('#regionEmpty').classList.toggle('hidden', rows.length > 0);
  $$('#regionTable .sort-ind').forEach((el) => { el.textContent = ''; });
  $$('#regionTable th').forEach((th) => th.removeAttribute('aria-sort'));
  if (regionSort.key) {
    const btn = document.querySelector('#regionTable [data-sort="' + regionSort.key + '"] .sort-ind');
    if (btn) btn.textContent = regionSort.dir === 1 ? ' ▲' : ' ▼';
    const th = document.querySelector('#regionTable [data-sort="' + regionSort.key + '"]').closest('th');
    if (th) th.setAttribute('aria-sort', regionSort.dir === 1 ? 'ascending' : 'descending');
  }
}

$('#regionSearch').addEventListener('input', (e) => {
  regionQuery = e.target.value;
  renderRegions();
});

$$('#regionTable [data-sort]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.sort;
    if (regionSort.key === key) regionSort.dir *= -1;
    else regionSort = { key, dir: key === 'name' || key === 'capital' || key === 'region' ? 1 : -1 };
    renderRegions();
  });
});

$('#regionReset').addEventListener('click', () => {
  regionQuery = '';
  regionSort = { key: null, dir: 1 };
  $('#regionSearch').value = '';
  renderRegions();
});

// ---------- CSV downloads (Blob, no network) ----------

function downloadCsv(filename, header, rows) {
  const esc = (v) => '"' + String(v).replace(/"/g, '""') + '"';
  const text = [header.map(esc).join(',')]
    .concat(rows.map((r) => r.map(esc).join(',')))
    .join('\r\n');
  const blob = new Blob([text], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

$('#regionCsv').addEventListener('click', () => {
  downloadCsv('korea-regions-2025-census.csv',
    ['Division', 'Capital', 'Region', 'Population', 'Area km2', 'GRDP per capita KRW'],
    visibleRegions().map((r) => [r.name, r.capital, r.region, r.pop, r.area, r.grdpPc]));
});

$('#tradeCsv').addEventListener('click', () => {
  downloadCsv('korea-trade-destinations-2024.csv',
    ['Destination', 'Exports USD bn', 'Change'],
    KDATA.destinations2024.map((d) => [d.name, d.value, d.change]));
});

// ---------- Boot ----------

renderRegions();
applyYear();
updateNav();
let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(drawAllCharts, 150);
});
