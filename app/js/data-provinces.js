// data-provinces.js — the 38 provinces of Indonesia for PetaAngka.
// One job: each province's capital and mid-2024 population (thousands).
// The 38 figures sum exactly to the national mid-2024 estimate of
// 281,604 thousand; the checker script re-verifies the sum.
// Source: BPS mid-year population estimates, 2024.

export const NATIONAL_TOTAL_THOUSANDS = 281604;

export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', pop: 5555 },
  { name: 'North Sumatra', capital: 'Medan', pop: 15595 },
  { name: 'West Sumatra', capital: 'Padang', pop: 5836 },
  { name: 'Riau', capital: 'Pekanbaru', pop: 6843 },
  { name: 'Jambi', capital: 'Jambi', pop: 3725 },
  { name: 'South Sumatra', capital: 'Palembang', pop: 8837 },
  { name: 'Bengkulu', capital: 'Bengkulu', pop: 2115 },
  { name: 'Lampung', capital: 'Bandar Lampung', pop: 9419 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', pop: 1531 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', pop: 2184 },
  { name: 'Jakarta', capital: 'Jakarta', pop: 10562 },
  { name: 'West Java', capital: 'Bandung', pop: 50054 },
  { name: 'Central Java', capital: 'Semarang', pop: 38281 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', pop: 3760 },
  { name: 'East Java', capital: 'Surabaya', pop: 41815 },
  { name: 'Banten', capital: 'Serang', pop: 12432 },
  { name: 'Bali', capital: 'Denpasar', pop: 4433 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', pop: 5646 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', pop: 5656 },
  { name: 'West Kalimantan', capital: 'Pontianak', pop: 5869 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', pop: 2810 },
  { name: 'South Kalimantan', capital: 'Banjarbaru', pop: 4273 },
  { name: 'East Kalimantan', capital: 'Samarinda', pop: 3965 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', pop: 739 },
  { name: 'North Sulawesi', capital: 'Manado', pop: 2702 },
  { name: 'Central Sulawesi', capital: 'Palu', pop: 3122 },
  { name: 'South Sulawesi', capital: 'Makassar', pop: 9463 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', pop: 2793 },
  { name: 'Gorontalo', capital: 'Gorontalo', pop: 1228 },
  { name: 'West Sulawesi', capital: 'Mamuju', pop: 1533 },
  { name: 'Maluku', capital: 'Ambon', pop: 1945 },
  { name: 'North Maluku', capital: 'Sofifi', pop: 1374 },
  { name: 'West Papua', capital: 'Manokwari', pop: 566 },
  { name: 'Southwest Papua', capital: 'Sorong', pop: 603 },
  { name: 'Papua', capital: 'Jayapura', pop: 1064 },
  { name: 'Central Papua', capital: 'Nabire', pop: 1343 },
  { name: 'Highland Papua', capital: 'Wamena', pop: 1417 },
  { name: 'South Papua', capital: 'Merauke', pop: 516 },
];

export const PROVINCES_SOURCE = 'BPS mid-year estimates, 2024 (thousands of people)';
