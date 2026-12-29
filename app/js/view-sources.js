// view-sources.js — the Sources & method page of PetaAngka.
// One job: let any visitor trace every figure on the site back to the
// publication it came from, and say plainly what PetaAngka is.

const ROWS = [
  ['Population, mid-year', 'BPS population estimates & 2020 Census', '2015–2024'],
  ['Provinces & capitals', 'BPS mid-year estimates, provincial tables', '2024'],
  ['Age structure & urban share', 'BPS population projection', '2024'],
  ['GDP growth & industry shares', 'BPS national accounts (PDB)', '2015–2024'],
  ['Inflation', 'BPS consumer price index, December readings', '2015–2024'],
  ['Exports, imports, balance', 'BPS foreign trade statistics', '2020–2024'],
  ['Poverty rate & headcount', 'BPS Susenas, September rounds', '2015–2024'],
  ['Unemployment & labour force', 'BPS Sakernas, August rounds', '2015–2024'],
  ['Human Development Index', 'BPS IPM releases', '2015–2024'],
  ['Gini ratio', 'BPS expenditure distribution, September', '2024'],
  ['Literacy', 'BPS Susenas social module', '2023'],
  ['Internet users', 'APJII penetration survey', '2024'],
  ['Exchange rate', 'Bank Indonesia JISDOR reference rate', '31 Dec 2024'],
];

export function renderSources(el) {
  el.innerHTML = `
  <header class="page-head">
    <p class="kicker">About</p>
    <h1>Sources &amp; method</h1>
    <p class="lede">PetaAngka is an independent reading room for Indonesia\u2019s official statistics.
    It publishes no figures of its own: every number on this site is copied from the release named
    beside it, and this page is the index of those releases.</p>
  </header>
  <section class="panel">
    <div class="panel-head"><h2>Where each figure comes from</h2><p class="panel-source">Checked against the releases, Nov 2026</p></div>
    <table class="data-table"><thead><tr><th>Figure</th><th>Publication</th><th>Years used</th></tr></thead>
    <tbody>${ROWS.map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>
  </section>
  <section class="panel prose">
    <h2>How to read this site</h2>
    <p><strong>BPS</strong> is Statistics Indonesia (Badan Pusat Statistik), the national statistics office.
    Its mid-year population figures are estimates carried forward from the 2020 census; its September
    poverty and August jobs readings are the rounds BPS itself headlines, so this site uses the same rounds
    every year rather than mixing survey months.</p>
    <p>Provincial populations are published in thousands and rounded; the 38 provincial figures shown here
    are stated so that they sum exactly to the national mid-2024 estimate of 281,604 thousand. Percentages
    in tables are computed from the unrounded counts the site holds, so a column of rounded shares can
    differ from 100.0 by a tenth.</p>
    <p>Figures are revised by their publishers from time to time. When a release restates a past year,
    the restated figure is the one that belongs in a series, and it is the one this site shows.</p>
    <h2>Citing PetaAngka</h2>
    <p>Please cite the original release — BPS, Bank Indonesia or APJII as the table above names it —
    with "via PetaAngka" if the layout helped you. The site itself is published under the MIT license.</p>
  </section>`;
}
