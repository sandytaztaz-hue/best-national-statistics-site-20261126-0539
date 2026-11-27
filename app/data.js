// data.js — every figure on the K-STATS site, with its source and year.
// All figures come from the verified list in the build brief; nothing here
// is invented. Plain classic script: defines window.KDATA for app.js.
window.KDATA = {
  meta: {
    country: 'South Korea',
    office: 'K-STATS — Korea Statistics Office',
    title: 'Korea in Numbers — National Statistics Explorer',
    tagline: '51.8 million people, 0.72 children per woman, $142 billion of chips — a country shrinking and speeding up at the same time.',
    updated: 'Figures as published; years shown with each figure.'
  },
  // One consistent IMF series (World Economic Outlook, Oct 2026) for 2021-2025.
  years: {
    2021: { gdpBn: 1944, growth: 4.7, inflation: 2.5, unemployment: 3.7, tfr: 0.81, births: null },
    2022: { gdpBn: 1803, growth: 2.9, inflation: 5.1, unemployment: 2.9, tfr: 0.78, births: null },
    2023: { gdpBn: 1844, growth: 1.5, inflation: 3.6, unemployment: 2.7, tfr: 0.72, births: 230028 },
    2024: { gdpBn: 1881, growth: 2.2, inflation: 2.3, unemployment: 2.8, tfr: 0.75, births: 238343 },
    2025: { gdpBn: 1882, growth: 1.1, inflation: 2.1, unemployment: 2.8, tfr: 0.80, births: 254341 }
  },
  yearLabels: {
    gdpBn: 'GDP, $bn — IMF World Economic Outlook, Oct 2026',
    growth: 'Real GDP growth — IMF World Economic Outlook, Oct 2026',
    inflation: 'Inflation, average consumer prices — IMF World Economic Outlook, Oct 2026',
    unemployment: 'Unemployment rate — IMF World Economic Outlook, Oct 2026',
    tfr: 'Total fertility rate — Statistics Korea',
    births: 'Live births — Statistics Korea'
  },
  overviewKpis: [
    { id: 'pop', label: 'Population', value: '51.75 million', note: '2024 · Statistics Korea' },
    { id: 'gdp', label: 'GDP', value: '$1,881 bn', note: '2024 · IMF WEO, Oct 2026', yearKey: 'gdpBn' },
    { id: 'growth', label: 'GDP growth', value: '2.2%', note: '2024 · IMF WEO, Oct 2026', yearKey: 'growth' },
    { id: 'infl', label: 'Inflation', value: '2.3%', note: '2024 · IMF WEO, Oct 2026', yearKey: 'inflation' },
    { id: 'unemp', label: 'Unemployment', value: '2.8%', note: '2024 · IMF WEO, Oct 2026', yearKey: 'unemployment' },
    { id: 'tfr', label: 'Fertility rate', value: '0.75', note: '2024 · Statistics Korea', yearKey: 'tfr' },
    { id: 'life', label: 'Life expectancy', value: '83.53 years', note: '2024 · 5th highest in the world' },
    { id: 'exports', label: 'Exports', value: '$683.8 bn', note: '2024 · all-time record' }
  ],
  hooks: [
    { k: 'Fertility is rising again', v: 'TFR 0.72 in 2023 → 0.80 in 2025, the first rise in years. Births rose 26 straight months to Aug 2026.' },
    { k: 'A shrinking nation', v: 'Population 51.8 million today, projected 36.22 million by 2072 — Statistics Korea, Dec 2023.' },
    { k: 'The chip machine', v: 'Semiconductors are 20.8% of all exports — $141.9bn in 2024, up 43.9% year on year.' }
  ],
  releases: [
    { text: 'Births Jan–Aug 2026: 193,783, +14.5% year on year', src: 'Ministry of Data and Statistics, 28 Oct 2026' },
    { text: 'Total fertility rate 2025: 0.80, births 254,341', src: 'Statistics Korea' },
    { text: 'Exports 2024: $683.8bn, all-time record', src: 'Ministry of Trade, Industry and Energy, 1 Jan 2025' },
    { text: 'OECD Economic Surveys: Korea 2026', src: 'OECD, July 2026' },
    { text: '2025 Census: 51,817,499 residents, 1 Nov 2025', src: 'Statistics Korea' }
  ],
  // Total fertility rate, children per woman, Statistics Korea.
  tfrSeries: [
    { y: 2013, v: 1.19 }, { y: 2014, v: 1.21 }, { y: 2015, v: 1.24 }, { y: 2016, v: 1.17 },
    { y: 2017, v: 1.05 }, { y: 2018, v: 0.98 }, { y: 2019, v: 0.92 }, { y: 2020, v: 0.84 },
    { y: 2021, v: 0.81 }, { y: 2022, v: 0.78 }, { y: 2023, v: 0.72 }, { y: 2024, v: 0.75 },
    { y: 2025, v: 0.80 }
  ],
  populationFacts: [
    { k: 'Born in 2024', v: '238,343', s: 'Statistics Korea' },
    { k: 'Died in 2024', v: '358,356', s: 'Statistics Korea' },
    { k: 'Natural change 2024', v: '−120,013', s: 'Statistics Korea' },
    { k: 'Under-15 share', v: '10.2%', s: '2025 · Statistics Korea' },
    { k: 'Aged 65+ share', v: '20.3%', s: '2025 · Statistics Korea' },
    { k: 'Median age', v: '46.2 years', s: '2026 · UN World Population Prospects 2024' },
    { k: 'Urban share', v: '81.2%', s: '2025 · Statistics Korea' },
    { k: 'Seoul Capital Area', v: '50.9% of all people', s: '2025 Census' },
    { k: 'Schools closed since 1980', v: '4,008', s: 'Korea Times' },
    { k: 'Projected population 2072', v: '36.22 million', s: 'Statistics Korea, Dec 2023' }
  ],
  ageingFacts: [
    { k: '65+ share in 2000', v: '7.1%', s: 'Statistics Korea' },
    { k: '65+ share in 2025', v: '20.3%', s: 'Statistics Korea' },
    { k: 'At 2023 fertility, population shrinks ~43% in 50 years', v: '−43%', s: 'Statistics Korea projection' },
    { k: 'Elementary schools with no first graders, 2024', v: '157', s: 'Korea Times' },
    { k: 'Only 6% of babies born out of wedlock', v: '6%', s: 'Statistics Korea' },
    { k: 'Lowest regional TFR, Seoul 2023', v: '0.55', s: 'Statistics Korea' },
    { k: 'Highest regional TFR, Jeonnam and Sejong 2023', v: '0.97', s: 'Statistics Korea' }
  ],
  economyFacts: [
    { k: 'GDP per capita', v: '$36,343', s: '2024 · IMF WEO, Oct 2026' },
    { k: 'GDP per capita, PPP', v: '$63,198', s: '2024 · IMF WEO, Oct 2026' },
    { k: 'Government debt', v: '55.2% of GDP', s: '2024 · IMF' },
    { k: 'R&D spending', v: '5.21% of GDP', s: '2022 · world #2 after Israel' },
    { k: 'Hours worked', v: '1,865 / year', s: 'OECD average 1,741' },
    { k: 'GDP per capita above Japan ($32,859) and Taiwan ($33,234)', v: 'Yes — 2024', s: 'IMF' }
  ],
  labourFacts: [
    { k: 'Employed', v: '28.76 million', s: '2024 · Korean government' },
    { k: 'Employment rate', v: '63.3%', s: '2024' },
    { k: 'Participation rate (15+)', v: '64.5%', s: 'OECD 2026 · OECD average 61.0%' },
    { k: 'Youth unemployment (15–24)', v: '6.4%', s: 'OECD 2026 · OECD average 11.1%' },
    { k: 'Women in parliament', v: '20.0%', s: 'OECD average 33.3%' }
  ],
  // 2025 Census, 1 Nov 2025. Population / capital / region / area km2 / GRDP per capita KRW.
  regions: [
    { name: 'Gyeonggi', pop: 13967870, capital: 'Suwon', region: 'Capital Area', area: 10208, grdp: 47000000 },
    { name: 'Seoul', pop: 9315066, capital: 'Seoul', region: 'Capital Area', area: 605, grdp: 61220000 },
    { name: 'South Gyeongsang', pop: 3252634, capital: 'Changwon', region: 'Yeongnam', area: 10544, grdp: 46550000 },
    { name: 'Busan', pop: 3235362, capital: 'Busan', region: 'Yeongnam', area: 772, grdp: 37080000 },
    { name: 'Jeonnam-Gwangju', pop: 3210448, capital: 'Gwangju', region: 'Honam', area: 12865, grdp: 49440000 },
    { name: 'Incheon', pop: 3093590, capital: 'Incheon', region: 'Capital Area', area: 1070, grdp: 41190000 },
    { name: 'North Gyeongsang', pop: 2567565, capital: 'Andong', region: 'Yeongnam', area: 18428, grdp: 52300000 },
    { name: 'Daegu', pop: 2363643, capital: 'Daegu', region: 'Yeongnam', area: 1500, grdp: 31370000 },
    { name: 'South Chungcheong', pop: 2249201, capital: 'Hongseong', region: 'Chungcheong', area: 8248, grdp: 67760000 },
    { name: 'Jeonbuk', pop: 1752029, capital: 'Jeonju', region: 'Honam', area: 8078, grdp: 37980000 },
    { name: 'North Chungcheong', pop: 1656520, capital: 'Cheongju', region: 'Chungcheong', area: 7407, grdp: 56330000 },
    { name: 'Gangwon', pop: 1518938, capital: 'Chuncheon', region: 'Gangwon', area: 16831, grdp: 42560000 },
    { name: 'Daejeon', pop: 1469299, capital: 'Daejeon', region: 'Chungcheong', area: 540, grdp: 38220000 },
    { name: 'Ulsan', pop: 1103509, capital: 'Ulsan', region: 'Yeongnam', area: 1063, grdp: 85190000 },
    { name: 'Jeju', pop: 669354, capital: 'Jeju City', region: 'Jeju', area: 1850, grdp: 39910000 },
    { name: 'Sejong', pop: 392471, capital: 'Sejong', region: 'Chungcheong', area: 465, grdp: 44610000 }
  ],
  regionGroups: [
    { name: 'Capital Area', pop: 26376526, share: '50.9%', area: 11883 },
    { name: 'Yeongnam', pop: 12522713, share: '24.2%', area: 32306 },
    { name: 'Chungcheong', pop: 5767491, share: '11.1%', area: 16660 },
    { name: 'Honam', pop: 4962477, share: '9.6%', area: 20943 },
    { name: 'Gangwon', pop: 1518938, share: '2.9%', area: 16831 },
    { name: 'Jeju', pop: 669354, share: '1.3%', area: 1850 }
  ],
  regionNotes: [
    'Ulsan has the highest GRDP per capita of any division (₩85,190,000). Sejong has the fewest people (392,471).',
    'Seoul density 15,391.7/km² vs Gangwon 90.2/km². 11 of 16 divisions lost people since 2020; growers: Sejong +10.9%, Incheon +5.0%, Gyeonggi +3.4%, South Chungcheong +3.3%, North Chungcheong +1.5%; Busan fell most, −3.4%.',
    'Gwangju + South Jeolla merged 1 July 2026 into Jeonnam-Gwangju (16 divisions, was 17). UNESCO World Heritage properties: 17.'
  ],
  // Note: the 2024 semiconductor figure is quoted two ways in the sources —
  // $141.9bn (20.8% of exports) in the trade release and $142.1bn in the
  // 2023–2025 series; the chart uses the series, the KPI card the release.
  tradeKpis: [
    { k: 'Exports', v: '$683.8 bn', s: '2024 · all-time record (prev. high $683.6bn, 2022)' },
    { k: 'Imports', v: '$631.77 bn', s: '2024 · Korea Customs Service' },
    { k: 'Trade surplus', v: '~$52.0 bn', s: '2024 · total goods trade $1,315.38bn' },
    { k: 'Semiconductors', v: '$141.9 bn', s: '2024 · 20.8% of all exports, +43.9% YoY' },
    { k: 'ICT exports', v: '$235.05 bn', s: '2024 · 34.4% of total exports' }
  ],
  chipSeries: [
    { y: 2023, v: 99.7 }, { y: 2024, v: 142.1 }, { y: 2025, v: 173.5 }
  ],
  destinations: [
    { name: 'China', value: 133.0, change: '+6.6%' },
    { name: 'United States', value: 127.8, change: '+10.5% — 7th straight record year' },
    { name: 'ASEAN', value: 114.0, change: '+4.5%' }
  ],
  techFacts: [
    { k: 'R&D spending', v: '5.21% of GDP', s: '2022 · 2nd in the world after Israel · OECD average 2.7%' },
    { k: 'R&D total, 2022', v: '₩112.64 trillion ($85.46bn)', s: 'Ministry of Science and ICT' },
    { k: 'Private sector share of R&D', v: '79.4%', s: '2022 · government 23.4%' },
    { k: 'Tertiary attainment (ages 25–64)', v: '56.2%', s: 'OECD average 41.8% · highest in the OECD' },
    { k: 'PISA maths', v: '527', s: 'OECD average 472' },
    { k: 'PISA science', v: '528', s: 'OECD average 485' },
    { k: 'Internet users', v: '97.9%', s: '2024' },
    { k: 'Semiconductors ≈ 20% of global production capacity', v: '~20%', s: 'Ministry of Trade, Industry and Energy' }
  ],
  lifeFacts: [
    { k: 'Life expectancy', v: '83.53 years', s: '2024 · 5th highest in the world (2008: 79.10)' },
    { k: 'Human Development Index', v: '0.937', s: '2023 · UNDP · 20th, very high' },
    { k: 'Hospital beds', v: '12.6 per 1,000 people', s: 'Highest in the OECD' },
    { k: 'Private education spending', v: '₩30 trillion', s: '2024 · all-time high · 8 in 10 students' },
    { k: 'Education spending', v: '5.2% of GDP', s: '2021 · OECD average 4.9%' },
    { k: 'Private tutoring, average per child', v: '₩332,000 / month', s: '2024 · Statistics Korea' }
  ],
  hardTruth: {
    k: 'Suicide rate — the hard truth',
    v: '24.8 per 100,000',
    s: 'Highest in the OECD · OECD average 10.7 · Statistics Korea / OECD'
  },
  sources: [
    'Statistics Korea',
    'IMF World Economic Outlook, Oct 2026',
    'OECD Economic Surveys: Korea 2026',
    'Ministry of Trade, Industry and Energy',
    'UNDP Human Development Report 2023/24',
    'World Bank WDI'
  ]
};
