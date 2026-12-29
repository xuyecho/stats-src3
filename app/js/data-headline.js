// data-headline.js — the front-page figures for PetaAngka.
// One job: the eight headline indicators and the week's highlights.
// Every figure names its source and year; the detail pages carry the series.

export const HEADLINE = [
  { label: 'Population', value: '281.6 million', note: 'mid-2024 estimate', delta: '+2.9 million vs 2023', source: 'BPS, 2024' },
  { label: 'GDP growth', value: '+5.03%', note: 'year on year, 2024', delta: '5.05% in 2023 · 5.31% in 2022', source: 'BPS, 2025 release' },
  { label: 'GDP per capita', value: 'Rp 78.6 million', note: 'current prices, 2024', delta: 'about US$ 4,860 a person', source: 'BPS, 2024' },
  { label: 'Inflation', value: '1.57%', note: 'December 2024, year on year', delta: 'down from 2.61% in Dec 2023', source: 'BPS, 2024' },
  { label: 'Poverty rate', value: '8.57%', note: '24.06 million people, Sep 2024', delta: 'down from 9.36% in Sep 2023', source: 'BPS, 2024' },
  { label: 'Unemployment', value: '4.91%', note: 'open unemployment, Aug 2024', delta: 'down from 5.32% in Aug 2023', source: 'BPS Sakernas, 2024' },
  { label: 'Human Development Index', value: '75.02', note: 'high category, 2024', delta: 'up from 74.39 in 2023', source: 'BPS, 2024' },
  { label: 'Trade surplus', value: 'US$ 31.0 billion', note: 'goods trade balance, 2024', delta: 'exports 264.7 − imports 233.7', source: 'BPS, 2024' },
];

export const HIGHLIGHTS = [
  {
    title: 'Poverty falls below 9% for the first time',
    text: 'The poverty rate reached 8.57% in September 2024 — 24.06 million people — the first reading under 9% in the series BPS publishes.',
    source: 'BPS, September 2024',
  },
  {
    title: 'Growth holds above 5% for a third straight year',
    text: 'The economy grew 5.03% in 2024 after 5.31% in 2022 and 5.05% in 2023, with household consumption still the largest driver.',
    source: 'BPS, February 2025 release',
  },
  {
    title: 'West Java passes 50 million people',
    text: 'Mid-2024 estimates put West Java at 50.05 million residents — more than the whole of Spain — while Jakarta proper holds 10.56 million.',
    source: 'BPS mid-year estimates, 2024',
  },
  {
    title: 'Inflation ends 2024 at a two-decade low',
    text: 'December 2024 inflation of 1.57% year on year is the softest year-end reading in the modern CPI series, inside Bank Indonesia\u2019s 1.5–3.5% target band.',
    source: 'BPS, January 2025 release',
  },
];
