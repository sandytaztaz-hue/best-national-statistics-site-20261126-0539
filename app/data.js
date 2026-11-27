// Korea in Numbers — data module.
// Every figure here is a published figure named in the entry brief, with
// its source and year. Nothing is invented. Where a series has no figure
// for a picked reference year, the nearest published year is shown and
// labelled as such by main.js.

export const YEARS = [2021, 2022, 2023, 2024, 2025];

// Total fertility rate, children per woman, 2013-2025 (Statistics Korea).
export const FERTILITY_SERIES = [
  { year: 2013, value: 1.19 },
  { year: 2014, value: 1.21 },
  { year: 2015, value: 1.24 },
  { year: 2016, value: 1.17 },
  { year: 2017, value: 1.05 },
  { year: 2018, value: 0.98 },
  { year: 2019, value: 0.92 },
  { year: 2020, value: 0.84 },
  { year: 2021, value: 0.81 },
  { year: 2022, value: 0.78 },
  { year: 2023, value: 0.72 },
  { year: 2024, value: 0.75 },
  { year: 2025, value: 0.80 },
];

// Births by year (Statistics Korea).
export const BIRTHS_BY_YEAR = {
  2023: 230028,
  2024: 238343,
  2025: 254341,
};

// Deaths in 2024 (Statistics Korea). Natural change 2024 = -120013.
export const DEATHS_2024 = 358356;
export const NATURAL_CHANGE_2024 = -120013;

// Semiconductor exports, $bn (Ministry of Trade, Industry and Energy).
export const CHIP_EXPORTS = [
  { year: 2024, value: 141.9 },
  { year: 2025, value: 173.5 },
];

