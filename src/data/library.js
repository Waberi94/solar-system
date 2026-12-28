import { planets } from './bodies.js'
export const counts = {
  mercury: 0,
  venus: 0,
  earth: 1,
  mars: 2,
  jupiter: 115,
  saturn: 293,
  uranus: 29,
  neptune: 16,
  pluto: 5,
}
export const total = planets.slice(1, -1).reduce((n, p) => n + counts[p.id], 0)
export const countSource = 'https://spaceplace.nasa.gov/how-many-moons/en/'
export const loadSystem = (id) => import(`./articles/${id}.js`)
export async function article(b) {
  const system = await loadSystem(b.parent || b.id)
  return b.parent ? system.satellites[b.id] : system.default
}
export const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 })
export function formatDiameter(b) {
  const km = b.radius * 2
  const digits = km < 100 ? 1 : 0
  return km.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }) + ' km'
}
export function facts(b, a) {
  const diameter = formatDiameter(b)
  if (b.parent)
    return {
      'Mean diameter': diameter,
      ['Orbit from ' + planets.find((p) => p.id === b.parent).name]: fmt(b.distance) + ' km',
      'Orbital period': Math.abs(b.orbit) + ' days' + (b.orbit < 0 ? ' · retrograde' : ''),
      Gravity: a.gm
        ? '≈ ' + Number(((1000 * a.gm) / b.radius ** 2).toPrecision(2)) + ' m/s²'
        : 'Uncertain',
      'Surface temperature': a.temp,
      'Discovered by': a.discovery,
    }
  const sun = b.id === 'sun',
    earth = planets[3],
    min = (sun ? earth : b).distance / 299792.458 / 60
  return {
    'Mean diameter': diameter + ' · ' + Number((b.radius / earth.radius).toPrecision(3)) + '× Earth',
    [sun ? 'Distance to Earth' : 'Distance from Sun']:
      fmt((sun ? earth : b).distance) + ' km · ' + fmt((sun ? earth : b).distance / 149597870.7) + ' AU',
    'Sidereal rotation':
      (Math.abs(b.spin) < 2 ? fmt(Math.abs(b.spin) * 24) + ' hours' : fmt(Math.abs(b.spin)) + ' days') +
      (b.spin < 0 ? ' · retrograde' : '') +
      (sun ? ' · reference rate' : ''),
    ...(['mercury', 'venus', 'earth', 'mars'].includes(b.id)
      ? {
          'Solar day': {
            mercury: '176 Earth days',
            venus: '116.75 Earth days',
            earth: '24 hours',
            mars: '24 h 40 min',
          }[b.id],
        }
      : {}),
    [sun ? 'Galactic orbit' : 'Year']: sun
      ? 'About 230 million years'
      : b.orbit < 730
        ? fmt(b.orbit) + ' Earth days'
        : fmt(b.orbit / earth.orbit) + ' Earth years',
    ['Gravity' + (a.rings ? ' at 1 bar' : '')]:
      a.gravity +
      ' m/s² · 70 kg feels like ' +
      fmt(Math.round(((70 * a.gravity) / 9.82) * 10) / 10) +
      ' kg on Earth',
    Temperature: a.temp,
    'Axial tilt': b.tilt + '°' + (sun ? ' to the ecliptic' : ''),
    Moons: counts[b.id] ?? 'None',
    [sun ? 'Light to Earth' : 'Light from Sun']: fmt(min) + ' minutes',
  }
}
