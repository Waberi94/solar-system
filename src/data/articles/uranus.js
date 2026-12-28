export default {
  gravity: 9.01,
  temp: '−220 to −197 °C at 0.1 to 1 bar',
  layers: ['Hydrogen envelope', 'Water-rich fluid model', 'Rocky center'],
  intro: [
    'Uranus is an ice giant spinning nearly on its side. Each pole spends years in sunlight followed by years in darkness.',
  ],
  conditions: [
    'Imagine floating above the summer pole. The Sun would trace a circle in the sky without setting, day after day, for years. By the time the opposite pole turned toward the Sun, decades would have passed.',
    'The pale blue disk below you might look calm in visible light. In infrared pictures bright clouds stand out over a deeper haze.',
    'A descent would carry you through layers of freezing gas toward a hot, compressed interior. There is no firm surface. The label “ice giant” refers to ingredients that could freeze in the cold outer solar system during formation.',
  ],
  atmosphere: [
    'The upper atmosphere is about 82.5% hydrogen, 15.2% helium and 2.3% methane by volume. Methane absorbs red light, helping give the planet its blue-green appearance. Some of that methane freezes into clouds. Bands of wind flow in different directions at different latitudes.',
    'Around the sunlit pole a bright cap develops and changes with the seasons. Parts of the atmosphere can cool to about −224 °C, even colder than similar regions on more distant Neptune.',
  ],
  inside: [
    'A common model places a thick layer rich in water, methane and ammonia below the gas. At high pressure those ingredients could form exotic hot fluids above a rocky center. Other mixtures of rock and water might fit the same gravity measurements.',
    'Even the magnetic field offers a puzzle. Its axis leans steeply away from the spin axis and the field appears offset from the center. Circulation in a conducting shell relatively far out in the planet could help explain that geometry.',
  ],
  history: [
    'Uranus formed roughly 4.5 billion years ago. Models suggest it grew closer to the Sun before interactions among the giant planets shifted its orbit outward.',
    'An enormous impact could have tipped the planet onto its side. Several smaller encounters or a long gravitational interaction may also have contributed. Any explanation has to account for the way the major moons and the rings share the planet’s unusual tilt.',
  ],
  exploration: [
    'Voyager 2 flew past in 1986, measuring the magnetic field and photographing the southern sides of the large moons. It remains the only spacecraft to visit.',
    'More recently, the Webb telescope has picked out faint rings and clouds in infrared light. In 2026 scientists were still studying the proposed Uranus Orbiter and Probe. An orbiter could follow seasonal changes while an atmospheric probe measured gases below the clouds.',
  ],
  unknown: [
    'What tipped the planet over? How much heat is escaping from its interior, and how does that change with the seasons?',
  ],
  moons: [
    'Miranda’s cliffs and Ariel’s valleys suggest that even small icy moons have experienced intense internal change. Many more moons orbit inside and beyond the large satellites.',
  ],
  rings: [
    'Most of the narrow rings are dark and hard to see against the planet. Astronomers first recognized them when a distant star blinked repeatedly before and after Uranus passed in front of it. Nearby moons can help confine ring particles to narrow lanes.',
  ],
  sources: [
    'https://science.nasa.gov/uranus/facts/',
    'https://nssdc.gsfc.nasa.gov/planetary/factsheet/uranusfact.html',
    'https://spaceplace.nasa.gov/how-many-moons/en/',
    'https://science.nasa.gov/mission/voyager/voyager-2/',
    'https://ntrs.nasa.gov/citations/20260004996',
    'https://science.nasa.gov/asset/webb/uranus-nircam-image/',
  ],
}

