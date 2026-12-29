// data-welfare.js — living-standards figures for PetaAngka.
// One job: poverty, jobs, health and education outcomes. Source: BPS.

// Poverty rate, September reading each year, percent of the population.
export const POVERTY_SERIES = [
  { year: 2015, value: 11.13 }, { year: 2016, value: 10.70 },
  { year: 2017, value: 10.12 }, { year: 2018, value: 9.66 },
  { year: 2019, value: 9.22 }, { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 }, { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 }, { year: 2024, value: 8.57 },
];
export const POVERTY_SOURCE = 'BPS, Susenas September rounds';

// Open unemployment rate, August labour-force survey (Sakernas), percent.
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 6.18 }, { year: 2016, value: 5.61 },
  { year: 2017, value: 5.50 }, { year: 2018, value: 5.34 },
  { year: 2019, value: 5.28 }, { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
];
export const UNEMPLOYMENT_SOURCE = 'BPS, Sakernas August rounds';

// Human Development Index (0–100 scale as BPS publishes it).
export const HDI_SERIES = [
  { year: 2015, value: 69.55 }, { year: 2016, value: 70.18 },
  { year: 2017, value: 70.81 }, { year: 2018, value: 71.39 },
  { year: 2019, value: 71.92 }, { year: 2020, value: 71.94 },
  { year: 2021, value: 72.29 }, { year: 2022, value: 72.91 },
  { year: 2023, value: 74.39 }, { year: 2024, value: 75.02 },
];
export const HDI_SOURCE = 'BPS, Human Development Index';

export const WELFARE_FACTS = [
  { label: 'Life expectancy', value: '72.0 years', note: 'at birth, a component of the HDI', source: 'BPS, 2024' },
  { label: 'Literacy, ages 15+', value: '96.5%', note: 'can read and write a simple sentence', source: 'BPS Susenas, 2023' },
  { label: 'Income inequality (Gini)', value: '0.381', note: 'September 2024; 0 is perfect equality', source: 'BPS, 2024' },
  { label: 'People in poverty', value: '24.06 million', note: 'September 2024 headcount', source: 'BPS, 2024' },
  { label: 'Workforce', value: '152.1 million', note: 'labour force, August 2024', source: 'BPS Sakernas, 2024' },
  { label: 'Internet users', value: '221.6 million', note: '79.5% of the population online', source: 'APJII survey, 2024' },
];
