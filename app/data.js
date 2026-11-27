// data.js — every figure on the K-STATS site, from the verified brief only.
// Sources are plain text (never links): no network request is ever made.
// One consistent series per indicator; years are shown with each figure.

const KDATA = {
  meta: {
    country: 'South Korea',
    office: 'K-STATS — Korea Statistics Office',
    title: 'Korea in Numbers — National Statistics Explorer',
    tagline: '51.8 million people, 0.72 children per woman, $142 billion of chips — a country shrinking and speeding up at the same time.',
    censusNote: '2025 census, 1 Nov 2025: 51,817,499 residents.',
  },

  // Years the selector offers; 2024 is the default.
  years: [2021, 2022, 2023, 2024, 2025],

  // IMF World Economic Outlook, Oct 2026 — one consistent series.
  gdpBn: { 2021: 1944, 2022: 1803, 2023: 1844, 2024: 1881, 2025: 1882 },
  gdpGrowth: { 2021: 4.7, 2022: 2.9, 2023: 1.5, 2024: 2.2, 2025: 1.1 },
  gdpPerCapita: { value: 36343, year: 2024, note: 'Above Japan $32,859 and Taiwan $33,234 (IMF). Korean government estimate $36,024.' },
  gdpPppPerCapita: { value: 63198, year: 2024 },
  govDebt: { value: 55.2, year: 2024, unit: '% of GDP' },

  // Inflation, average consumer prices — IMF WEO Oct 2026.
  inflation: { 2021: 2.5, 2022: 5.1, 2023: 3.6, 2024: 2.3, 2025: 2.1 },
  // Unemployment — IMF WEO Oct 2026 + Korean government.
  unemployment: { 2021: 3.7, 2022: 2.9, 2023: 2.7, 2024: 2.8, 2025: 2.8 },
  employed: { value: 28.76, unit: 'million', year: 2024 },
  employmentRate: { value: 63.3, unit: '%', year: 2024 },
  youthUnemployment: { value: 6.4, unit: '%', ages: '15–24', year: 2026, source: 'OECD 2026', oecdAvg: 11.1 },
  participationRate: { value: 64.5, unit: '%', ages: '15+', year: 2026, source: 'OECD 2026', oecdAvg: 61.0 },

  // Population — Statistics Korea.
  population: { value: 51.75, unit: 'million', year: 2024 },
  populationCensus2025: { value: 51817499, label: '51,817,499', year: 2025 },
  populationCensus2020: { value: 51829136, label: '51,829,136', year: 2020 },
  density: { value: 532, unit: 'per km²', year: 2024, source: 'World Bank' },
  urbanShare: { value: 81.2, unit: '%', year: 2025 },
  foreignResidents: { value: 2.46, unit: 'million', year: 2023, note: 'Nov 2023, about 5% of residents' },

  // Fertility — Statistics Korea. TFR 2013–2025.
  tfr: {
    2013: 1.19, 2014: 1.21, 2015: 1.24, 2016: 1.17, 2017: 1.05, 2018: 0.98,
    2019: 0.92, 2020: 0.84, 2021: 0.81, 2022: 0.78, 2023: 0.72, 2024: 0.75, 2025: 0.80,
  },
  tfrLow: { value: 0.72, year: 2023, note: "world's lowest that year" },
  replacementLevel: 2.1,
  tfrRegions: [
    { region: 'Seoul', value: 0.55, note: 'lowest region, 2023' },
    { region: 'Busan', value: 0.66, note: '2023' },
    { region: 'Jeonnam and Sejong', value: 0.97, note: 'highest, 2023' },
  ],
  birthsByYear: { 2023: 230028, 2024: 238343, 2025: 254341 }, // 2024 births 238,343: births minus deaths 358,356 gives the −120,013 natural change exactly.
  births2024: 238343,
  deaths2024: 358356,
  naturalChange2024: -120013,
  birthsJanAug2026: { value: 193783, change: '+14.5%', note: 'year on year, most for the period since 2019' },
  birthsAug2026: { value: 23703, change: '+13%' },
  monthlyFertilityAug2026: 0.87,
  birthsUpMonths: 26,
  outOfWedlock: 6,

  // Ageing and projection.
  under15: { value: 10.2, unit: '%', year: 2025 },
  age65plus: { value: 20.3, unit: '%', year: 2025, note: '65+ share rose from 7.1% in 2000' },
  medianAge: { value: 46.2, unit: 'years', year: 2026, source: 'UN World Population Prospects 2024' },
  projection2072: { value: 36.22, unit: 'million', year: 2072, source: 'Statistics Korea, Dec 2023' },
  shrinkAt2023Fertility: 'about 43% in 50 years',
  schoolsClosed: { value: 4008, since: 1980, source: 'Korea Times' },
  schoolsNoFirstGraders: { value: 157, year: 2024, note: 'elementary schools opened the 2024 school year with no first graders' },
  seoulCapitalAreaShare: { value: 50.9, unit: '%', note: 'of all people live in the Seoul Capital Area' },

  // R&D, education, work — OECD Economic Surveys: Korea 2026, July 2026.
  rdShare: { value: 5.21, unit: '% of GDP', year: 2022, rank: 'world #2 after Israel' },
  rdShareOecd: { value: 5.1, unit: '% of GDP', source: 'OECD Economic Surveys: Korea 2026' },
  rdSpend: { krw: '₩112.64 trillion', usd: '$85.46bn', year: 2022 },
  rdPrivate: { value: 79.4, unit: '%', note: 'private sector share of R&D, 2022' },
  rdGovernment: { value: 23.4, unit: '%', note: 'government share of R&D, 2022' },
  tertiaryAttainment: { value: 56.2, unit: '%', ages: '25–64', oecdAvg: 41.8, note: 'highest in the OECD' },
  hoursWorked: { value: 1865, unit: 'hours/year', oecdAvg: 1741 },
  pisaMaths: { value: 527, oecdAvg: 472 },
  pisaScience: { value: 528, oecdAvg: 485 },
  internetUsers: { value: 97.9, unit: '%', year: 2024 },
  educationSpend: { value: 5.2, unit: '% of GDP', year: 2021, oecdAvg: 4.9 },
  womenParliament: { value: 20.0, unit: '%', oecdAvg: 33.3 },

  // Trade — Ministry of Trade, Industry and Energy + Korea Customs Service.
  exports2024: { value: 683.8, unit: '$bn', note: 'all-time record; previous high $683.6bn in 2022' },
  imports2024: { value: 631.77, unit: '$bn' },
  surplus2024: { value: 52.0, unit: '$bn', note: 'approximate' },
  totalTrade2024: { value: 1315.38, unit: '$bn' },
  semiconductorExports: { 2023: 99.7, 2024: 142.1, 2025: 173.5 },
  semiconductor2024: { value: 141.9, unit: '$bn', share: 20.8, change: '+43.9%', note: 'previous record $129.2bn in 2022' },
  ictExports2024: { value: 235.05, unit: '$bn', share: 34.4 },
  destinations2024: [
    { name: 'China', value: 133.0, change: '+6.6%' },
    { name: 'United States', value: 127.8, change: '+10.5%', note: '7th straight record year' },
    { name: 'ASEAN', value: 114.0, change: '+4.5%' },
  ],
  keyItemsGrew: '8 of 15 key export items grew in 2024',
  chipCapacityShare: 'about 20% of global semiconductor production capacity',

  // Health and learning.
  lifeExpectancy: { value: 83.53, unit: 'years', year: 2024, rank: '5th highest in the world', value2008: 79.10 },
  hdi: { value: 0.937, year: 2023, rank: '20th, very high', source: 'UNDP Human Development Report 2023/24' },
  hospitalBeds: { value: 12.6, unit: 'per 1,000 people', note: 'highest in the OECD' },
  suicideRate: { value: 24.8, unit: 'per 100,000', note: 'highest in the OECD', oecdAvg: 10.7 },
  privateEduSpend: { krw: '₩30 trillion', usd: 'about $22.6bn', year: 2024, note: 'all-time high' },
  privateEduShare: '8 in 10 students receive private education',
  privateEduMonthly: { perStudent: '₩590,000/month', perChild: '₩332,000/month', year: 2024 },

  // Latest releases — real, dated.
  releases: [
    { title: 'Births Jan–Aug 2026: 193,783, +14.5% year on year', source: 'Ministry of Data and Statistics', date: '28 Oct 2026' },
    { title: 'Total fertility rate 2025: 0.80, births 254,341', source: 'Statistics Korea', date: '2025' },
    { title: 'Exports 2024: $683.8bn, all-time record', source: 'Ministry of Trade, Industry and Energy', date: '1 Jan 2025' },
    { title: 'OECD Economic Surveys: Korea 2026', source: 'OECD', date: 'July 2026' },
    { title: '2025 Census: 51,817,499 residents, 1 Nov 2025', source: 'Statistics Korea', date: '1 Nov 2025' },
  ],

  // Regions — 2025 census, 1 Nov 2025. One source for the whole table.
  // population / capital / region / area km² / GRDP per capita KRW.
  regions: [
    { name: 'Gyeonggi', pop: 13967870, capital: 'Suwon', region: 'Capital Area', area: 10208, grdpPc: 47000000 },
    { name: 'Seoul', pop: 9315066, capital: 'Seoul', region: 'Capital Area', area: 605, grdpPc: 61220000 },
    { name: 'South Gyeongsang', pop: 3252634, capital: 'Changwon', region: 'Yeongnam', area: 10544, grdpPc: 46550000 },
    { name: 'Busan', pop: 3235362, capital: 'Busan', region: 'Yeongnam', area: 772, grdpPc: 37080000 },
    { name: 'Jeonnam-Gwangju', pop: 3210448, capital: 'Gwangju', region: 'Honam', area: 12865, grdpPc: 49440000 },
    { name: 'Incheon', pop: 3093590, capital: 'Incheon', region: 'Capital Area', area: 1070, grdpPc: 41190000 },
    { name: 'North Gyeongsang', pop: 2567565, capital: 'Andong', region: 'Yeongnam', area: 18428, grdpPc: 52300000 },
    { name: 'Daegu', pop: 2363643, capital: 'Daegu', region: 'Yeongnam', area: 1500, grdpPc: 31370000 },
    { name: 'South Chungcheong', pop: 2249201, capital: 'Hongseong', region: 'Chungcheong', area: 8248, grdpPc: 67760000 },
    { name: 'Jeonbuk', pop: 1752029, capital: 'Jeonju', region: 'Honam', area: 8078, grdpPc: 37980000 },
    { name: 'North Chungcheong', pop: 1656520, capital: 'Cheongju', region: 'Chungcheong', area: 7407, grdpPc: 56330000 },
    { name: 'Gangwon', pop: 1518938, capital: 'Chuncheon', region: 'Gangwon', area: 16831, grdpPc: 42560000 },
    { name: 'Daejeon', pop: 1469299, capital: 'Daejeon', region: 'Chungcheong', area: 540, grdpPc: 38220000 },
    { name: 'Ulsan', pop: 1103509, capital: 'Ulsan', region: 'Yeongnam', area: 1063, grdpPc: 85190000 },
    { name: 'Jeju', pop: 669354, capital: 'Jeju City', region: 'Jeju', area: 1850, grdpPc: 39910000 },
    { name: 'Sejong', pop: 392471, capital: 'Sejong', region: 'Chungcheong', area: 465, grdpPc: 44610000 },
  ],
  regionNotes: {
    ulsan: 'Ulsan has the highest GRDP per capita of any division.',
    sejong: 'Sejong has the fewest people of any division.',
    seoulDensity: 'Seoul density 15,391.7/km² vs Gangwon 90.2/km².',
    movers: '11 of 16 divisions lost people since 2020; growers: Sejong +10.9%, Incheon +5.0%, Gyeonggi +3.4%, South Chungcheong +3.3%, North Chungcheong +1.5%; Busan fell most, −3.4%.',
    merger: 'Gwangju + South Jeolla merged 1 July 2026 into Jeonnam-Gwangju (16 divisions, was 17).',
    unesco: 'UNESCO World Heritage properties: 17.',
  },
  regionGroups: [
    { name: 'Capital Area', pop: 26376526, share: 50.9, area: 11883 },
    { name: 'Yeongnam', pop: 12522713, share: 24.2, area: 32306 },
    { name: 'Chungcheong', pop: 5767491, share: 11.1, area: 16660 },
    { name: 'Honam', pop: 4962477, share: 9.6, area: 20943 },
    { name: 'Gangwon', pop: 1518938, share: 2.9, area: 16831 },
    { name: 'Jeju', pop: 669354, share: 1.3, area: 1850 },
  ],

  sources: [
    'Statistics Korea',
    'IMF World Economic Outlook, Oct 2026',
    'OECD Economic Surveys: Korea 2026',
    'Ministry of Trade, Industry and Energy',
    'Korea Customs Service',
    'UNDP Human Development Report 2023/24',
    'World Bank WDI',
    'UN World Population Prospects 2024',
    'Ministry of Science and ICT',
    'Ministry of Data and Statistics',
    'Korea Times',
  ],
};
