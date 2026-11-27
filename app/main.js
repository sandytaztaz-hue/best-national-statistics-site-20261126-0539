// Korea in Numbers — interaction module.
// Wires the reference-year selector, the Population tabs and the Regions
// table (search, sort, reset, CSV download), and draws every chart.
// No network: all data comes from data.js, all charts from charts.js.

import {
  FERTILITY_SERIES,
  BIRTHS_BY_YEAR,
  DEATHS_2024,
  NATURAL_CHANGE_2024,
  CHIP_EXPORTS,
  KPI_BY_YEAR,
  REGION_FERTILITY_2023,
  RATES_2024,
  DIVISIONS,
  formatInt,
  formatWon,
} from "./data.js";
import { drawLineChart, drawBarChart, drawHBarChart } from "./charts.js";

const RED = "#b3261e";
const BLUE = "#1f4e79";
const GOLD = "#a8860a";

let currentYear = 2024;

// ---------- Charts ----------

function drawAllCharts() {
  const overview = document.getElementById("chartOverviewFertility");
  if (overview) {
    drawLineChart(overview, FERTILITY_SERIES, {
      color: RED,
      floor: 0.5,
      ceiling: 2.2,
      highlightYear: currentYear,
      reference: { value: 2.1, label: "Replacement level 2.1" },
    });
  }
  const fertility = document.getElementById("chartFertility");
  if (fertility) {
    drawLineChart(fertility, FERTILITY_SERIES, {
      color: RED,
      floor: 0.5,
      ceiling: 2.2,
      highlightYear: currentYear,
      reference: { value: 2.1, label: "Replacement level 2.1" },
    });
  }
  const regionFertility = document.getElementById("chartRegionFertility");
  if (regionFertility) {
    drawBarChart(regionFertility, REGION_FERTILITY_2023.map((r) => ({
      name: r.region,
      value: r.value,
      label: r.value.toFixed(2),
      color: r.region === "Seoul" ? RED : BLUE,
    })), { color: BLUE, formatAxis: (v) => v.toFixed(1) });
  }
  const birthsDeaths = document.getElementById("chartBirthsDeaths");
  if (birthsDeaths) {
    drawBarChart(birthsDeaths, [
      { name: "Births 2024", value: BIRTHS_BY_YEAR[2024], label: "238,343", color: BLUE },
      { name: "Deaths 2024", value: DEATHS_2024, label: "358,356", color: RED },
    ], { color: BLUE, formatAxis: (v) => (v >= 1000 ? Math.round(v / 1000) + "k" : String(v)) });
  }
  const economy = document.getElementById("chartEconomy2024");
  if (economy) {
    drawBarChart(economy, RATES_2024.map((r) => ({
      name: r.label,
      value: r.value,
      label: r.value.toFixed(1) + "%",
      color: r.label === "GDP growth" ? BLUE : r.label === "Inflation" ? GOLD : NAVY_COLOR(),
    })), { color: BLUE, formatAxis: (v) => v.toFixed(0) + "%" });
  }
  const chips = document.getElementById("chartChips");
  if (chips) {
    drawBarChart(chips, CHIP_EXPORTS.map((c) => ({
      name: String(c.year),
      value: c.value,
      label: "$" + c.value.toFixed(1) + "bn",
      color: GOLD,
    })), { color: GOLD, formatAxis: (v) => "$" + v + "bn" });
  }
  const regions = document.getElementById("chartRegions");
  if (regions) {
    drawHBarChart(regions, DIVISIONS.map((d) => ({
      name: d.division,
      value: d.population,
      label: (d.population / 1000000).toFixed(2) + "M",
      color: d.region === "Capital Area" ? BLUE : d.region === "Yeongnam" ? "#2e6da4" : "#5b7fa6",
    })), { color: BLUE });
  }
}

function NAVY_COLOR() {
  return "#0b2545";
}

// ---------- Reference year ----------