export const satellites = {
  miranda: {
    gm: 4.3,
    discovery: 'Gerard Kuiper, 1948',
    temp: 'No dependable global range',
    tags: [],
    summary: 'Cliffs and bands of younger terrain interrupt old craters.',
    intro: [
      'Miranda is the smallest of the five large Uranian moons. Its landscape seems stitched together from pieces that aged in different ways. Oval regions of parallel ridges sit beside fields of much older craters.',
    ],
    conditions: [
      'A visitor could walk across grooves that abruptly end at the edge of another patch of terrain. Steep scarps rise above the icy plains. There is no substantial atmosphere to slow a fall, though gravity is weak. The extreme tilt of the Uranian system brings long stretches of polar darkness.',
    ],
    inside: [
      'Parts of the ice may once have softened enough to rise from below, deforming the crust. Changes in the orbit could have supplied tidal heating. Such a small body should lose internal heat quickly, which makes its history especially puzzling.',
    ],
    why: [
      'The boundaries of the oval regions let geologists reconstruct the order in which different parts of the surface moved.',
    ],
    exploration: [
      'Voyager 2 passed close in 1986 and returned detailed views of the illuminated south. Much of the opposite hemisphere was in seasonal darkness.',
    ],
    sources: [
      'https://science.nasa.gov/uranus/moons/miranda/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://ntrs.nasa.gov/citations/20230002125',
    ],
  },
  ariel: {
    gm: 83.5,
    discovery: 'William Lassell, 1851',
    temp: 'No dependable global range',
    tags: [],
    summary: 'Bright valleys and smooth deposits on fractured ice.',
    intro: [
      'Ariel has some of the brightest and youngest-looking terrain among Uranus’s large moons. Long valleys slice through older plains and in places their floors look remarkably smooth.',
    ],
    conditions: [
      'Standing on a rim, you might look down on a broad channel with a raised strip along its floor. Ice and rock remain exposed to vacuum and charged particles. With almost no gas overhead there is little protection from incoming debris. Water ice dominates the bright surface, and observations also reveal carbon dioxide.',
    ],
    inside: [
      'Gravity and size suggest a mixture of rock and ice. Warm material may once have risen through fractures and spread across valley floors. Models of heat loss allow a thin layer of salty liquid to persist at depth, though no instrument has directly detected one.',
    ],
    why: [
      'The young appearance makes Ariel a promising place to look for evidence that material can move between the interior and the surface.',
    ],
    exploration: [
      'Voyager 2 photographed the sunlit hemisphere in 1986. Researchers have combined its measurements with newer thermal models to ask where liquid could survive.',
    ],
    sources: [
      'https://science.nasa.gov/uranus/moons/ariel/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://ntrs.nasa.gov/citations/20230002125',
    ],
  },
  umbriel: {
    gm: 85.1,
    discovery: 'William Lassell, 1851',
    temp: 'No dependable global range',
    tags: [],
    summary: 'Dark cratered ice with a conspicuous bright ring.',
    intro: [
      'Umbriel reflects less light than any of Uranus’s other large moons. One feature stands out sharply in the dim landscape, a bright ring on the floor of the crater Wunda.',
    ],
    conditions: [
      'The ground is heavily cratered. A visitor would see overlapping rims and little sign that flowing material has buried the older scars. There is no appreciable air pressure, and weak sunlight reaches the ground without a bright daytime sky. The pale deposit inside Wunda might be fresh ice exposed by a collision or material collected in a cold trap.',
    ],
    inside: [
      'Ice and silicate rock probably make up most of the interior. Thermal models suggest that salts could help water remain liquid at depth. How much heat escapes through the shell is poorly constrained.',
    ],
    why: [
      'Comparing Umbriel with brighter Ariel tests whether similar bodies can develop very different surfaces because their internal heating histories diverge.',
    ],
    exploration: [
      'Voyager 2 returned the main close views in 1986. Its approach revealed Wunda, but lighting and distance left much of the globe unmapped.',
    ],
    sources: [
      'https://science.nasa.gov/uranus/moons/umbriel/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://ntrs.nasa.gov/citations/20230002125',
    ],
  },
  titania: {
    gm: 226.9,
    discovery: 'William Herschel, 1787',
    temp: 'No dependable global range',
    tags: [],
    summary: 'A network of fault valleys splits old icy plains.',
    intro: [
      'Titania is Uranus’s largest moon. Across its cratered face, long valleys and scarps record a time when the outer shell stretched and broke.',
    ],
    conditions: [
      'Imagine tracing a valley along the surface until it disappears over the horizon. Faults can run across much of this world. Bright deposits mark some crater rims where impacts exposed cleaner material. The ground has practically no air above it. In the long winter darkness there is little sunlight to warm an exposed suit.',
    ],
    inside: [
      'Freezing water expands. If a buried layer gradually froze, the expanding interior could have pulled the surface apart. Calculations suggest that heat from the rocky interior might still support liquid beneath some of the ice. This prediction depends on how effectively the outer shell insulates it.',
    ],
    why: [
      'The size and direction of fractures offer a way to test how much the moon expanded and when it cooled.',
    ],
    exploration: [
      'Voyager 2 observed the fault system in 1986. A future orbiter could compare that landscape with the unseen hemisphere and look for an electrical response from salty water.',
    ],
    sources: [
      'https://science.nasa.gov/uranus/moons/titania/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://ntrs.nasa.gov/citations/20230002125',
    ],
  },
  oberon: {
    gm: 205.3,
    discovery: 'William Herschel, 1787',
    temp: 'No dependable global range',
    tags: [],
    summary: 'Ancient ice, dark crater floors and a mountain on the horizon.',
    intro: [
      'Oberon is the outermost of the five large moons of Uranus. The parts photographed up close show an old landscape where large impacts have piled new craters onto older ones.',
    ],
    conditions: [
      'Some crater floors hold patches of dark material. Bright rays extend outward where impacts scattered debris across surrounding ice. With almost no atmosphere to scatter light, a distant peak would stand out sharply against the sky. It would be a cold, exposed place to work, with little gravity to hold equipment down.',
    ],
    inside: [
      'Rock mixed with ice supplies a possible source of long-lived radioactive heat. Models suggest that a buried ocean could survive if enough heat remains trapped. The dark patches may be material brought up from below, though their origin is uncertain.',
    ],
    why: [
      'Oberon and Titania are similar in size. Their different fracture patterns could reveal how the thickness of an icy shell affects the way it breaks.',
    ],
    exploration: [
      'In 1986 Voyager 2 saw a tall mountain in silhouette and recorded the bright crater rays. Seasonal darkness hid much of the north.',
    ],
    sources: [
      'https://science.nasa.gov/uranus/moons/oberon/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://ntrs.nasa.gov/citations/20230002125',
    ],
  },
}
