export default {
  gravity: 11.27,
  temp: '−218 to −201 °C at 0.1 to 1 bar',
  layers: ['Hydrogen envelope', 'Hot dense fluid model', 'Rocky center'],
  intro: [
    'Neptune is the outermost planet. Even in weak sunlight, this ice giant drives the fastest winds measured on any planet in our solar system.',
  ],
  conditions: [
    'From a capsule above Neptune, the Sun would look like an intensely bright point. White clouds would cast shadows onto the blue haze below. By following those clouds, observers can measure winds faster than the speed of sound in air on Earth.',
    'A balloon would move with the current, but crossing into a neighboring stream could put great strain on it. Deeper down, rising temperature and pressure would destroy an unprotected probe. As on Uranus, there is no clear surface where the atmosphere ends and the interior begins.',
  ],
  atmosphere: [
    'By volume, estimates give about 80% hydrogen, 19% helium and roughly 1.5% methane, with uncertainties in all three figures. Methane absorbs red sunlight. Differences in haze also affect the color. Some of the familiar deep blue photographs were processed to make weather features easier to see.',
    'Dark oval storms can appear and disappear over several years. High, bright clouds form when gas forced upward around a vortex cools enough for methane to condense. Heat escaping from inside the planet may help keep this weather moving.',
  ],
  inside: [
    'Models often show a rocky center under a deep mixture rich in water, methane and ammonia. Despite the name ice giant, much of this material could be hot and fluid under immense pressure. The relative amounts of rock and water are uncertain.',
    'The magnetic field is tilted and displaced from the center. This suggests that moving, electrically conducting material might occupy a shell instead of being concentrated deep in a central core.',
  ],
  history: [
    'Neptune assembled about 4.5 billion years ago. There was relatively little solid material so far from the young Sun, making rapid growth difficult. One explanation is that the planet formed closer in and migrated outward through a disk of smaller icy objects.',
    'Its moving gravity could scatter some of those objects and trap others in repeating patterns. Pluto still completes two trips around the Sun while Neptune makes three, a rhythm that keeps the neighbors safely apart.',
  ],
  exploration: [
    'In 1989 Voyager 2 photographed a huge dark storm and watched clouds move across the planet. It also found active plumes on Triton.',
    'Later Hubble images showed the original dark spot had disappeared and other storms had formed. Webb’s infrared view separates bright methane clouds from the much darker disk and brings faint rings into view. Voyager remains the only spacecraft to have flown past.',
  ],
  unknown: [
    'What sets the speed of the winds? Why do some dark storms drift toward the equator and vanish while others change direction?',
  ],
  moons: [
    'Triton orbits backward and may once have been an independent icy world. Its capture could have disrupted an earlier family of satellites.',
  ],
  rings: [
    'Dusty rings surround the planet. Several stretches of the outer Adams ring are unusually bright. The particles in these arcs would gradually spread out if left alone. Gravitational interactions with the moon Galatea may help keep them together.',
  ],
  sources: [
    'https://science.nasa.gov/neptune/facts/',
    'https://nssdc.gsfc.nasa.gov/planetary/factsheet/neptunefact.html',
    'https://spaceplace.nasa.gov/how-many-moons/en/',
    'https://science.nasa.gov/mission/voyager/voyager-2/',
    'https://science.nasa.gov/missions/hubble/hubble-tracks-the-lifecycle-of-giant-storms-on-neptune/',
    'https://science.nasa.gov/missions/webb/new-webb-image-captures-clearest-view-of-neptunes-rings-in-decades/',
  ],
}

export const satellites = {
  proteus: {
    gm: 2.58342,
    discovery: 'Voyager 2 imaging team, 1989',
    temp: 'No dependable global range',
    tags: ['shape'],
    summary: 'Dark, angular terrain close to Neptune.',
    intro: [
      'Proteus is one of the largest moons in the solar system that still looks conspicuously irregular. Despite its size, it escaped discovery for years because it reflects so little light and orbits close to bright Neptune.',
    ],
    conditions: [
      'A huge crater dominates part of the battered landscape. A visitor on a broad, nearly flat face might see the terrain angle away sharply toward the next one. There is no known substantial atmosphere. Sunlight is faint, the surface is intensely cold and a suit would have to supply heat and pressure. Walking would require short, careful steps.',
    ],
    inside: [
      'A mixture of ice and rock is plausible. Its uneven outline shows that material inside has been strong enough to resist settling into a sphere. The proportions of its ingredients remain uncertain.',
    ],
    why: [
      'Proteus helps locate the transition between small bodies that keep their irregular shapes and larger ones that gravity pulls round.',
    ],
    exploration: [
      'Voyager 2 discovered Proteus in 1989. Its images remain the main evidence for the shape and great impact basin.',
    ],
    sources: [
      'https://science.nasa.gov/neptune/moons/proteus/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/mission/voyager/voyager-2/',
    ],
  },
  triton: {
    gm: 1428.49546,
    discovery: 'William Lassell, 1846',
    temp: 'Around −235 °C',
    tags: ['active'],
    summary: 'Nitrogen frost and dark streaks from observed plumes.',
    intro: [
      'Triton is the only large moon that orbits its planet backward. Its orbit suggests that Neptune captured an independent icy body, perhaps one that formed in the same region as Pluto.',
    ],
    conditions: [
      'A visitor might cross frozen nitrogen and then reach ridges that resemble the skin of a cantaloupe. A very thin nitrogen atmosphere moves fine particles but supplies far too little pressure for a person. Voyager saw dark columns rising above the polar cap. Sunlight warming gas beneath a translucent slab of ice could power these eruptions. Whether any particular vent is active today is unknown.',
    ],
    inside: [
      'The density suggests a rocky interior beneath water ice. After capture, tides would have released heat as the orbit became more circular. Scientists are investigating whether enough heat remains to keep water liquid underground.',
    ],
    why: [
      'Comparing Triton with Pluto helps separate the effects of formation far from the Sun from the later influence of a giant planet.',
    ],
    exploration: [
      'Voyager 2 photographed the plumes in 1989. The movie uses those observations to reconstruct the encounter.',
    ],
    sources: [
      'https://science.nasa.gov/neptune/moons/triton/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/mission/voyager/voyager-2/',
    ],
  },
  nereid: {
    gm: null,
    discovery: 'Gerard Kuiper, 1949',
    temp: 'No dependable global range',
    tags: [],
    summary: 'A distant satellite with a highly stretched orbit.',
    intro: [
      'Nereid moves between very different neighborhoods of Neptune. Along its elongated orbit it comes much closer to the planet at one end of its journey than at the other.',
    ],
    conditions: [
      'From the surface, Neptune would grow and shrink dramatically in the sky. The distance to the Sun changes comparatively little, so the sunlight would remain weak. No substantial atmosphere has been detected. A visitor would need heating, pressure and a way to secure equipment in very low gravity. The detailed slopes, craters and even the exact outline are poorly known.',
    ],
    inside: [
      'Reflected light gives clues about the outside. It tells us little about how much rock lies beneath any ice or how loosely the pieces fit together. Mass measurements are too uncertain for a useful surface gravity estimate.',
    ],
    why: [
      'Nereid could be a captured body or an earlier moon pushed outward during Triton’s arrival. Its orbit preserves clues to that disruption.',
    ],
    exploration: [
      'Voyager 2 saw Nereid only from far away in 1989. Telescope observations continue to constrain its rotation and path.',
    ],
    sources: [
      'https://science.nasa.gov/neptune/moons/nereid/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/mission/voyager/voyager-2/',
    ],
  },
}
