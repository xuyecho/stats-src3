// view-welfare.js — the Living standards page of PetaAngka.
// One job: whether life is getting better — poverty, jobs, development.

import { POVERTY_SERIES, POVERTY_SOURCE, UNEMPLOYMENT_SERIES, UNEMPLOYMENT_SOURCE, HDI_SERIES, HDI_SOURCE, WELFARE_FACTS } from './data-welfare.js';
import { factCard, panel, pageHead } from './cards.js';
import { lineChart } from './charts.js';
import { fmtPct } from './format.js';

export function renderWelfare(el) {
  el.innerHTML = `
  ${pageHead('Topic · Living standards', 'Living standards',
    'The measures that say whether growth reaches people: the poverty line, the jobs market, ' +
    'and the Human Development Index that bundles health, schooling and income.')}
  <div class="two-col">
    ${panel('Poverty rate, % of population (September)', POVERTY_SOURCE,
      lineChart(POVERTY_SERIES, { label: 'Poverty rate', color: '#c2451e', fmt: (v) => fmtPct(v) + '%' }) +
      '<p class="panel-note">Poverty jumped in the pandemic year, then fell every year since — to 8.57% in September 2024, the lowest in the series.</p>')}
    ${panel('Unemployment, % of the labour force (August)', UNEMPLOYMENT_SOURCE,
      lineChart(UNEMPLOYMENT_SERIES, { label: 'Unemployment rate', fmt: (v) => fmtPct(v) + '%' }) +
      '<p class="panel-note">At 4.91% in August 2024 the jobless rate is back below its pre-pandemic level for the second year running.</p>')}
  </div>
  ${panel('Human Development Index', HDI_SOURCE,
    lineChart(HDI_SERIES, { label: 'HDI', fmt: (v) => v.toFixed(2) }) +
    '<p class="panel-note">Indonesia crossed into the UN\u2019s "high" HDI band in 2019 and reached 75.02 in 2024. ' +
    'Jakarta scores highest of the provinces; the Papuan provinces score lowest — the gap the next decade of policy has to close.</p>')}
  <section class="fact-grid" aria-label="Living standards facts">
    ${WELFARE_FACTS.map(factCard).join('')}
  </section>`;
}
