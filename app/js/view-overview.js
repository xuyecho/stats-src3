// view-overview.js — the front page of PetaAngka.
// One job: the country at a glance — headline figures, the two signature
// charts (people and growth), this year's highlights, and links onward.

import { HEADLINE, HIGHLIGHTS } from './data-headline.js';
import { POPULATION_SERIES, POPULATION_SOURCE } from './data-population.js';
import { GDP_GROWTH_SERIES, GDP_GROWTH_SOURCE } from './data-economy.js';
import { kpiCard, panel } from './cards.js';
import { lineChart, barChart } from './charts.js';
import { fmt1, fmtPct } from './format.js';

const TOPICS = [
  { href: '#/population', title: 'Population', text: '281.6 million people, where they live, and how the age balance is shifting.' },
  { href: '#/economy', title: 'Economy', text: 'Growth of 5.03% in 2024, the industries behind it, prices and trade.' },
  { href: '#/welfare', title: 'Living standards', text: 'Poverty at a record low 8.57%, jobs, health and human development.' },
  { href: '#/provinces', title: 'Provinces', text: 'All 38 provinces with capitals and populations — search and sort the table.' },
];

export function renderOverview(el) {
  el.innerHTML = `
  <section class="hero">
    <p class="kicker">National statistics · Indonesia</p>
    <h1>Indonesia, in numbers<br/>you can check.</h1>
    <p class="lede">PetaAngka gathers the official figures that describe 281.6 million people —
    population, the economy and living standards — each one labelled with its source and year,
    each chart drawn from the same numbers the tables show.</p>
  </section>

  <section class="kpi-grid" aria-label="Headline indicators">
    ${HEADLINE.map(kpiCard).join('')}
  </section>

  <div class="two-col">
    ${panel('A decade of growth in people', POPULATION_SOURCE,
      lineChart(POPULATION_SERIES, { label: 'Population, millions', fmt: (v) => fmt1(v) + 'm' }) +
      '<p class="panel-note">Indonesia adds about 2.9 million people a year — a city the size of Surabaya, annually.</p>')}
    ${panel('Economic growth, % a year', GDP_GROWTH_SOURCE,
      barChart(GDP_GROWTH_SERIES, { label: 'GDP growth, percent', fmt: (v) => fmtPct(v) + '%' }) +
      '<p class="panel-note">The 2020 bar is the pandemic: the only contraction in the decade, followed by a 5%-plus recovery run.</p>')}
  </div>

  <section class="panel">
    <div class="panel-head"><h2>What changed lately</h2><p class="panel-source">Editor's selection, 2024–25 releases</p></div>
    <div class="highlights">
      ${HIGHLIGHTS.map((h) => `<article class="highlight"><h3>${h.title}</h3><p>${h.text}</p><p class="kpi-source">${h.source}</p></article>`).join('')}
    </div>
  </section>

  <section class="topic-grid" aria-label="Explore by topic">
    ${TOPICS.map((t) => `<a class="topic" href="${t.href}"><h2>${t.title} →</h2><p>${t.text}</p></a>`).join('')}
  </section>`;
}