// Overview KPI values by reference year. A value whose `nearest` flag is
// set is the nearest published year for that reference year, and main.js
// labels it as such under the figure.
export const KPI_BY_YEAR = {
  2021: {
    population: { value: "51.75M", note: "2024 · nearest published year · Statistics Korea" },
    gdp: { value: "$1,881bn", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    growth: { value: "+2.2%", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    inflation: { value: "2.3%", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    unemployment: { value: "2.8%", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    fertility: { value: "0.81", note: "2021 · Statistics Korea" },
    life: { value: "83.53 yrs", note: "2024 · nearest published year · 5th highest in the world" },
    exports: { value: "$683.8bn", note: "2024 · nearest published year · all-time record" },
    births: { value: "230,028", note: "2023 · nearest published year — Statistics Korea" },
  },
  2022: {
    population: { value: "51.75M", note: "2024 · nearest published year · Statistics Korea" },
    gdp: { value: "$1,881bn", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    growth: { value: "+2.2%", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    inflation: { value: "2.3%", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    unemployment: { value: "2.8%", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    fertility: { value: "0.78", note: "2022 · Statistics Korea" },
    life: { value: "83.53 yrs", note: "2024 · nearest published year · 5th highest in the world" },
    exports: { value: "$683.8bn", note: "2024 · nearest published year · all-time record" },
    births: { value: "230,028", note: "2023 · nearest published year — Statistics Korea" },
  },
  2023: {
    population: { value: "51.75M", note: "2024 · nearest published year · Statistics Korea" },
    gdp: { value: "$1,881bn", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    growth: { value: "+2.2%", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    inflation: { value: "2.3%", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    unemployment: { value: "2.8%", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    fertility: { value: "0.72", note: "2023 · Statistics Korea — world's lowest that year" },
    life: { value: "83.53 yrs", note: "2024 · nearest published year · 5th highest in the world" },
    exports: { value: "$683.8bn", note: "2024 · nearest published year · all-time record" },
    births: { value: "230,028", note: "2023 · Statistics Korea" },
  },
  2024: {
    population: { value: "51.75M", note: "2024 · Statistics Korea" },
    gdp: { value: "$1,881bn", note: "2024 · IMF WEO Oct 2026" },
    growth: { value: "+2.2%", note: "2024 · IMF WEO Oct 2026" },
    inflation: { value: "2.3%", note: "2024 · IMF WEO Oct 2026" },
    unemployment: { value: "2.8%", note: "2024 · IMF WEO Oct 2026" },
    fertility: { value: "0.75", note: "2024 · Statistics Korea" },
    life: { value: "83.53 yrs", note: "2024 · 5th highest in the world" },
    exports: { value: "$683.8bn", note: "2024 · all-time record" },
    births: { value: "238,343", note: "2023: 230,028 · 2025: 254,341 — Statistics Korea" },
  },
  2025: {
    population: { value: "51.82M", note: "2025 · 2025 Census: 51,817,499 · Statistics Korea" },
    gdp: { value: "$1,881bn", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    growth: { value: "+2.2%", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    inflation: { value: "2.3%", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    unemployment: { value: "2.8%", note: "2024 · nearest published year · IMF WEO Oct 2026" },
    fertility: { value: "0.80", note: "2025 · Statistics Korea" },
    life: { value: "83.53 yrs", note: "2024 · nearest published year · 5th highest in the world" },
    exports: { value: "$683.8bn", note: "2024 · nearest published year · all-time record" },
    births: { value: "254,341", note: "2025 · Statistics Korea" },
  },
};

// Fertility by region, 2023, children per woman (Statistics Korea).
export const REGION_FERTILITY_2023 = [
  { region: "Seoul", value: 0.55 },
  { region: "Busan", value: 0.66 },
  { region: "Jeonnam", value: 0.97 },
  { region: "Sejong", value: 0.97 },
];

// 2024 headline rates, percent (IMF World Economic Outlook, Oct 2026).
export const RATES_2024 = [
  { label: "GDP growth", value: 2.2 },
  { label: "Inflation", value: 2.3 },
  { label: "Unemployment", value: 2.8 },
];

// Divisions, 2025 Census 1 Nov 2025 (Statistics Korea). Census order is
// the table's default order; sorting and search in main.js never rewrite
// this array.
export const DIVISIONS = [
  { division: "Gyeonggi", capital: "Suwon", region: "Capital Area", population: 13967870, area: 10208, grdp: 47000000 },
  { division: "Seoul", capital: "Seoul", region: "Capital Area", population: 9315066, area: 605, grdp: 61220000 },
  { division: "South Gyeongsang", capital: "Changwon", region: "Yeongnam", population: 3252634, area: 10544, grdp: 46550000 },
  { division: "Busan", capital: "Busan", region: "Yeongnam", population: 3235362, area: 772, grdp: 37080000 },
  { division: "Jeonnam–Gwangju", capital: "Gwangju", region: "Honam", population: 3210448, area: 12865, grdp: 49440000 },
  { division: "Incheon", capital: "Incheon", region: "Capital Area", population: 3093590, area: 1070, grdp: 41190000 },
  { division: "North Gyeongsang", capital: "Andong", region: "Yeongnam", population: 2567565, area: 18428, grdp: 52300000 },
  { division: "Daegu", capital: "Daegu", region: "Yeongnam", population: 2363643, area: 1500, grdp: 31370000 },
  { division: "South Chungcheong", capital: "Hongseong", region: "Chungcheong", population: 2249201, area: 8248, grdp: 67760000 },
  { division: "Jeonbuk", capital: "Jeonju", region: "Honam", population: 1752029, area: 8078, grdp: 37980000 },
  { division: "North Chungcheong", capital: "Cheongju", region: "Chungcheong", population: 1656520, area: 7407, grdp: 56330000 },
  { division: "Gangwon", capital: "Chuncheon", region: "Gangwon", population: 1518938, area: 16831, grdp: 42560000 },
  { division: "Daejeon", capital: "Daejeon", region: "Chungcheong", population: 1469299, area: 540, grdp: 38220000 },
  { division: "Ulsan", capital: "Ulsan", region: "Yeongnam", population: 1103509, area: 1063, grdp: 85190000 },
  { division: "Jeju", capital: "Jeju City", region: "Jeju", population: 669354, area: 1850, grdp: 39910000 },
  { division: "Sejong", capital: "Sejong", region: "Chungcheong", population: 392471, area: 465, grdp: 44610000 },
];

export function formatInt(n) {
  return n.toLocaleString("en-US");
}

export function formatWon(n) {
  return "₩" + n.toLocaleString("en-US");
}
