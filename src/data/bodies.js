import { asset } from './asset.js'

// Mean radii and semimajor axes in km. Sidereal periods in Earth days.
// Negative = retrograde. Tilt is relative to the orbital normal, in degrees.
// null is unknown or variable, rendered as neutral. Sources in public/CREDITS.md.
export const planets = [],
  bodies = new Map()
function add(
  name,
  radius,
  distance,
  orbit,
  spin,
  tilt,
  accent,
  description,
  size,
  phase,
  parent,
  illustrative = false,
) {
  const id = name.toLowerCase()
  const path = parent ? parent + '/' + id : id
  const body = {
    name,
    id,
    path,
    radius,
    distance,
    orbit,
    spin,
    tilt,
    accent: '#' + accent,
    description,
    size,
    phase,
    parent,
    partialMap: 'pluto triton charon miranda ariel umbriel titania oberon europa phoebe titan'
      .split(' ')
      .includes(id),
    moons: [],
    texture: illustrative ? null : asset('textures/' + id + '.jpg'),
    textureKind: illustrative ? 'illustrative' : 'map',
  }
  bodies.set(path, body)
  if (parent) bodies.get(parent).moons.push(body)
  else planets.push(body)
}
add('Sun', 695700, 0, null, 25.38, 7.25, 'ffb657', 'The star at the heart of our solar system.', 63, 0)
add(
  'Mercury',
  2439.4,
  57909000,
  87.969,
  58.646,
  0.034,
  'c6b8a7',
  'The smallest planet and the closest to the Sun.',
  10,
  3.44,
)
add(
  'Venus',
  6051.8,
  108210000,
  224.701,
  -243.025,
  177.36,
  'e5b572',
  'A rocky world hidden beneath clouds of sulfuric acid.',
  17,
  5.22,
)
add(
  'Earth',
  6371,
  149598000,
  365.256,
  0.99727,
  23.44,
  '70b5ff',
  'Our ocean planet and the only known home of life.',
  20,
  0.42,
)
add(
  'Mars',
  3389.5,
  227956000,
  686.98,
  1.02596,
  25.19,
  'ed865d',
  'A cold desert world colored red by iron oxides.',
  14,
  2.37,
)
add(
  'Jupiter',
  69911,
  778479000,
  4332.59,
  0.41354,
  3.13,
  'e6b58e',
  'The largest planet, home to the Great Red Spot.',
  48,
  3.81,
)
add(
  'Saturn',
  58232,
  1432041000,
  10759.22,
  0.444,
  26.73,
  'e8cc92',
  'A gas giant encircled by rings of ice and rock.',
  37,
  5.94,
)
add(
  'Uranus',
  25362,
  2867043000,
  30688.5,
  -0.71833,
  97.77,
  '99dce2',
  'An ice giant that spins on its side.',
  26,
  1.1,
)
add(
  'Neptune',
  24622,
  4514953000,
  60182,
  0.67125,
  28.32,
  '769bff',
  'The most distant planet, swept by supersonic winds.',
  25,
  2.94,
)
add(
  'Pluto',
  1188.3,
  5906440000,
  90560,
  -6.3872,
  119.51,
  'dab49c',
  'A dwarf planet in the Kuiper Belt.',
  11,
  5.03,
)

