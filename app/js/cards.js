// cards.js — the repeated building blocks of PetaAngka's pages.
// One job: KPI cards, fact cards and panels, so every page presents
// a figure, its context and its source the same way.

export function kpiCard(k) {
  return `<article class="kpi">
    <p class="kpi-label">${k.label}</p>
    <p class="kpi-value">${k.value}</p>
    <p class="kpi-note">${k.note}</p>
    ${k.delta ? `<p class="kpi-delta">${k.delta}</p>` : ''}
    <p class="kpi-source">${k.source}</p>
  </article>`;
}

export function factCard(f) {
  return `<article class="fact">
    <p class="fact-label">${f.label}</p>
    <p class="fact-value">${f.value}</p>
    <p class="fact-note">${f.note} · ${f.source}</p>
  </article>`;
}

export function panel(title, sourceLine, inner) {
  return `<section class="panel">
    <div class="panel-head"><h2>${title}</h2><p class="panel-source">${sourceLine}</p></div>
    ${inner}
  </section>`;
}

export function pageHead(kicker, title, lede) {
  return `<header class="page-head">
    <p class="kicker">${kicker}</p>
    <h1>${title}</h1>
    <p class="lede">${lede}</p>
  </header>`;
}
