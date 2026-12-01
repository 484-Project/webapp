export function valueAt(country, yearIndex, gas) {
  if (!country) return null
  if (gas === 'all') return country.total[yearIndex]
  return Object.values(country.series).reduce(
    (sum, gases) => sum + (gases[gas]?.[yearIndex] || 0),
    0,
  )
}

export function sectorsAt(country, yearIndex, gas, sectorNames) {
  const rows = sectorNames.map((name) => {
    const gases = country.series[name]
    const value =
      gas === 'all'
        ? Object.values(gases).reduce((sum, series) => sum + (series[yearIndex] || 0), 0)
        : gases[gas]?.[yearIndex] || 0
    return { name, value }
  })
  const total = rows.reduce((sum, row) => sum + row.value, 0)
  return rows
    .map((row) => ({ ...row, share: total ? row.value / total : 0 }))
    .sort((a, b) => b.value - a.value)
}

export function formatMt(value) {
  if (value == null || Number.isNaN(value)) return '—'
  return value.toLocaleString(undefined, { maximumFractionDigits: 1 })
}

export function formatScale(value) {
  if (value == null || Number.isNaN(value)) return '—'
  const digits = value < 10 ? 2 : 1
  return value.toLocaleString(undefined, { maximumFractionDigits: digits })
}

export function unitLabel(gas) {
  if (gas === 'CO2') return 'million tonnes of CO₂'
  return 'million tonnes of CO₂ equivalent'
}

// One hue: pale clay for low emissions, deep rust for the highest.
// Log scale so small countries stay distinguishable from the largest emitters.
const LOW = [255, 228, 196]
const HIGH = [196, 86, 42]
const rgb = ([r, g, b]) => `rgb(${r}, ${g}, ${b})`

export const emissionRamp = {
  low: rgb(LOW),
  high: rgb(HIGH),
  none: 'rgba(86, 98, 108, 0.72)',
}

export function emissionColor(value, max) {
  if (value == null || value <= 0 || !max) return 'rgba(86, 98, 108, 0.72)'
  const t = Math.min(1, Math.log1p(value) / Math.log1p(max))
  const channel = (from, to) => Math.round(from + (to - from) * t)
  return rgb([channel(LOW[0], HIGH[0]), channel(LOW[1], HIGH[1]), channel(LOW[2], HIGH[2])])
}
