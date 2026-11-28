// StatAtlas Japan — a statistics explorer for Japan. Hash routes:
//
//   #/              overview dashboard with a year selector
//   #/population    population trend, age structure, prefectures
//   #/economy       GDP, sectors, trade
//   #/health        life expectancy, causes of death, health system
//   #/education     attainment, PISA scores
//   #/environment   CO2, electricity mix
//   #/sources       every source behind the figures
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import {
  AGE_GROUPS, CAUSES_OF_DEATH, CO2_SERIES, EDUCATION_FACTS, ENERGY_MIX,
  ENVIRONMENT_FACTS, EXPORT_GOODS, GDP_GROWTH, GDP_SERIES, HEALTH_FACTS,
  LIFE_EXPECTANCY, PISA, POPULATION_SERIES, PREFECTURES, SECTORS, SOURCES,
  TRADE, VITAL, YEARLY,
} from './data.js';
import { barChart, donutChart, hbarChart, lineChart } from './charts.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.site-nav a')];

// Page-local state, kept while the visitor moves between pages.
const state = {
  year: 2024,
  ageView: 'share',
  prefectureSort: { key: 'population', dir: -1 },
  gdpView: 'total',
  tradeView: 'exports',
  lifeView: 'total',
  pisaCompare: true,
  energyYear: 2023,
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function sourceNote(text) {
  return `<p class="source-note">${text}</p>`;
}

function yearOptions(selected) {
  return YEARLY.map((r) => `<option value="${r.year}"${r.year === selected ? ' selected' : ''}>${r.year}</option>`).join('');
}

// ---------- Overview ----------

function overview() {
  const row = YEARLY.find((r) => r.year === state.year);
  const peak = POPULATION_SERIES.reduce((a, b) => (b.value > a.value ? b : a));
  return `
  <div class="page-head">
    <h1>Japan by the numbers</h1>
    <p class="lede">One country, six topics, every figure sourced. Pick a year and the
    headline indicators below move with it — then dig into a topic for the
    charts and tables behind each number.</p>
  </div>
  <div class="controls">
    <div class="control">
      <label for="year-select">Year in focus</label>
      <select id="year-select">${yearOptions(state.year)}</select>
    </div>
    <p class="year-readout">Showing <b>${row.year}</b> — population peaked in ${peak.year}
    at ${peak.value} million and has fallen every year since.</p>
  </div>
  <div class="kpi-grid" id="kpi-grid">${kpiCards(row)}</div>
  <section class="card">
    <h2>Population, 1960–2024</h2>
    ${lineChart({ points: POPULATION_SERIES, unit: 'm', label: 'Population of Japan' })}
    ${sourceNote('<b>Source:</b> World Bank, World Development Indicators. Population in millions. The 2010 peak of 128.1 million is the highest figure in the series.')}
  </section>
  <section class="card">
    <h2>Explore a topic</h2>
    <div class="topic-tiles">
      <a class="tile" href="#/population"><h3>Population</h3><p>Ageing, births and deaths, and the ten largest prefectures.</p><span class="go">Open population →</span></a>
      <a class="tile" href="#/economy"><h3>Economy</h3><p>GDP, growth, what Japan makes and who it trades with.</p><span class="go">Open economy →</span></a>
      <a class="tile" href="#/health"><h3>Health</h3><p>The world’s longest lives, and what people die of.</p><span class="go">Open health →</span></a>
      <a class="tile" href="#/education"><h3>Education</h3><p>Degrees, graduation rates and PISA scores.</p><span class="go">Open education →</span></a>
      <a class="tile" href="#/environment"><h3>Environment</h3><p>CO₂, the electricity mix and the road to net zero.</p><span class="go">Open environment →</span></a>
      <a class="tile" href="#/sources"><h3>Sources &amp; methods</h3><p>Where every figure comes from and how it is rounded.</p><span class="go">Open sources →</span></a>
    </div>
  </section>`;
}

function kpiCards(row) {
  return `
    <div class="kpi"><div class="kpi-label">Population</div>
      <div class="kpi-value">${row.population}<span class="unit"> m</span></div>
      <div class="kpi-sub">World Bank, ${row.year}</div></div>
    <div class="kpi"><div class="kpi-label">GDP</div>
      <div class="kpi-value">$${row.gdp}<span class="unit"> trillion</span></div>
      <div class="kpi-sub">IMF, nominal, ${row.year}</div></div>
    <div class="kpi"><div class="kpi-label">GDP per person</div>
      <div class="kpi-value">$${row.gdpPerCapita.toLocaleString('en-US')}</div>
      <div class="kpi-sub">IMF, nominal, ${row.year}</div></div>
    <div class="kpi"><div class="kpi-label">Unemployment</div>
      <div class="kpi-value">${row.unemployment}<span class="unit">%</span></div>
      <div class="kpi-sub">Labour Force Survey, ${row.year}</div></div>
    <div class="kpi"><div class="kpi-label">Life expectancy</div>
      <div class="kpi-value">${row.lifeExpectancy}<span class="unit"> yrs</span></div>
      <div class="kpi-sub">MHLW, ${row.year}</div></div>`;
}

// ---------- Population ----------

function populationPage() {
  const rows = [...PREFECTURES].sort((a, b) => {
    const { key, dir } = state.prefectureSort;
    return key === 'name' ? dir * a.name.localeCompare(b.name) : dir * (a[key] - b[key]);
  });
  const arrow = (key) => (state.prefectureSort.key === key ? (state.prefectureSort.dir === 1 ? ' ▲' : ' ▼') : '');
  const ageItems = AGE_GROUPS.map((g) => ({
    label: g.group,
    value: state.ageView === 'share' ? g.share : g.count,
  }));
  const ageUnit = state.ageView === 'share' ? '%' : 'm';
  return `
  <div class="page-head">
    <h1>Population</h1>
    <p class="lede">Japan is shrinking and ageing: 123.9 million people in 2024, down from
    a 128.1 million peak in 2010, and nearly three in ten are aged 65 or over.</p>
  </div>
  <section class="card">
    <h2>Population, 1960–2024</h2>
    ${lineChart({ points: POPULATION_SERIES, unit: 'm', label: 'Population of Japan' })}
    ${sourceNote('<b>Source:</b> World Bank, World Development Indicators.')}
  </section>
  <section class="card">
    <h2>Age structure, 2024</h2>
    <div class="controls">
      <div class="toggle-group" role="group" aria-label="Age view">
        <button class="toggle" data-age="share" aria-pressed="${state.ageView === 'share'}">Share of population</button>
        <button class="toggle" data-age="count" aria-pressed="${state.ageView === 'count'}">Millions of people</button>
      </div>
    </div>
    ${barChart({ items: ageItems, unit: ageUnit, label: 'Age structure of Japan' })}
    <p class="source-note"><b>Source:</b> Statistics Bureau of Japan, population estimates 2024.
    Median age 49.4 years — the highest of any large country.</p>
  </section>
  <section class="card">
    <h2>Births, deaths and fertility</h2>
    <table class="data">
      <thead><tr><th>Year</th><th>Births (thousands)</th><th>Deaths (thousands)</th><th>Fertility rate</th></tr></thead>
      <tbody>
        ${VITAL.map((v) => `<tr><td>${v.year}</td><td>${v.births.toLocaleString('en-US')}</td><td>${v.deaths.toLocaleString('en-US')}</td><td>${v.fertility.toFixed(2)}</td></tr>`).join('')}
      </tbody>
    </table>
    ${sourceNote('<b>Source:</b> Ministry of Health, Labour and Welfare, vital statistics. Births fell below 800,000 for the first time in 2022; deaths passed 1.5 million the same year.')}
  </section>
  <section class="card">
    <h2>Ten largest prefectures, 2024</h2>
    <p class="lede">Click a column heading to sort. Tokyo alone holds more people than
    the whole of Sweden.</p>
    <table class="data">
      <thead><tr>
        <th><button class="sort" data-sort="name">Prefecture<span class="arrow">${arrow('name')}</span></button></th>
        <th><button class="sort" data-sort="population">Population (m)<span class="arrow">${arrow('population')}</span></button></th>
        <th><button class="sort" data-sort="density">Density (/km²)<span class="arrow">${arrow('density')}</span></button></th>
      </tr></thead>
      <tbody>
        ${rows.map((p) => `<tr><td>${esc(p.name)}</td><td>${p.population.toFixed(2)}</td><td>${p.density.toLocaleString('en-US')}</td></tr>`).join('')}
      </tbody>
    </table>
    ${sourceNote('<b>Source:</b> Statistics Bureau of Japan, population estimates 2024, rounded.')}
  </section>`;
}

// ---------- Economy ----------

function economyPage() {
  const series = state.gdpView === 'total'
    ? GDP_SERIES.map((p) => ({ year: p.year, value: p.value }))
    : YEARLY.map((r) => ({ year: r.year, value: r.gdpPerCapita / 1000 }));
  const unit = state.gdpView === 'total' ? ' $T' : ' $k';
  const tradeItems = TRADE[state.tradeView].map((t) => ({ label: t.partner, value: t.share }));
  return `
  <div class="page-head">
    <h1>Economy</h1>
    <p class="lede">The world’s fourth-largest economy: $4.03 trillion in 2024, about
    $32,500 per person, with unemployment at 2.5% — low by any standard.</p>
  </div>
  <section class="card">
    <h2>GDP, 2015–2024</h2>
    <div class="controls">
      <div class="toggle-group" role="group" aria-label="GDP view">
        <button class="toggle" data-gdp="total" aria-pressed="${state.gdpView === 'total'}">Total GDP ($ trillion)</button>
        <button class="toggle" data-gdp="percapita" aria-pressed="${state.gdpView === 'percapita'}">GDP per person ($ thousand)</button>
      </div>
    </div>
    ${lineChart({ points: series, unit, label: 'Gross domestic product', color: '#1f4e79' })}
    ${sourceNote('<b>Source:</b> IMF World Economic Outlook, nominal US dollars. The 2022–2024 fall in dollar terms is mostly the yen’s slide, not a smaller economy in yen.')}
    <h3>Real growth, % per year</h3>
    ${barChart({ items: GDP_GROWTH.map((g) => ({ label: String(g.year), value: g.value })), unit: '%', label: 'Real GDP growth', color: '#2e7d6b' })}
    ${sourceNote('<b>Source:</b> IMF World Economic Outlook. The 2020 drop of 4.1% is the pandemic year.')}
  </section>
  <div class="two-col">
    <section class="card">
      <h2>What the economy makes</h2>
      ${donutChart({ items: SECTORS, label: 'Value added by sector' })}
      ${sourceNote('<b>Source:</b> World Bank, value added as % of GDP, 2023.')}
    </section>
    <section class="card">
      <h2>Top export goods, 2024</h2>
      ${hbarChart({ items: EXPORT_GOODS.map((g) => ({ label: g.good, value: g.share })), unit: '%', label: 'Top export goods', color: '#b3402e' })}
      ${sourceNote('<b>Source:</b> Ministry of Finance, trade statistics. Total exports about $713 billion; imports about $748 billion.')}
    </section>
  </div>
  <section class="card">
    <h2>Who Japan trades with, 2024</h2>
    <div class="controls">
      <div class="toggle-group" role="group" aria-label="Trade direction">
        <button class="toggle" data-trade="exports" aria-pressed="${state.tradeView === 'exports'}">Exports — share by partner</button>
        <button class="toggle" data-trade="imports" aria-pressed="${state.tradeView === 'imports'}">Imports — share by partner</button>
      </div>
    </div>
    ${hbarChart({ items: tradeItems, unit: '%', label: 'Trade partners', color: '#1f4e79' })}
    ${sourceNote('<b>Source:</b> Ministry of Finance, trade statistics 2024. The United States is the top export market; China is the top source of imports.')}
  </section>`;
}

// ---------- Health ----------

function healthPage() {
  const series = LIFE_EXPECTANCY.map((p) => ({ year: p.year, value: p[state.lifeView] }));
  const label = { total: 'Everyone', female: 'Women', male: 'Men' }[state.lifeView];
  return `
  <div class="page-head">
    <h1>Health</h1>
    <p class="lede">Japan has the longest lives on earth: 84.0 years at birth in 2023 —
    87.1 for women, 81.1 for men — with infant mortality of just 1.8 per 1,000 births.</p>
  </div>
  <section class="card">
    <h2>Life expectancy at birth</h2>
    <div class="controls">
      <div class="toggle-group" role="group" aria-label="Life expectancy group">
        <button class="toggle" data-life="total" aria-pressed="${state.lifeView === 'total'}">Everyone</button>
        <button class="toggle" data-life="female" aria-pressed="${state.lifeView === 'female'}">Women</button>
        <button class="toggle" data-life="male" aria-pressed="${state.lifeView === 'male'}">Men</button>
      </div>
    </div>
    ${lineChart({ points: series, unit: ' yrs', label: `Life expectancy, ${label}`, color: '#2e7d6b' })}
    ${sourceNote(`<b>Source:</b> Ministry of Health, Labour and Welfare, life tables. Showing ${label.toLowerCase()} — 2023: everyone 84.0, women 87.1, men 81.1 years.`)}
  </section>
  <div class="two-col">
    <section class="card">
      <h2>What people die of, 2023</h2>
      ${hbarChart({ items: CAUSES_OF_DEATH.map((c) => ({ label: c.cause, value: c.share })), unit: '%', label: 'Causes of death', color: '#b3402e' })}
      ${sourceNote('<b>Source:</b> MHLW vital statistics 2023, share of all deaths.')}
    </section>
    <section class="card">
      <h2>The health system</h2>
      <ul class="fact-list">
        ${HEALTH_FACTS.map((f) => `<li><span class="fact-value">${f.value}</span><span class="fact-text">${esc(f.label)} — ${esc(f.unit)}<span class="src">${esc(f.source)}, ${f.year}</span></span></li>`).join('')}
      </ul>
    </section>
  </div>`;
}

// ---------- Education ----------

function educationPage() {
  const items = state.pisaCompare
    ? PISA.flatMap((p) => [
        { label: `${p.subject} — Japan`, value: p.japan },
        { label: `${p.subject} — OECD avg`, value: p.oecd },
      ])
    : PISA.map((p) => ({ label: p.subject, value: p.japan }));
  return `
  <div class="page-head">
    <h1>Education</h1>
    <p class="lede">Two in three young adults hold a degree, and Japanese 15-year-olds
    score well above the OECD average in maths, reading and science.</p>
  </div>
  <section class="card">
    <h2>PISA 2022 — mean scores</h2>
    <div class="controls">
      <div class="toggle-group" role="group" aria-label="PISA comparison">
        <button class="toggle" data-pisa="compare" aria-pressed="${state.pisaCompare}">Japan vs OECD average</button>
        <button class="toggle" data-pisa="japan" aria-pressed="${!state.pisaCompare}">Japan only</button>
      </div>
    </div>
    ${barChart({ items, unit: '', label: 'PISA 2022 scores', color: '#1f4e79' })}
    ${sourceNote('<b>Source:</b> OECD PISA 2022. Japan ranks near the top in all three subjects; the OECD averages are 472 in maths, 476 in reading and 485 in science.')}
  </section>
  <section class="card">
    <h2>Education in figures</h2>
    <ul class="fact-list">
      ${EDUCATION_FACTS.map((f) => `<li><span class="fact-value">${f.value}</span><span class="fact-text">${esc(f.label)} — ${esc(f.unit)}<span class="src">${esc(f.source)}, ${f.year}</span></span></li>`).join('')}
    </ul>
  </section>`;
}

// ---------- Environment ----------

function environmentPage() {
  return `
  <div class="page-head">
    <h1>Environment</h1>
    <p class="lede">CO₂ from fuel burning fell from about 1.24 billion tonnes in 2015 to
    about 1.01 billion in 2023, as renewables grew to a quarter of electricity.</p>
  </div>
  <section class="card">
    <h2>CO₂ emissions from fuel combustion</h2>
    ${lineChart({ points: CO2_SERIES, unit: ' Mt', label: 'CO2 emissions', color: '#2e7d6b' })}
    ${sourceNote('<b>Source:</b> IEA / EDGAR, million tonnes of CO₂, rounded. The 2020 dip is the pandemic; the longer fall follows coal retirements and more solar.')}
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Electricity mix</h2>
      <div class="controls">
        <div class="toggle-group" role="group" aria-label="Energy mix year">
          <button class="toggle" data-energy="2015" aria-pressed="${state.energyYear === 2015}">2015</button>
          <button class="toggle" data-energy="2023" aria-pressed="${state.energyYear === 2023}">2023</button>
        </div>
      </div>
      ${donutChart({ items: ENERGY_MIX[state.energyYear], label: `Electricity mix ${state.energyYear}` })}
      ${sourceNote(`<b>Source:</b> Agency for Natural Resources and Energy, ${state.energyYear}. After the 2011 Fukushima shutdowns nuclear fell to under 1% in 2015; by 2023 restarts had brought it back to 7.3%.`)}
    </section>
    <section class="card">
      <h2>Environment in figures</h2>
      <ul class="fact-list">
        ${ENVIRONMENT_FACTS.map((f) => `<li><span class="fact-value">${f.value}</span><span class="fact-text">${esc(f.label)} — ${esc(f.unit)}<span class="src">${esc(f.source)}, ${f.year}</span></span></li>`).join('')}
      </ul>
      <p class="source-note">Japan pledged carbon neutrality by 2050 in October 2020, and a 46% cut in greenhouse-gas emissions versus 2013 by 2030.</p>
    </section>
  </div>`;
}

// ---------- Sources ----------

function sourcesPage() {
  return `
  <div class="page-head">
    <h1>Sources &amp; methods</h1>
    <p class="lede">Every figure on this site names its publisher and year where it
    appears. Figures are rounded to the precision their source publishes;
    where two official sources differ slightly, the named source wins.</p>
  </div>
  <section class="card">
    <h2>Publishers used</h2>
    <table class="data">
      <thead><tr><th>Publisher</th><th>What it covers here</th></tr></thead>
      <tbody>
        ${SOURCES.map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.covers)}</td></tr>`).join('')}
      </tbody>
    </table>
  </section>
  <section class="card">
    <h2>How to read the figures</h2>
    <p>Population and GDP are shown in the units their publishers use — millions
    of people, nominal US dollars — and every chart is drawn from the same
    tables that feed the text, so the numbers you see in a chart and in a
    table always agree.</p>
    <p>“As published” means this site does not re-estimate anything: a 2024
    figure is the publisher’s 2024 figure, rounded, with the year beside it.
    Where a series mixes census counts and annual estimates, the source note
    says so.</p>
    <p class="source-note">StatAtlas Japan is an independent reference site. It is not
    affiliated with the Statistics Bureau of Japan or any publisher named here.</p>
  </section>`;
}

function missing() {
  return `<div class="page-head"><h1>Page not found</h1>
    <p class="lede notfound">That section does not exist. Try the overview or one of the
    topics in the menu above.</p></div>
    <p><a href="#/">← Back to the overview</a></p>`;
}

// ---------- Router ----------

const ROUTES = {
  '': overview,
  population: populationPage,
  economy: economyPage,
  health: healthPage,
  education: educationPage,
  environment: environmentPage,
  sources: sourcesPage,
};

function bindControls() {
  const yearSelect = document.getElementById('year-select');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      state.year = Number(yearSelect.value);
      render();
    });
  }
  document.querySelectorAll('[data-age]').forEach((b) => b.addEventListener('click', () => {
    state.ageView = b.dataset.age;
    render();
  }));
  document.querySelectorAll('[data-gdp]').forEach((b) => b.addEventListener('click', () => {
    state.gdpView = b.dataset.gdp;
    render();
  }));
  document.querySelectorAll('[data-trade]').forEach((b) => b.addEventListener('click', () => {
    state.tradeView = b.dataset.trade;
    render();
  }));
  document.querySelectorAll('[data-life]').forEach((b) => b.addEventListener('click', () => {
    state.lifeView = b.dataset.life;
    render();
  }));
  document.querySelectorAll('[data-pisa]').forEach((b) => b.addEventListener('click', () => {
    state.pisaCompare = b.dataset.pisa === 'compare';
    render();
  }));
  document.querySelectorAll('[data-energy]').forEach((b) => b.addEventListener('click', () => {
    state.energyYear = Number(b.dataset.energy);
    render();
  }));
  document.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
    const key = b.dataset.sort;
    if (state.prefectureSort.key === key) {
      state.prefectureSort.dir *= -1;
    } else {
      state.prefectureSort = { key, dir: key === 'name' ? 1 : -1 };
    }
    render();
  }));
}

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#\/?/, '').split('/')[0];
  const page = ROUTES[route] ?? missing;
  document.title = route
    ? `${route[0].toUpperCase()}${route.slice(1)} | StatAtlas Japan`
    : 'StatAtlas Japan — Japan by the numbers';
  app.innerHTML = page();
  navLinks.forEach((a) => {
    const target = a.getAttribute('href').replace(/^#\/?/, '');
    a.classList.toggle('active', target === route);
  });
  bindControls();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
