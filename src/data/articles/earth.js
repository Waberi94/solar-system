export default {
  gravity: 9.82,
  temp: '−89.2 to 56.7 °C recorded air extremes',
  layers: ['Thin crust', 'Rocky mantle', 'Liquid outer core', 'Solid inner core'],
  intro: [
    'Earth is the only world where we know life exists. From orbit, a blue ocean stretches between continents beneath moving bands of white clouds.',
  ],
  conditions: [
    'Stand on a beach and you can see several parts of the planet exchanging material at once. Waves grind rock into grains. Wind carries spray inland. Water evaporates, feeds clouds and returns as rain that wears down distant hills. Rivers carry the sediment back to the sea.',
    'Oceans cover about 71% of the surface and store enough heat to soften temperature swings along many coasts. A visitor from the Moon would notice the weight of their own body, the sound of the surf and the blue light scattered across the sky.',
    'Even here, conditions vary enormously between sea level, mountain summits and the polar plateaus.',
  ],
  atmosphere: [
    'Dry air near sea level contains about 78% nitrogen, 21% oxygen and almost 1% argon. The amount of water vapor changes from place to place. Water vapor and carbon dioxide absorb some of the heat radiated by the ground. This natural greenhouse effect helps keep the oceans liquid. Adding more greenhouse gases changes the balance between energy coming in and going out.',
    'Uneven solar heating drives winds, and the planet’s rotation bends their paths. Tilt brings each hemisphere longer, brighter days in its summer.',
  ],
  inside: [
    'A thin crust and the stiff top of the mantle form plates that move over hotter rock. The mantle is mostly solid, yet over geological time it flows. Deeper down, a liquid outer core rich in iron surrounds a solid inner core.',
    'We can tell because different kinds of earthquake waves bend or disappear as they cross these boundaries. Circulating metal generates a magnetic field that steers many incoming charged particles around the planet.',
  ],
  history: [
    'Earth assembled about 4.5 billion years ago. Impacts heated the growing planet, and dense metal settled inward. As the surface cooled, water could collect in low areas.',
    'Life changed the air as organisms used sunlight to make food and released oxygen. Plates continue to rebuild the surface. Fresh crust forms along ocean ridges while old seafloor sinks back into the mantle at trenches. This recycling has erased much of the record of Earth’s earliest impacts.',
  ],
  exploration: [
    'Landsat 1 launched in 1972 and began a long record of the changing land surface. Matching images taken years apart reveals shrinking glaciers, expanding cities and the changing courses of rivers.',
    'Terra, launched in 1999, brought several instruments together to measure clouds, vegetation, ocean conditions and the energy Earth sends back to space. Field observations help scientists interpret the signals recorded from orbit.',
  ],
  unknown: [
    'How did the earliest living systems arise? How quickly will ice sheets respond to warmer air and oceans?',
  ],
  moons: [
    'Our Moon raises ocean tides and helps steady Earth’s tilt. Its cratered highlands preserve a history of impacts that wind, water and moving plates have largely erased here.',
  ],
  sources: [
    'https://science.nasa.gov/earth/facts/',
    'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html',
    'https://spaceplace.nasa.gov/how-many-moons/en/',
    'https://science.nasa.gov/solar-system/temperatures-across-our-solar-system/',
    'https://science.nasa.gov/mission/landsat-1/',
    'https://science.nasa.gov/mission/terra/',
  ],
}

export const satellites = {
  moon: {
    gm: 4902.8,
    discovery: 'Known since prehistoric times',
    temp: '−173 to 127 °C, colder in polar shadows',
    tags: [],
    summary: 'Dusty plains, sharp shadows and ice in polar darkness.',
    intro: [
      'The Moon always turns nearly the same face toward Earth. Dark patches visible from your backyard are old lava plains that filled enormous impact basins.',
    ],
    conditions: [
      'A boot sinks into fine, abrasive dust. Without substantial air to scatter light, the sky stays black at noon and shadows have sharp edges. The tenuous exosphere offers no protection against solar particles or tiny incoming rocks. A long lunar night follows the equally long day.',
    ],
    inside: [
      'Apollo seismometers recorded moonquakes. The signals suggest a small metallic core, a thick rocky mantle and a crust that is thicker on the far side. Ice survives in permanently shadowed hollows near the poles.',
    ],
    why: [
      'The Moon stores a record of early impacts. Comparing craters with the ages of returned rocks helps scientists estimate ages on worlds where no one has collected samples.',
    ],
    exploration: [
      'Apollo 11 brought astronauts to the surface in 1969. Lunar Reconnaissance Orbiter has mapped possible landing sites. In April 2026 the Artemis II crew flew around the Moon and returned to Earth.',
    ],
    sources: [
      'https://science.nasa.gov/moon/facts/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://www.nasa.gov/mission/artemis-ii/',
      'https://www.nasa.gov/missions/apollo/apollo-11/apollo-11-mission-overview/',
    ],
  },
}