function moons(parent, rows) {
  for (const [name, r, d, p, color, desc, illustrative = false, spin = Math.abs(p), tilt = null] of rows)
    add(name, r, d, p, spin, tilt, color, desc, null, null, parent, illustrative)
}
moons('earth', [
  ['Moon', 1737.4, 384400, 27.32166, 'd3cfc8', 'Earth’s only natural satellite.', false, 27.32166, 6.68],
])
moons('mars', [
  ['Phobos', 11.08, 9375, 0.31891, 'b49b88', 'A small moon spiraling slowly toward Mars.'],
  ['Deimos', 6.2, 23457, 1.26244, 'cab6a6', 'The smaller and more distant of Mars’s two moons.'],
])
moons('jupiter', [
  ['Amalthea', 83.5, 181400, 0.49818, 'b46549', 'A reddish moon inside the orbit of Io.', true],
  ['Io', 1821.49, 421800, 1.76914, 'e8cc63', 'The most volcanically active world in the solar system.'],
  [
    'Europa',
    1560.8,
    671100,
    3.55118,
    'dbc3a5',
    'An icy shell crisscrossed by fractures may hide a deep ocean.',
  ],
  ['Ganymede', 2631.2, 1070400, 7.15455, 'cbb69e', 'The largest moon in the solar system.'],
  [
    'Callisto',
    2410.3,
    1882700,
    16.689,
    'b6ada4',
    'An ancient surface scarred by billions of years of impacts.',
  ],
])
moons('saturn', [
  ['Mimas', 198.2, 186000, 0.94242, 'bfc0c2', 'A small icy moon with an enormous impact crater.'],
  ['Enceladus', 252.1, 238400, 1.37022, 'cfe6f5', 'Jets of ice and vapor erupt from its south pole.'],
  ['Tethys', 531.1, 295000, 1.8878, 'd5dedd', 'A bright moon made almost entirely of water ice.'],
  ['Dione', 561.4, 377700, 2.73692, 'cecac3', 'Bright ice cliffs cut across its cratered surface.'],
  ['Rhea', 763.5, 527200, 4.51821, 'c4bdb2', 'Saturn’s second-largest moon.'],
  [
    'Titan',
    2574.76,
    1221900,
    15.94542,
    'ffbe63',
    'Lakes of liquid methane lie beneath a thick orange haze.',
    false,
    15.94542,
    0.32,
  ],
  [
    'Hyperion',
    135,
    1481500,
    21.277,
    'c4a386',
    'A porous, sponge-like moon that tumbles chaotically.',
    true,
    13,
  ],
  ['Iapetus', 734.3, 3561700, 79.3215, 'c7b6a1', 'A two-toned moon with a ridge around its equator.'],
  [
    'Phoebe',
    106.5,
    12929400,
    -550.48,
    'a7998e',
    'A dark outer moon travelling against Saturn’s rotation.',
    false,
    0.3864,
  ],
])
moons('uranus', [
  ['Miranda', 235.8, 129846, 1.41348, 'c3bfba', 'A patchwork of enormous cliffs and grooved terrain.'],
  ['Ariel', 578.9, 190929, 2.52038, 'd5d6de', 'A bright icy world crossed by deep valleys.'],
  ['Umbriel', 584.7, 265986, 4.14418, 'a8a3a1', 'The darkest of Uranus’s five major moons.'],
  ['Titania', 788.9, 436298, 8.70587, 'c8bfbb', 'The largest moon of Uranus.'],
  ['Oberon', 761.4, 583511, 13.4632, 'bba99c', 'The outermost of Uranus’s five major moons.'],
])
moons('neptune', [
  ['Proteus', 208, 117700, 1.12232, '9c948b', 'A dark, uneven world orbiting close to Neptune.', true],
  ['Triton', 1352.6, 354800, -5.87685, 'ecc4af', 'A frozen moon that orbits Neptune backwards.'],
  ['Nereid', 170, 5513900, 360.13, 'bbb5ad', 'A distant moon on a highly elongated orbit.', true, 0.483],
])
moons('pluto', [
  ['Charon', 606, 19600, 6.38723, 'c4b7af', 'Pluto’s largest moon is half its diameter.'],
  [
    'Nix',
    18,
    49300,
    24.855,
    'dbd7d1',
    'A small, elongated moon with a reddish crater.',
    true,
    1.829,
    132,
  ],
  [
    'Hydra',
    18.5,
    65200,
    38.202,
    'd0cdc9',
    'Pluto’s outermost moon spins surprisingly fast.',
    true,
    0.4295,
    110,
  ],
])
for (const planet of planets) planet.moons.sort((a, b) => a.distance - b.distance)
