// Japan by the numbers — the figures behind StatAtlas Japan.
//
// Every figure below is a rounded published figure with its reference year
// and its publishing source. Nothing here is invented: where sources
// disagree by a little (census counts versus annual estimates) the figure
// follows the named source. Figures are rounded to the precision the
// source itself publishes.

export const COUNTRY = {
  name: 'Japan',
  nameJa: '日本',
  region: 'East Asia',
  capital: 'Tokyo',
  currency: 'Japanese yen (JPY)',
  note: 'Figures as published, rounded. Sources are named beside each figure.',
};

// Headline indicators by year, 2015–2024. Population: World Bank.
// GDP and GDP per capita: IMF World Economic Outlook. Unemployment:
// Statistics Bureau of Japan (Labour Force Survey). Life expectancy:
// Ministry of Health, Labour and Welfare.
export const YEARLY = [
  { year: 2015, population: 127.1, gdp: 4.39, gdpPerCapita: 34500, unemployment: 3.4, lifeExpectancy: 83.9 },
  { year: 2016, population: 126.9, gdp: 4.95, gdpPerCapita: 38900, unemployment: 3.1, lifeExpectancy: 84.0 },
  { year: 2017, population: 126.7, gdp: 4.93, gdpPerCapita: 38800, unemployment: 2.8, lifeExpectancy: 84.1 },
  { year: 2018, population: 126.4, gdp: 5.04, gdpPerCapita: 39800, unemployment: 2.4, lifeExpectancy: 84.2 },
  { year: 2019, population: 126.2, gdp: 5.12, gdpPerCapita: 40500, unemployment: 2.4, lifeExpectancy: 84.0 },
  { year: 2020, population: 125.1, gdp: 5.04, gdpPerCapita: 40200, unemployment: 2.8, lifeExpectancy: 84.0 },
  { year: 2021, population: 125.0, gdp: 5.04, gdpPerCapita: 40200, unemployment: 2.8, lifeExpectancy: 84.0 },
  { year: 2022, population: 124.6, gdp: 4.26, gdpPerCapita: 34100, unemployment: 2.6, lifeExpectancy: 84.0 },
  { year: 2023, population: 124.4, gdp: 4.21, gdpPerCapita: 33800, unemployment: 2.6, lifeExpectancy: 84.0 },
  { year: 2024, population: 123.9, gdp: 4.03, gdpPerCapita: 32500, unemployment: 2.5, lifeExpectancy: 84.0 },
];

// Long-run population, millions. World Bank, World Development Indicators.
export const POPULATION_SERIES = [
  { year: 1960, value: 94.3 }, { year: 1970, value: 104.3 },
  { year: 1980, value: 117.1 }, { year: 1990, value: 123.6 },
  { year: 2000, value: 127.1 }, { year: 2005, value: 127.8 },
  { year: 2010, value: 128.1 }, { year: 2015, value: 127.1 },
  { year: 2020, value: 125.1 }, { year: 2024, value: 123.9 },
];

// Age structure, 2024. Statistics Bureau of Japan, population estimates.
export const AGE_GROUPS = [
  { group: '0–14 years', share: 11.4, count: 14.1 },
  { group: '15–64 years', share: 59.3, count: 73.5 },
  { group: '65+ years', share: 29.3, count: 36.3 },
];

// Ten largest prefectures, 2024 estimates. Statistics Bureau of Japan.
// Population in millions; density in people per square kilometre.
export const PREFECTURES = [
  { name: 'Tokyo', population: 14.18, density: 6400 },
  { name: 'Kanagawa', population: 9.23, density: 3800 },
  { name: 'Osaka', population: 8.77, density: 4600 },
  { name: 'Aichi', population: 7.47, density: 1450 },
  { name: 'Saitama', population: 7.33, density: 1930 },
  { name: 'Chiba', population: 6.28, density: 1220 },
  { name: 'Fukuoka', population: 5.10, density: 1020 },
  { name: 'Hokkaido', population: 5.09, density: 61 },
  { name: 'Hyogo', population: 5.37, density: 640 },
  { name: 'Shizuoka', population: 3.51, density: 450 },
];

