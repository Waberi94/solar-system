export default {
  gravity: 3.73,
  temp: '−143 to 20 °C',
  layers: ['Basaltic crust', 'Rocky mantle', 'Metal-rich core'],
  intro: [
    'Mars is a cold desert where river channels end in dry lake beds. Rust in its dust colors the ground and tints the sky.',
  ],
  conditions: [
    'Step out of a lander near the equator and the soil could feel warm through a boot while the air around your helmet stays below freezing. The thin gas carries heat poorly and the ground loses warmth quickly after sunset.',
    'A pressure suit would supply oxygen and keep water in your body from boiling at the low outside pressure. Over a longer stay you would need shelter from radiation. A layer of soil over a habitat could help.',
    'Beyond the landing site lie plains of volcanic rock, immense canyons and layered polar caps where ice records earlier climates.',
  ],
  atmosphere: [
    'About 95% of the air is carbon dioxide, with roughly 2.6% nitrogen and 1.9% argon. In winter carbon dioxide freezes onto the polar caps. When sunlight returns, the frost turns straight back into gas, changing atmospheric pressure across the planet.',
    'Dust devils leave winding tracks as they strip bright powder from darker ground. Larger storms can spread around the globe and cut the sunlight reaching a rover’s solar panels. The wind has relatively little force because the air is so thin.',
  ],
  inside: [
    'A rocky crust covers a mantle and a dense core containing iron and lighter elements. Seismic waves from marsquakes and impacts give clues to the depth of those layers. Scientists are still refining how much molten rock sits above the core.',
    'Magnetized patches of ancient crust suggest that motion deep inside Mars once sustained a global magnetic field. Today only local remnants survive.',
  ],
  history: [
    'Mars assembled about 4.5 billion years ago. Lava built broad volcanoes as water carved valleys and deposited fans of gravel and fine sediment. Rounded pebbles tell us that flowing water once rolled stones along streambeds.',
    'As the planet cooled and gas escaped into space, long-lived lakes became harder to sustain. Much of the water we see now is locked in ice at the poles or buried beneath soil. Some also survives in the structures of minerals.',
  ],
  exploration: [
    'Viking’s two landers reached the ground in 1976. Curiosity landed in 2012 and found evidence for ancient lake environments in Gale Crater. Perseverance arrived in 2021 to explore Jezero’s delta and collect samples.',
    'Both rovers reported new science in December 2026. InSight recorded marsquakes that let scientists probe the interior. NASA announced the end of the MAVEN mission in 2026 after its measurements showed how sunlight and the solar wind help strip gas from Mars.',
  ],
  unknown: [
    'How long did the wet intervals last? Could ancient sediments preserve a recognizable trace of microbial life?',
  ],
  moons: [
    'Phobos circles so quickly that it rises in the west and sets in the east. Smaller Deimos travels farther out. Both have dark, battered surfaces that may help distinguish between capture and formation from impact debris.',
  ],
  sources: [
    'https://science.nasa.gov/mars/facts/',
    'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html',
    'https://spaceplace.nasa.gov/how-many-moons/en/',
    'https://science.nasa.gov/mission/viking/viking-50-years-on-mars/',
    'https://www.nasa.gov/solar-system/planets/mars/nasas-mars-rovers-close-out-year-of-records-new-science/',
    'https://www.nasa.gov/news-release/nasa-says-farewell-to-maven-mars-mission-hosts-media-call-today-/',
    'https://science.nasa.gov/mission/insight/',
  ],
}

export const satellites = {
  phobos: {
    gm: 0.0007087,
    discovery: 'Asaph Hall, 1877',
    temp: '−112 to −4 °C in sampled areas',
    tags: ['shape'],
    summary: 'Grooved rock in a fast, shrinking orbit.',
    intro: [
      'Phobos is the larger of the two Martian moons. It travels so close to Mars that the planet would fill a huge patch of sky above its inward-facing side.',
    ],
    conditions: [
      'Grooves cross a dark landscape covered in loose material. The giant crater Stickney takes a deep bite out of one end. With virtually no air, temperatures drop rapidly across the boundary between daylight and shadow. A step taken with too much force could turn into an unexpectedly long hop.',
    ],
    inside: [
      'The moon’s low density suggests open spaces between blocks of material. Scientists debate whether stresses from Mars or debris from impacts account for the grooves.',
    ],
    why: [
      'Tides are pulling Phobos inward. Eventually Mars may tear it into a temporary ring or the moon may strike the planet. Its behavior tells us how weak bodies respond to tidal stress.',
    ],
    exploration: [
      'Viking orbiters photographed the grooves. Mars Reconnaissance Orbiter later resolved streaks on crater walls where loose material appears to have slid downslope.',
    ],
    sources: [
      'https://science.nasa.gov/mars/moons/phobos/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
    ],
  },
  deimos: {
    gm: 0.0000962,
    discovery: 'Asaph Hall, 1877',
    temp: 'No dependable global range',
    tags: ['shape'],
    summary: 'A quiet, dusty surface with very weak gravity.',
    intro: [
      'Deimos looks like a lumpy pebble even in some spacecraft views. It travels much farther out than Phobos and drifts slowly across the sky as seen from Mars.',
    ],
    conditions: [
      'The outlines of craters look surprisingly soft. Powdery debris partly fills low spots and drapes over rough ground. An astronaut would need anchors to work safely. A vigorous push could send a tool sailing out of reach, with no atmospheric drag to slow it. Bare ground faces direct solar radiation.',
    ],
    inside: [
      'Its dark color resembles that of some carbon-rich asteroids. Low density could reflect a loose collection of pieces or a mixture of different materials. No lander has sampled the interior.',
    ],
    why: [
      'Its nearly circular orbit close to the equatorial plane is hard to explain with simple capture. Comparing its minerals with those of Mars could test whether a collision produced both moons.',
    ],
    exploration: [
      'Viking photographed the surface at close range. Later observations from Mars orbit have helped researchers study its color, motion and relationship to Phobos.',
    ],
    sources: [
      'https://science.nasa.gov/mars/moons/deimos/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
    ],
  },
}
