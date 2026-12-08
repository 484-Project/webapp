// Short summaries of each gas, based on U.S. government sources (NOAA, EPA).
export const GAS_INFO = {
  all: {
    summary:
      'Greenhouse gases trap heat in the atmosphere. Rising levels are warming the planet, driving more extreme heat, heavier rainfall and drought, sea level rise and ocean acidification. These changes threaten health, food and water supplies, and ecosystems. Gases other than CO₂ are converted to the amount of CO₂ that would cause the same warming.',
    source: 'NOAA Climate.gov',
    url: 'https://www.climate.gov/news-features/understanding-climate/climate-change-atmospheric-carbon-dioxide',
  },
  CO2: {
    summary:
      'Carbon dioxide is the most important long-lived greenhouse gas. It comes mainly from burning coal, oil and gas, and from deforestation. Much of it stays in the air for centuries, and the ocean absorbs part of it, making seawater more acidic.',
    source: 'NOAA Climate.gov',
    url: 'https://www.climate.gov/news-features/understanding-climate/climate-change-atmospheric-carbon-dioxide',
  },
  CH4: {
    summary:
      'Methane traps far more heat than CO₂ per tonne but breaks down in about a decade. It comes from oil and gas systems, livestock, landfills, rice farming and wetlands. Cutting methane is one of the fastest ways to slow near-term warming.',
    source: 'NOAA Global Monitoring Laboratory',
    url: 'https://gml.noaa.gov/ccgg/trends_ch4/',
  },
  N2O: {
    summary:
      'Nitrous oxide is about 270 times more warming than CO₂ per tonne over 100 years and lasts more than a century. It comes mostly from fertilized soils and manure, plus fuel combustion and industry. It also damages the ozone layer.',
    source: 'U.S. EPA',
    url: 'https://www.epa.gov/ghgemissions/overview-greenhouse-gases',
  },
  'F-gases': {
    summary:
      'Fluorinated gases (HFCs, PFCs, SF₆, NF₃) are human-made gases used in refrigeration, air conditioning, electronics and electrical equipment. They are released in small amounts but can be thousands of times more warming than CO₂, and some last for thousands of years.',
    source: 'U.S. EPA',
    url: 'https://www.epa.gov/ghgemissions/overview-greenhouse-gases',
  },
}