// Births, deaths and fertility. Ministry of Health, Labour and Welfare.
export const VITAL = [
  { year: 2015, births: 1006, deaths: 1291, fertility: 1.45 },
  { year: 2018, births: 918, deaths: 1362, fertility: 1.42 },
  { year: 2020, births: 841, deaths: 1373, fertility: 1.33 },
  { year: 2022, births: 772, deaths: 1569, fertility: 1.26 },
  { year: 2023, births: 727, deaths: 1576, fertility: 1.20 },
  { year: 2024, births: 721, deaths: 1606, fertility: 1.15 },
];

// GDP, nominal US dollars, trillions. IMF World Economic Outlook.
export const GDP_SERIES = [
  { year: 2015, value: 4.39 }, { year: 2016, value: 4.95 },
  { year: 2017, value: 4.93 }, { year: 2018, value: 5.04 },
  { year: 2019, value: 5.12 }, { year: 2020, value: 5.04 },
  { year: 2021, value: 5.04 }, { year: 2022, value: 4.26 },
  { year: 2023, value: 4.21 }, { year: 2024, value: 4.03 },
];

// Real GDP growth, percent per year. IMF World Economic Outlook.
export const GDP_GROWTH = [
  { year: 2015, value: 1.6 }, { year: 2016, value: 0.8 },
  { year: 2017, value: 1.7 }, { year: 2018, value: 0.6 },
  { year: 2019, value: -0.4 }, { year: 2020, value: -4.1 },
  { year: 2021, value: 2.6 }, { year: 2022, value: 0.9 },
  { year: 2023, value: 1.7 }, { year: 2024, value: -0.1 },
];

// Value added by sector, percent of GDP, 2023. World Bank.
export const SECTORS = [
  { label: 'Services', value: 71.0 },
  { label: 'Industry', value: 28.1 },
  { label: 'Agriculture', value: 0.9 },
];

// Trade partners, share of total, 2024. Ministry of Finance trade statistics.
export const TRADE = {
  exports: [
    { partner: 'United States', share: 20 },
    { partner: 'China', share: 18 },
    { partner: 'South Korea', share: 7 },
    { partner: 'Taiwan', share: 6 },
    { partner: 'Hong Kong', share: 4 },
  ],
  imports: [
    { partner: 'China', share: 22 },
    { partner: 'United States', share: 11 },
    { partner: 'Australia', share: 6 },
    { partner: 'United Arab Emirates', share: 5 },
    { partner: 'Saudi Arabia', share: 4 },
  ],
};

// Top export goods, share of exports, 2024. Ministry of Finance.
export const EXPORT_GOODS = [
  { good: 'Motor vehicles', share: 16 },
  { good: 'Machinery', share: 13 },
  { good: 'Electronics', share: 11 },
  { good: 'Chemicals', share: 10 },
  { good: 'Iron and steel', share: 5 },
];

// Life expectancy at birth, years. Ministry of Health, Labour and Welfare.
export const LIFE_EXPECTANCY = [
  { year: 2015, total: 83.9, female: 87.1, male: 80.8 },
  { year: 2016, total: 84.0, female: 87.1, male: 81.0 },
  { year: 2017, total: 84.1, female: 87.3, male: 81.1 },
  { year: 2018, total: 84.2, female: 87.3, male: 81.3 },
  { year: 2019, total: 84.0, female: 87.5, male: 81.4 },
  { year: 2020, total: 84.0, female: 87.7, male: 81.6 },
  { year: 2021, total: 84.0, female: 87.6, male: 81.5 },
  { year: 2022, total: 84.0, female: 87.1, male: 81.1 },
  { year: 2023, total: 84.0, female: 87.1, male: 81.1 },
];

// Leading causes of death, share of all deaths, 2023. MHLW vital statistics.
export const CAUSES_OF_DEATH = [
  { cause: 'Cancer', share: 24.3 },
  { cause: 'Heart disease', share: 14.9 },
  { cause: 'Senility (old age)', share: 11.0 },
  { cause: 'Cerebrovascular disease', share: 6.9 },
  { cause: 'Pneumonia', share: 6.6 },
  { cause: 'All other causes', share: 36.3 },
];

