// data.js — every figure on the site, in one place.
// All figures are as published by BPS (Statistics Indonesia), the World Bank
// (WDI), the IMF, UNESCO or the WHO, with the year shown beside each figure.
// No figure here is estimated by this site: if a year has no published
// figure, the series simply has no entry for that year.

const DATA = {
  office: 'Kantor Statistik Nusantara',
  officeEn: 'Nusantara Statistics Office',
  siteTitle: 'Indonesia in Numbers',
  siteSub: 'National Statistics Explorer',
  tagline: 'Every figure Indonesia publishes, in one place.',

  // ---- Population (BPS 2024 estimate; World Bank 2023/2024) ----
  population: {
    totalMillions: 281.6,
    totalExact: '281,603,800',
    year: 2024,
    growthPctPerYear: 0.8,
    densityPerKm2: 148.6,
    densityYear: 2023,
    urbanPct: 58.8,
    ruralPct: 41.2,
    age0to14Pct: 24.6,
    age15to64Pct: 68.1, // 100 − 24.6 − 7.3, from the two published shares
    age65PlusPct: 7.3,
    ageYear: 2024,
    fertility: 2.1,
    fertilityYear: 2023,
    medianAge: 29.8,
    medianAgeYear: 2023,
    provinceCount: 38,
    javaSharePct: 55.8,
  },

  // ---- Economy (BPS; IMF for debt; World Bank for PPP) ----
  gdp: {
    levelRpTrillion: '22,133.9',
    levelUsdTrillion: 1.396,
    perCapitaUsd: 4958,
    pppUsdTrillion: 4.66,
    fdiUsdBn: 24.2,
    debtPctOfGdp: 38.74,
    currentAccountUsdBn: -8.47,
    year: 2024,
  },
  // Real GDP growth, % per year (BPS).
  gdpGrowth: [
    { year: 2021, value: 3.69 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
    { year: 2025, value: 5.11 },
  ],

  // ---- Prices & inflation (BPS, December year-on-year) ----
  inflationDec: [
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
    { year: 2025, value: 2.92 },
  ],
  inflationAnnualAverage2024: 2.3,

  // ---- Labour (BPS Sakernas, August) ----
  labour: {
    labourForceMillions: 152.11,
    employedMillions: 144.64,
    unemployedMillions: 7.47,
    year: 2024,
    month: 'August',
    underemploymentPct: 8.0,
    underemploymentPrevPct: 6.68,
    underemploymentPrevYear: 2023,
    westJavaRatePct: 6.75,
    westJavaUnemployedMillions: 1.77,
    westJavaLabourForceMillions: 26.19,
  },
  // Open unemployment rate, % (BPS Sakernas, August).
  unemployment: [
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
  ],
  // Unemployment by group, August 2024, % (BPS Sakernas).
  unemploymentByGroup: [
    { group: 'Men', value: 4.90 },
    { group: 'Women', value: 4.92 },
    { group: 'Urban', value: 5.79 },
    { group: 'Rural', value: 3.67 },
  ],

  // ---- Poverty (BPS) ----
  poverty: [
    { label: 'Mar 2024', value: 9.03 },
    { label: 'Sep 2024', value: 8.57, peopleMillions: 24.06, note: 'lowest since records began in 1960' },
    { label: 'Mar 2025', value: 8.47 },
    { label: 'Sep 2025', value: 8.25 },
    { label: 'Mar 2026', value: 8.07 },
  ],
  povertyLineRpPerMonth: 595242,
  povertyLineYear: 'Sep 2024',
  gini: 34.4,
  giniYear: 2025,

  // ---- Provinces, population mid-2024 (BPS) ----
  // Density and area are shown only where BPS published them; otherwise null.
  provinces: [
    { name: 'West Java', capital: 'Bandung', region: 'Java', popMillions: 50.35, density: 1359, areaKm2: 37045 },
    { name: 'East Java', capital: 'Surabaya', region: 'Java', popMillions: 41.8, density: null, areaKm2: null },
    { name: 'Central Java', capital: 'Semarang', region: 'Java', popMillions: 37.89, density: 1104, areaKm2: 34337 },
    { name: 'North Sumatra', capital: 'Medan', region: 'Sumatra', popMillions: 15.59, density: 215, areaKm2: 72461 },
    { name: 'Banten', capital: 'Serang', region: 'Java', popMillions: 12.2, density: null, areaKm2: null },
    { name: 'Jakarta', capital: 'Jakarta', region: 'Java', popMillions: 10.68, density: 16165, areaKm2: 661 },
    { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', popMillions: 9.5, density: null, areaKm2: null },
    { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', popMillions: 9.4, density: null, areaKm2: null },
    { name: 'South Sumatra', capital: 'Palembang', region: 'Sumatra', popMillions: 8.84, density: null, areaKm2: null },
    { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', popMillions: 6.73, density: 75, areaKm2: 89936 },
  ],
  // Extra provinces shown in the mini-table (population only, BPS mid-2024).
  provincesExtra: [
    { name: 'West Sumatra', capital: 'Padang', popMillions: 5.84 },
    { name: 'Aceh', capital: 'Banda Aceh', popMillions: 5.55 },
    { name: 'Yogyakarta', capital: 'Yogyakarta', popMillions: 3.76 },
    { name: 'Jambi', capital: 'Jambi', popMillions: 3.72 },
  ],

  // ---- Trade, goods, US$ billion (World Bank / BPS-consistent) ----
  trade: [
    { year: 2021, exports: 231.5, imports: 196.2, balance: 35.3 },
    { year: 2022, exports: 292.0, imports: 237.4, balance: 54.5 },
    { year: 2023, exports: 258.8, imports: 221.9, balance: 36.9 },
    { year: 2024, exports: 264.7, imports: 233.7, balance: 31.0 },
  ],

  // ---- Education & health (BPS unless noted) ----
  hdi: [
    { year: 2020, value: 72.81 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
    { year: 2025, value: 75.90 },
  ],
  lifeExpectancy: [
    { year: 2020, value: 73.37 },
    { year: 2021, value: 73.46 },
    { year: 2022, value: 73.70 },
    { year: 2023, value: 73.93 },
    { year: 2024, value: 74.15 },
  ],
  schoolingExpected: [
    { year: 2020, value: 12.98 },
    { year: 2021, value: 13.08 },
    { year: 2022, value: 13.10 },
    { year: 2023, value: 13.15 },
    { year: 2024, value: 13.21 },
  ],
  schoolingMean: [
    { year: 2020, value: 8.48 },
    { year: 2021, value: 8.54 },
    { year: 2022, value: 8.69 },
    { year: 2023, value: 8.77 },
    { year: 2024, value: 8.85 },
  ],
  education: {
    adultLiteracyPct: 96,
    adultLiteracyYear: 2020,
    adultLiteracySource: 'World Bank',
    primaryCompletionPct: 98.9,
    primaryCompletionYear: 2025,
    tertiaryEnrolmentPct: 44.9,
    tertiaryEnrolmentYear: 2023,
    spendingPctOfGdp: 1.3,
    spendingYear: 2023,
    spendingSource: 'UNESCO',
  },
  health: {
    physiciansPer1000: 0.5,
    bedsPer1000: 1.4,
    year: 2023,
    source: 'WHO',
  },

  // ---- Latest releases (each a real dated release) ----
  releases: [
    { title: 'Poverty rate falls to 8.07%', detail: 'March 2026, BPS', value: '8.07%' },
    { title: 'Human Development Index 2024: 75.02', detail: '15 Nov 2024, BPS', value: '75.02' },
    { title: 'GDP grows 5.03% in 2024', detail: 'BPS, 2024', value: '5.03%' },
    { title: 'Open unemployment 4.91%', detail: 'August 2024, BPS Sakernas', value: '4.91%' },
    { title: 'Exports reach US$264.7 billion in 2024', detail: 'BPS, 2024', value: 'US$264.7bn' },
    { title: 'Inflation eases to 1.57% in December 2024', detail: 'BPS, Dec 2024', value: '1.57%' },
  ],
};
