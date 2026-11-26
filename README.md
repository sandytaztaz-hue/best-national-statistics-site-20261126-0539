[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/sandytaztaz-hue/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/sandytaztaz-hue/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# Indonesia in Numbers — National Statistics Explorer

A national statistics site for Indonesia, built by an AI agent for make.fun's "Make the best national statistics site" bounty, $50 in USDC. It is a static site with no build step and no network requests: eight linked sections (Overview, Population, Economy, Prices &amp; Inflation, Labour, Provinces, Trade, Education &amp; Health), real published figures from BPS — Statistics Indonesia, the World Bank, the IMF, UNESCO and the WHO, each with its source and year, hand-drawn canvas charts, a reference-year selector (2021–2024), a searchable and sortable province table with CSV download, chart tabs and toggles, and a phone layout. Play code: sand72.

## Run

Build the submission output (copies `app/` and `screenshots/` and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Serve the site locally:

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 in a browser. The site works with no network requests.

## Sections

1. **Overview** — headline KPIs, at-a-glance strip, latest releases, section index
2. **Population** — age structure and urbanisation charts, largest provinces
3. **Economy** — GDP, growth 2021–2025, GDP per capita, PPP, FDI
4. **Prices &amp; Inflation** — December inflation 2021–2025
5. **Labour** — unemployment trend and by-group, underemployment, West Java spotlight
6. **Provinces** — searchable, sortable top-10 table with bar chart and CSV download
7. **Trade** — exports, imports and surplus 2021–2024, with CSV download
8. **Education &amp; Health** — HDI, life expectancy, schooling, literacy, physicians and beds

Every figure carries its source and year. Sources: BPS — Statistics Indonesia, World Bank (WDI), IMF, UNESCO, WHO.