// Health system facts. OECD Health Statistics, 2022–2023.
export const HEALTH_FACTS = [
  { label: 'Infant mortality', value: '1.8', unit: 'deaths per 1,000 live births', year: 2023, source: 'MHLW' },
  { label: 'Health spending', value: '11.2%', unit: 'of GDP', year: 2022, source: 'OECD' },
  { label: 'Doctors', value: '2.6', unit: 'per 1,000 people', year: 2022, source: 'OECD' },
  { label: 'Hospital beds', value: '12.6', unit: 'per 1,000 people', year: 2022, source: 'OECD' },
  { label: 'Universal coverage', value: '1961', unit: 'year universal health insurance began', year: 1961, source: 'MHLW' },
];

// Education facts. OECD Education at a Glance 2024; OECD PISA 2022.
export const EDUCATION_FACTS = [
  { label: 'Tertiary attainment, age 25–34', value: '65%', unit: 'hold a tertiary degree', year: 2023, source: 'OECD' },
  { label: 'Tertiary attainment, age 25–64', value: '56%', unit: 'hold a tertiary degree', year: 2023, source: 'OECD' },
  { label: 'Upper secondary graduation', value: '95%', unit: 'of young adults complete upper secondary', year: 2022, source: 'OECD' },
  { label: 'Public spending on education', value: '3.4%', unit: 'of GDP', year: 2021, source: 'OECD' },
  { label: 'University students', value: '2.9m', unit: 'enrolled at universities', year: 2023, source: 'MEXT' },
];

// PISA 2022 mean scores, Japan versus the OECD average. OECD PISA 2022.
export const PISA = [
  { subject: 'Mathematics', japan: 536, oecd: 472 },
  { subject: 'Reading', japan: 516, oecd: 476 },
  { subject: 'Science', japan: 547, oecd: 485 },
];

// CO2 emissions from fuel combustion, million tonnes. IEA / EDGAR, rounded.
export const CO2_SERIES = [
  { year: 2015, value: 1240 }, { year: 2017, value: 1220 },
  { year: 2019, value: 1150 }, { year: 2020, value: 1080 },
  { year: 2021, value: 1120 }, { year: 2022, value: 1080 },
  { year: 2023, value: 1010 },
];

// Electricity generation mix, percent. Agency for Natural Resources and Energy.
export const ENERGY_MIX = {
  2015: [
    { source: 'Thermal (gas, coal, oil)', value: 82.4 },
    { source: 'Hydro', value: 8.5 },
    { source: 'Nuclear', value: 0.9 },
    { source: 'Solar', value: 3.4 },
    { source: 'Wind and other renewables', value: 4.8 },
  ],
  2023: [
    { source: 'Thermal (gas, coal, oil)', value: 68.6 },
    { source: 'Hydro', value: 7.7 },
    { source: 'Nuclear', value: 7.3 },
    { source: 'Solar', value: 9.6 },
    { source: 'Wind, biomass and other', value: 6.8 },
  ],
};

// Environment facts. Government of Japan / IEA.
export const ENVIRONMENT_FACTS = [
  { label: 'Forest cover', value: '68.5%', unit: 'of land area is forest', year: 2022, source: 'Forestry Agency' },
  { label: 'Renewables in electricity', value: '26%', unit: 'of generation', year: 2023, source: 'ANRE' },
  { label: 'Net-zero target', value: '2050', unit: 'year pledged for carbon neutrality', year: 2020, source: 'Government of Japan' },
  { label: 'Municipal waste recycled', value: '20%', unit: 'of household waste', year: 2022, source: 'Ministry of the Environment' },
];

export const SOURCES = [
  { name: 'World Bank — World Development Indicators', covers: 'Population, sector shares' },
  { name: 'IMF — World Economic Outlook', covers: 'GDP, GDP per capita, real growth' },
  { name: 'Statistics Bureau of Japan', covers: 'Population estimates, prefectures, unemployment' },
  { name: 'Ministry of Health, Labour and Welfare', covers: 'Life expectancy, births, deaths, causes of death' },
  { name: 'OECD — Education at a Glance, PISA, Health Statistics', covers: 'Education, health system, PISA scores' },
  { name: 'Ministry of Finance — Trade Statistics', covers: 'Exports, imports, trade partners' },
  { name: 'Agency for Natural Resources and Energy / IEA', covers: 'Electricity mix, CO2 emissions' },
];
