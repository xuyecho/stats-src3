// view-population.js — the Population page of PetaAngka.
// One job: the headcount story — trend, age balance, key facts,
// and the ten largest provinces.

import { POPULATION_SERIES, POPULATION_SOURCE, AGE_STRUCTURE, AGE_SOURCE, POPULATION_FACTS } from './data-population.js';
import { PROVINCES, NATIONAL_TOTAL_THOUSANDS, PROVINCES_SOURCE } from './data-provinces.js';
import { factCard, panel, pageHead } from './cards.js';
import { lineChart, hBarChart, stackedBar } from './charts.js';
import { fmt1, fmtShare } from './format.js';

export function renderPopulation(el) {
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10)
    .map((p) => ({ label: p.name, value: p.pop / 1000 }));
  el.innerHTML = `
  ${pageHead('Topic · People', 'Population',
    'Indonesia is the world\u2019s fourth most populous country. The count comes from the 2020 census, ' +
    'carried forward each year by BPS with births, deaths and migration.')}
  <div class="two-col">
    ${panel('Population, millions, mid-year', POPULATION_SOURCE,
      lineChart(POPULATION_SERIES, { label: 'Population in millions', fmt: (v) => fmt1(v) + 'm' }))}
    ${panel('Who is how old, 2024', AGE_SOURCE,
      stackedBar(AGE_STRUCTURE, { label: 'Age structure' }) +
      '<p class="panel-note">Seven in ten Indonesians are of working age — the demographic dividend the economy now runs on. ' +
      'The 65+ share has doubled since 1990 and keeps rising.</p>')}
  </div>
  <section class="fact-grid" aria-label="Population facts">
    ${POPULATION_FACTS.map(factCard).join('')}
  </section>
  ${panel('The ten largest provinces, millions of people', PROVINCES_SOURCE,
    hBarChart(top10, { label: 'Largest provinces', fmt: (v) => fmt1(v) + 'm' }) +
    `<p class="panel-note">The three Javanese giants — West, East and Central Java — hold ${fmtShare(50054 + 41815 + 38281, NATIONAL_TOTAL_THOUSANDS)} of the nation between them. ` +
    'The full 38-province table, with capitals, is on the <a href="#/provinces">Provinces page</a>.</p>')}`;
}
