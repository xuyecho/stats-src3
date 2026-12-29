// main.js — the router and frame of PetaAngka.
// One job: own the header navigation and swap the page view as the
// hash changes. The overview ships with the first load; the other
// views are imported on first visit, so the front page stays light.

import { renderOverview } from './view-overview.js';

const view = document.getElementById('view');
const links = [...document.querySelectorAll('[data-nav]')];

const ROUTES = {
  '': { title: 'PetaAngka — Indonesia in Numbers', load: () => Promise.resolve(renderOverview) },
  'population': { title: 'Population — PetaAngka', load: () => import('./view-population.js').then((m) => m.renderPopulation) },
  'economy': { title: 'Economy — PetaAngka', load: () => import('./view-economy.js').then((m) => m.renderEconomy) },
  'welfare': { title: 'Living standards — PetaAngka', load: () => import('./view-welfare.js').then((m) => m.renderWelfare) },
  'provinces': { title: 'Provinces — PetaAngka', load: () => import('./view-provinces.js').then((m) => m.renderProvinces) },
  'sources': { title: 'Sources & method — PetaAngka', load: () => import('./view-sources.js').then((m) => m.renderSources) },
};

async function show() {
  const key = location.hash.replace(/^#\/?/, '').split('?')[0];
  const route = ROUTES[key] ?? ROUTES[''];
  document.title = route.title;
  links.forEach((a) => {
    const mine = a.getAttribute('href') === '#/' + key || (key === '' && a.getAttribute('href') === '#/');
    a.toggleAttribute('aria-current', mine);
    a.classList.toggle('on', mine);
  });
  view.setAttribute('aria-busy', 'true');
  const render = await route.load();
  render(view);
  view.removeAttribute('aria-busy');
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', show);
show();