function applyYear(year) {
  currentYear = year;
  const row = KPI_BY_YEAR[year];
  if (!row) return;
  document.querySelectorAll("[data-kpi]").forEach((el) => {
    const entry = row[el.dataset.kpi];
    if (entry) el.textContent = entry.value;
  });
  document.querySelectorAll("[data-kpi-src]").forEach((el) => {
    const entry = row[el.dataset.kpiSrc];
    if (entry) el.textContent = entry.note;
  });
  drawAllCharts();
}

// ---------- Population tabs ----------

function setupTabs() {
  const tabs = document.querySelectorAll('[role="tab"]');
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.setAttribute("aria-selected", t === tab ? "true" : "false"));
      const showFertility = tab.dataset.tab === "fertility";
      document.getElementById("panel-fertility").hidden = !showFertility;
      document.getElementById("panel-ageing").hidden = showFertility;
      // The ageing chart is drawn while hidden, so redraw it now that
      // the panel has a real width.
      drawAllCharts();
    });
  });
}

// ---------- Regions table ----------

let sortKey = null;
let sortDir = 1;
let query = "";

function rowMatches(d, q) {
  if (!q) return true;
  const hay = (d.division + " " + d.capital + " " + d.region).toLowerCase();
  return hay.includes(q);
}

function visibleDivisions() {
  let rows = DIVISIONS.filter((d) => rowMatches(d, query));
  if (sortKey) {
    const key = sortKey;
    rows = rows.slice().sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      if (typeof av === "number") return (av - bv) * sortDir;
      return String(av).localeCompare(String(bv)) * sortDir;
    });
  }
  return rows;
}

function renderRegions() {
  const body = document.getElementById("regionBody");
  const rows = visibleDivisions();
  body.innerHTML = "";
  rows.forEach((d) => {
    const tr = document.createElement("tr");
    const cells = [
      d.division,
      d.capital,
      d.region,
      formatInt(d.population),
      formatInt(d.area),
      formatWon(d.grdp),
    ];
    cells.forEach((text, i) => {
      const td = document.createElement("td");
      if (i >= 3) td.className = "num";
      td.textContent = text;
      tr.appendChild(td);
    });
    body.appendChild(tr);
  });
  const count = document.getElementById("regionCount");
  count.textContent = rows.length + (rows.length === 1 ? " division shown" : " divisions shown");
}

function regionsCsv() {
  const head = "Division,Capital,Region,Population,Area km2,GRDP per capita (KRW)";
  const lines = visibleDivisions().map((d) =>
    [d.division, d.capital, d.region, d.population, d.area, d.grdp].join(","),
  );
  return head + "\n" + lines.join("\n") + "\n";
}

function setupRegions() {
  renderRegions();
  document.getElementById("regionSearch").addEventListener("input", (e) => {
    query = e.target.value.trim().toLowerCase();
    renderRegions();
  });
  document.querySelectorAll("#regionTable [data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.sort;
      if (sortKey === key) sortDir = -sortDir;
      else {
        sortKey = key;
        sortDir = 1;
      }
      document.querySelectorAll("#regionTable [data-sort]").forEach((b) => {
        b.textContent = b.textContent.replace(/ [▲▼]$/, "");
      });
      btn.textContent = btn.textContent + (sortDir === 1 ? " ▲" : " ▼");
      renderRegions();
    });
  });
  document.getElementById("regionReset").addEventListener("click", () => {
    query = "";
    sortKey = null;
    sortDir = 1;
    document.getElementById("regionSearch").value = "";
    document.querySelectorAll("#regionTable [data-sort]").forEach((b) => {
      b.textContent = b.textContent.replace(/ [▲▼]$/, "");
    });
    renderRegions();
  });
  document.getElementById("regionCsv").addEventListener("click", () => {
    const blob = new Blob([regionsCsv()], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "korea-divisions-2025-census.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

// ---------- Boot ----------

// Public read hook used by the entry's own verification: the regions
// table as CSV text, exactly what the Download CSV button saves.
window.KSTATS = { regionsCsv, visibleDivisions };

document.getElementById("yearSelect").addEventListener("change", (e) => {
  applyYear(Number(e.target.value));
});

setupTabs();
setupRegions();
applyYear(2024);
window.addEventListener("resize", drawAllCharts);
