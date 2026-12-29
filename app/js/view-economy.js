// view-economy.js — the Economy page of PetaAngka.
// One job: growth, prices, the industry's mix and the trade account.

import { GDP_GROWTH_SERIES, GDP_GROWTH_SOURCE, INFLATION_SERIES, INFLATION_SOURCE, GDP_SECTORS, GDP_SECTORS_SOURCE, TRADE_SERIES, TRADE_SOURCE, ECONOMY_FACTS } from './data-economy.js';
import { factCard, panel, pageHead } from './cards.js';
import { barChart, lineChart, hBarChart } from './charts.js';
import { fmt1, fmtPct } from './format.js';

export function renderEconomy(el) {
  const sectors = GDP_SECTORS.map((s) => ({ label: s.label, value: s.value }));
  const tradeRows = TRADE_SERIES.map((t) => {
    const balance = Math.round((t.exports - t.imports) * 10) / 10;
    return `<tr><td>${t.year}</td><td class="num">${fmt1(t.exports)}</td><td class="num">${fmt1(t.imports)}</td><td class="num">${balance > 0 ? '+' : ''}${fmt1(balance)}</td></tr>`;
  }).join('');
  el.innerHTML = `
  ${pageHead('Topic · Economy', 'The economy',
    'A US$ 1.4 trillion economy that has grown at about 5% a year for a decade — one pandemic dip aside. ' +
    'All figures are BPS national accounts unless a card says otherwise.')}
  <div class="two-col">
    ${panel('GDP growth, % year on year', GDP_GROWTH_SOURCE,
      barChart(GDP_GROWTH_SERIES, { label: 'GDP growth', fmt: (v) => fmtPct(v) + '%' }) +
      '<p class="panel-note">Growth of 5.03% in 2024 keeps Indonesia among the fastest-growing large economies in Asia.</p>')}
    ${panel('Inflation, % December on December', INFLATION_SOURCE,
      lineChart(INFLATION_SERIES, { label: 'Inflation', color: '#c2451e', fmt: (v) => fmtPct(v) + '%' }) +
      '<p class="panel-note">The 2022 spike was fuel-price adjustment; by December 2024 inflation was back to 1.57%, a two-decade low.</p>')}
  </div>
  <div class="two-col">
    ${panel('What the economy makes — share of GDP, 2024', GDP_SECTORS_SOURCE,
      hBarChart(sectors, { label: 'GDP by industry', labelW: 190, fmt: (v) => fmtPct(v) + '%' }) +
      '<p class="panel-note">Manufacturing is still the largest single industry, but trade, transport and services together now outweigh it.</p>')}
    ${panel('Goods trade, US$ billions', TRADE_SOURCE,
      `<table class="data-table"><thead><tr><th>Year</th><th class="num">Exports</th><th class="num">Imports</th><th class="num">Balance</th></tr></thead><tbody>${tradeRows}</tbody></table>` +
      '<p class="panel-note">Indonesia has run a goods surplus every year in this table; 2024\u2019s was US$ 31.0 billion.</p>')}
  </div>
  <section class="fact-grid" aria-label="Economy facts">
    ${ECONOMY_FACTS.map(factCard).join('')}
  </section>`;
}
