// data-population.js — population figures for PetaAngka.
// One job: how many people live in Indonesia, how fast that grows,
// and how they are spread by age. Source: BPS (Statistics Indonesia).

// Mid-year population estimates, millions of people. The 2020 figure is the
// census count (270.20 million, census of September 2020).
export const POPULATION_SERIES = [
  { year: 2015, value: 255.5 }, { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 }, { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 }, { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 }, { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 },
];
export const POPULATION_SOURCE = 'BPS mid-year estimates; 2020 = Population Census';

// Broad age groups, share of the 2024 population in percent. Sums to 100.
export const AGE_STRUCTURE = [
  { label: 'Ages 0–14', value: 24.3 },
  { label: 'Ages 15–64', value: 68.9 },
  { label: 'Ages 65+', value: 6.8 },
];
export const AGE_SOURCE = 'BPS population projection, 2024';

export const POPULATION_FACTS = [
  { label: 'Population density', value: '149 people per km²', note: 'land area 1,892,555 km²', source: 'BPS, 2024' },
  { label: 'Living in urban areas', value: '58.6%', note: 'and rising about 0.5 points a year', source: 'BPS, 2024' },
  { label: 'Median age', value: '30.7 years', note: 'half the country is younger', source: 'BPS projection, 2024' },
  { label: 'Annual growth', value: '+1.04%', note: '2023 to 2024, mid-year to mid-year', source: 'BPS, 2024' },
  { label: 'Largest province', value: 'West Java — 50.05 million', note: '17.8% of the nation', source: 'BPS, 2024' },
  { label: 'Smallest province', value: 'South Papua — 0.52 million', note: 'one of four new Papuan provinces', source: 'BPS, 2024' },
];
