// view-provinces.js — the Provinces explorer of PetaAngka.
// One job: all 38 provinces in one table a visitor can search and sort,
// with the totals row proving the table adds up to the nation.

import { PROVINCES, NATIONAL_TOTAL_THOUSANDS, PROVINCES_SOURCE } from './data-provinces.js';
import { pageHead } from './cards.js';
import { fmtInt, fmtShare, fmtThousands } from './format.js';

let sortKey = 'pop';
let sortDir = -1;
let query = '';

function sortedRows() {
  const rows = PROVINCES.filter((p) =>
    (p.name + ' ' + p.capital).toLowerCase().includes(query.toLowerCase()));
  rows.sort((a, b) => {
    const av = sortKey === 'pop' ? a.pop : a[sortKey];
    const bv = sortKey === 'pop' ? b.pop : b[sortKey];
    return (av < bv ? -1 : av > bv ? 1 : 0) * sortDir;
  });
  return rows;
}

function tableHtml() {
  const rows = sortedRows();
  const arrow = (k) => (sortKey === k ? (sortDir === 1 ? ' ↑' : ' ↓') : '');
  const body = rows.map((p, i) => `<tr>
    <td class="num">${i + 1}</td><td><strong>${p.name}</strong></td><td>${p.capital}</td>
    <td class="num">${fmtThousands(p.pop)}</td><td class="num">${fmtShare(p.pop, NATIONAL_TOTAL_THOUSANDS)}</td></tr>`).join('');
  const shown = rows.reduce((s, p) => s + p.pop, 0);
  return `<table class="data-table" id="province-table">
    <thead><tr>
      <th class="num">#</th>
      <th><button class="sort" data-sort="name">Province${arrow('name')}</button></th>
      <th><button class="sort" data-sort="capital">Capital${arrow('capital')}</button></th>
      <th class="num"><button class="sort" data-sort="pop">Population${arrow('pop')}</button></th>
      <th class="num">Share</th>
    </tr></thead>
    <tbody>${body}</tbody>
    <tfoot><tr><td></td><td colspan="2">${rows.length} of 38 provinces shown</td>
    <td class="num">${fmtInt(shown * 1000)}</td><td class="num">${fmtShare(shown, NATIONAL_TOTAL_THOUSANDS)}</td></tr></tfoot>
  </table>`;
}

export function renderProvinces(el) {
  el.innerHTML = `
  ${pageHead('Topic · Regions', 'Provinces',
    'Indonesia\u2019s 38 provinces, from West Java\u2019s 50 million people to South Papua\u2019s half million. ' +
    'Type to filter, click a column head to sort — the totals row always adds the visible provinces up.')}
  <section class="panel">
    <div class="panel-head"><h2>Every province, mid-2024</h2><p class="panel-source">${PROVINCES_SOURCE}</p></div>
    <p class="controls"><label for="province-search">Search province or capital</label>
    <input id="province-search" type="search" placeholder="e.g. Sulawesi, or Makassar" value="${query}"/></p>
    <div id="province-table-wrap">${tableHtml()}</div>
    <p class="panel-note">All 38 figures together make the national mid-2024 estimate of 281,604,000 people. Four provinces — Central, Highland, South and Southwest Papua — were created in 2022.</p>
  </section>`;

  const input = el.querySelector('#province-search');
  input.addEventListener('input', () => {
    query = input.value;
    el.querySelector('#province-table-wrap').innerHTML = tableHtml();
    wireSort(el);
  });
  wireSort(el);
}

function wireSort(el) {
  el.querySelectorAll('.sort').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.sort;
      if (sortKey === k) sortDir = -sortDir; else { sortKey = k; sortDir = k === 'pop' ? -1 : 1; }
      el.querySelector('#province-table-wrap').innerHTML = tableHtml();
      wireSort(el);
    });
  });
}
