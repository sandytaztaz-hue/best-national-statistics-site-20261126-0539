/* Korea in Numbers — every figure on this site, with its year and source.
   No figure here is invented: each one comes from the brief's verified list.
   A series with no value for a picked year falls back to its nearest
   published year, and the page labels it as such. */
'use strict';

var KOREA_DATA = {
  // Total fertility rate, children per woman, 2013-2025 (Statistics Korea).
  fertility: {
    2013: 1.19, 2014: 1.21, 2015: 1.24, 2016: 1.17, 2017: 1.05,
    2018: 0.98, 2019: 0.92, 2020: 0.84, 2021: 0.81, 2022: 0.78,
    2023: 0.72, 2024: 0.75, 2025: 0.80
  },
  // Births (Statistics Korea). Deaths published for 2024 only.
  births: { 2023: 230028, 2024: 238343, 2025: 254341 },
  deaths: { 2024: 358356 },
  naturalChange2024: -120013,
  birthsJanAug2026: { value: 193783, change: '+14.5%' },
  monthlyFertilityAug2026: 0.87,
  monthsBirthsUp: 26,
  // Headline indicators, 2024 (IMF WEO Oct 2026 unless noted).
  population2024: '51.75M',
  census2025: 51817499,
  population2025: '51.82M',
  gdp2024: '$1,881bn',
  growth2024: '+2.2%',
  inflation2024: '2.3%',
  unemployment2024: '2.8%',
  lifeExpectancy2024: '83.53 yrs',
  exports2024: '$683.8bn',
  // Trade (Ministry of Trade, Industry and Energy).
  chips2024: 141.9,
  chips2025: 173.5,
  chipsShare2024: '20.8%',
  totalExports2024: 683.8,
  // Population projection (Statistics Korea, Dec 2023).
  population2072: '36.22M',
  shrink50y: 'about 43%',
  // Regions: 2025 Census, 1 Nov 2025 (Statistics Korea). Population order.
  regions: [
    { name: 'Gyeonggi', capital: 'Suwon', region: 'Capital Area', pop: 13967870, area: 10208, grdp: 47000000 },
    { name: 'Seoul', capital: 'Seoul', region: 'Capital Area', pop: 9315066, area: 605, grdp: 61220000 },
    { name: 'South Gyeongsang', capital: 'Changwon', region: 'Yeongnam', pop: 3252634, area: 10544, grdp: 46550000 },
    { name: 'Busan', capital: 'Busan', region: 'Yeongnam', pop: 3235362, area: 772, grdp: 37080000 },
    { name: 'Jeonnam–Gwangju', capital: 'Gwangju', region: 'Honam', pop: 3210448, area: 12865, grdp: 49440000 },
    { name: 'Incheon', capital: 'Incheon', region: 'Capital Area', pop: 3093590, area: 1070, grdp: 41190000 },
    { name: 'North Gyeongsang', capital: 'Andong', region: 'Yeongnam', pop: 2567565, area: 18428, grdp: 52300000 },
    { name: 'Daegu', capital: 'Daegu', region: 'Yeongnam', pop: 2363643, area: 1500, grdp: 31370000 },
    { name: 'South Chungcheong', capital: 'Hongseong', region: 'Chungcheong', pop: 2249201, area: 8248, grdp: 67760000 },
    { name: 'Jeonbuk', capital: 'Jeonju', region: 'Honam', pop: 1752029, area: 8078, grdp: 37980000 },
    { name: 'North Chungcheong', capital: 'Cheongju', region: 'Chungcheong', pop: 1656520, area: 7407, grdp: 56330000 },
    { name: 'Gangwon', capital: 'Chuncheon', region: 'Gangwon', pop: 1518938, area: 16831, grdp: 42560000 },
    { name: 'Daejeon', capital: 'Daejeon', region: 'Chungcheong', pop: 1469299, area: 540, grdp: 38220000 },
    { name: 'Ulsan', capital: 'Ulsan', region: 'Yeongnam', pop: 1103509, area: 1063, grdp: 85190000 },
    { name: 'Jeju', capital: 'Jeju City', region: 'Jeju', pop: 669354, area: 1850, grdp: 39910000 },
    { name: 'Sejong', capital: 'Sejong', region: 'Chungcheong', pop: 392471, area: 465, grdp: 44610000 }
  ]
};

/* Nearest published year in a series: the picked year when present, else
   the closest year that has a value (earlier year wins a tie). */
function nearestYear(series, year) {
  var years = Object.keys(series).map(Number).sort(function (a, b) { return a - b; });
  var best = years[0];
  var bestGap = Math.abs(year - best);
  years.forEach(function (y) {
    var gap = Math.abs(year - y);
    if (gap < bestGap) { best = y; bestGap = gap; }
  });
  return best;
}

function formatNumber(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
