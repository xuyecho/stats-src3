// data-economy.js — economy figures for PetaAngka.
// One job: growth, prices, industry and trade. Source: BPS unless noted.

// Real GDP growth, percent year on year. 2020 is the pandemic contraction.
export const GDP_GROWTH_SERIES = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];
export const GDP_GROWTH_SOURCE = 'BPS, national accounts';

// Consumer price inflation, December on December, percent.
export const INFLATION_SERIES = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 }, { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];
export const INFLATION_SOURCE = 'BPS, consumer price index';

// Share of GDP by industry, 2024, percent at current prices. Sums to 100.
export const GDP_SECTORS = [
  { label: 'Manufacturing', value: 18.98 },
  { label: 'Wholesale & retail trade', value: 13.08 },
  { label: 'Agriculture & fisheries', value: 12.61 },
  { label: 'Construction', value: 10.44 },
  { label: 'Mining & quarrying', value: 9.18 },
  { label: 'Transport & warehousing', value: 6.06 },
  { label: 'All other industries', value: 29.65 },
];
export const GDP_SECTORS_SOURCE = 'BPS, GDP by industry, 2024';

// Goods trade, US$ billions.
export const TRADE_SERIES = [
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.5, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.4 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];
export const TRADE_SOURCE = 'BPS, foreign trade statistics';

export const ECONOMY_FACTS = [
  { label: 'GDP at current prices', value: 'Rp 22,139 trillion', note: 'about US$ 1.4 trillion, 2024', source: 'BPS, 2024' },
  { label: 'Biggest export', value: 'Coal — US$ 30.5 billion', note: 'then palm oil and iron & steel', source: 'BPS, 2024' },
  { label: 'Exchange rate', value: 'Rp 16,162 per US$ 1', note: 'Bank Indonesia reference rate', source: 'Bank Indonesia, 31 Dec 2024' },
  { label: 'Household consumption', value: '54.0% of GDP', note: 'the largest demand component, 2024', source: 'BPS, 2024' },
];
