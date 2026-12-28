export default {
  gravity: 25.92,
  temp: '−161 to −108 °C at 0.1 to 1 bar',
  layers: ['Molecular hydrogen', 'Metallic hydrogen', 'Diffuse core'],
  intro: [
    'Jupiter is the largest planet. Among its swirling bands of cloud, the Great Red Spot is a storm big enough to swallow Earth.',
  ],
  conditions: [
    'Imagine descending through a pale cloud band. Near the top you would pass crystals of ammonia ice. Farther down you might encounter darker clouds and flashes of lightning.',
    'There is no beach or mountain waiting below. Pressure and temperature rise as the gas becomes denser, until a probe would be crushed or cooked. For a meaningful comparison with Earth, scientists often quote gravity and temperature where pressure reaches one bar, close to the pressure at sea level here.',
    'Outside the clouds, particles trapped by Jupiter’s powerful magnetic field can damage spacecraft electronics.',
  ],
  atmosphere: [
    'By volume the atmosphere is roughly 90% molecular hydrogen and 10% helium, with small amounts of methane, ammonia and water. Jupiter spins in just under ten hours. Rapid rotation organizes rising and sinking currents into broad bands separated by powerful jets. Swirls along the edges can merge into larger storms.',
    'The Great Red Spot extends well below the visible clouds. At the poles, spacecraft have found clusters of enormous cyclones arranged around central storms.',
  ],
  inside: [
    'Deep inside, pressure squeezes hydrogen into a dense fluid. Farther down, electrons can move between atoms, so the hydrogen conducts electricity like a metal. Motion in this region probably generates the magnetic field.',
    'Measurements of how Jupiter pulls on an orbiting spacecraft suggest that heavy elements spread through a wide central region. The boundary drawn around the core represents a gradual change in the mixture. A probe would find no sharp line to cross.',
  ],
  history: [
    'Jupiter began growing around 4.6 billion years ago while the young Sun still had a disk of gas. A growing concentration of ice and rock could have attracted a massive envelope before the gas dispersed.',
    'The planet still releases heat left from its formation and slow contraction. Its gravity also shaped the paths of smaller bodies, scattering some away and trapping others in repeating orbital patterns.',
  ],
  exploration: [
    'Galileo delivered a probe into the atmosphere in 1995. It measured a surprisingly dry patch, showing the risks of judging a whole planet from a single descent.',
    'Juno entered orbit in 2016 and its extended investigation has mapped deep winds and the gravity field.',
    'Two more spacecraft are traveling toward Jupiter. ESA’s Juice flew past Earth in September 2026 and NASA’s Europa Clipper completed its Earth gravity assist in December. Both gained speed for the journey outward.',
  ],
  unknown: [
    'What gives the Great Red Spot its color? How thoroughly have the heavy elements mixed into the hydrogen?',
  ],
  moons: [
    'Io’s volcanoes feed particles into the magnetic field. Farther out, Europa, Ganymede and Callisto preserve different clues to how water behaves beneath ice.',
  ],
  rings: [
    'Voyager 1 discovered the faint rings in 1979. Small impacts throw dust off inner moons. The grains spread along their orbits to make a narrow main ring, a hazy halo and delicate outer sheets.',
  ],
  sources: [
    'https://science.nasa.gov/jupiter/facts/',
    'https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html',
    'https://spaceplace.nasa.gov/how-many-moons/en/',
    'https://science.nasa.gov/mission/juno/',
    'https://science.nasa.gov/mission/galileo/',
    'https://www.esa.int/articles/about-us/directorates/science/juice/successful-earth-flyby-improves-juice-s-course-to-jupiter',
    'https://science.nasa.gov/blogs/europa-clipper/2026/12/03/nasas-europa-clipper-successfully-completes-earth-gravity-assist/',
  ],
}

export const satellites = {
  amalthea: {
    gm: 0.16456,
    discovery: 'Edward Emerson Barnard, 1892',
    temp: 'No dependable global range',
    tags: ['shape'],
    summary: 'A dark red, battered moon inside Jupiter’s radiation belts.',
    intro: [
      'Amalthea is an elongated inner moon that travels between the thin rings and volcanic Io. Its uneven ends and deep hollows cast long shadows as it turns in sunlight.',
    ],
    conditions: [
      'From the ground Jupiter would dominate the sky. Reddish slopes give way to patches of brighter material, possibly exposed by impacts. The surface has no breathable air or useful protection from Jupiter’s trapped charged particles. Even a brief visit would need substantial radiation shielding. Keeping a foothold would be difficult.',
    ],
    inside: [
      'Galileo’s trajectory changed slightly as it passed the moon. The resulting mass estimate, together with the size measured in images, suggests a surprisingly porous body. Ice may be mixed with loose rocky debris.',
    ],
    why: [
      'Small impacts can throw grains into space. Those grains help sustain a faint sheet of dust known as a gossamer ring. Following that dust connects changes on a tiny surface to the shape of a much larger ring.',
    ],
    exploration: [
      'Voyager revealed the irregular shape. Galileo photographed craters and bright markings before making its close gravity measurement.',
    ],
    sources: [
      'https://science.nasa.gov/jupiter/jupiter-moons/amalthea/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/mission/galileo/galileo-science/',
    ],
  },
  io: {
    gm: 5959.91547,
    discovery: 'Galileo Galilei, 1610',
    temp: 'About −150 °C away from vents, hot spots near 1,000 °C',
    tags: ['active'],
    summary: 'Sulfur frost, fresh lava and intense radiation.',
    intro: [
      'Io is a rocky moon whose surface keeps being repaved by volcanoes. Its orbit falls into a repeating rhythm with Europa and Ganymede that prevents it from becoming perfectly circular.',
    ],
    conditions: [
      'Yellow plains, black lava flows and red deposits surround volcanic pits. Sulfur dioxide freezes on cold ground and escapes into a very thin atmosphere when warmed. A visitor would face both the heat of nearby vents and intense radiation from Jupiter’s magnetosphere. High plumes can drop material far from their source.',
    ],
    inside: [
      'Jupiter’s changing pull flexes the rocky interior. Friction turns that motion into heat and melts some rock. The locations and connections of individual magma reservoirs are still being investigated.',
    ],
    why: [
      'Io demonstrates how a moon far from the Sun can generate enormous amounts of heat. Escaping gas becomes charged and supplies a ring of particles around Jupiter.',
    ],
    exploration: [
      'Voyager 1 caught an eruption in 1979. Galileo watched lava fields change, and Juno’s close passes in 2023 and 2024 revealed new details of volcanic lakes and mountain slopes.',
    ],
    sources: [
      'https://science.nasa.gov/jupiter/jupiter-moons/io/facts/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/mission/juno/',
    ],
  },
  europa: {
    gm: 3202.7121,
    discovery: 'Galileo Galilei, 1610',
    temp: '−223 to −133 °C',
    tags: ['ocean'],
    summary: 'Fractured ice above a probable salty ocean.',
    intro: [
      'Europa’s bright shell is crossed by pairs of ridges and rust-colored bands. In some regions, blocks of ice seem to have drifted and frozen together again.',
    ],
    conditions: [
      'An astronaut might see ridges stretching beyond the horizon and almost no large craters. The faint oxygen envelope is far too thin to breathe. Charged particles trapped around Jupiter break apart water molecules and expose the surface to dangerous radiation. Fresh material would change chemically after reaching daylight.',
    ],
    inside: [
      'Galileo measured a changing magnetic response consistent with a conducting layer below the ice. Salty liquid water is the leading explanation. Tidal flexing can supply heat. The thickness of the shell and the routes by which water might move through it remain uncertain.',
    ],
    why: [
      'If water touches rock at depth, chemical reactions could provide energy for life. Scientists still need to learn whether oxidants made at the surface ever reach the ocean.',
    ],
    exploration: [
      'NASA’s Europa Clipper launched in 2024 and flew past Earth in December 2026. Its planned flybys will combine radar, magnetic measurements and close images to test the ocean model.',
    ],
    sources: [
      'https://science.nasa.gov/jupiter/jupiter-moons/europa/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/blogs/europa-clipper/2024/10/14/nasas-europa-clipper-mission-investigating-an-ocean-world-2/',
      'https://science.nasa.gov/blogs/europa-clipper/2026/12/03/nasas-europa-clipper-successfully-completes-earth-gravity-assist/',
      'https://science.nasa.gov/mission/galileo/galileo-science/',
    ],
  },
  ganymede: {
    gm: 9887.83275,
    discovery: 'Galileo Galilei, 1610',
    temp: '−183 to −113 °C',
    tags: ['ocean'],
    summary: 'An icy giant with its own magnetic field.',
    intro: [
      'Ganymede is wider than Mercury. It is the only moon known to generate a magnetic field of its own, creating a small magnetic environment inside Jupiter’s much larger one.',
    ],
    conditions: [
      'Old dark plains are cut by brighter bands of grooved ice. Standing along a boundary, you could trace rows of ridges formed when the crust stretched. The oxygen around Ganymede is extremely sparse. Its magnetic field redirects some charged particles, but radiation remains a concern, especially near the poles.',
    ],
    inside: [
      'A metallic core probably powers the field. Outside it lie rock and a thick envelope of water in different forms. The motion of auroras supports a salty ocean beneath the crust. At great depth, pressure may freeze water into dense forms of ice even where it is relatively warm.',
    ],
    why: [
      'Ganymede lets us study how two magnetic fields interact and whether liquid water can stay in contact with rock on a large icy body.',
    ],
    exploration: [
      'Galileo detected the field. Juno flew by in 2021. ESA’s Juice is traveling toward Jupiter with plans to enter orbit around Ganymede.',
    ],
    sources: [
      'https://science.nasa.gov/jupiter/jupiter-moons/ganymede/facts/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/mission/juno/',
      'https://www.esa.int/articles/about-us/directorates/science/juice/successful-earth-flyby-improves-juice-s-course-to-jupiter',
      'https://science.nasa.gov/mission/galileo/galileo-science/',
    ],
  },
  callisto: {
    gm: 7179.2834,
    discovery: 'Galileo Galilei, 1610',
    temp: 'No dependable global range',
    tags: [],
    summary: 'Ancient impact basins and a possible buried ocean.',
    intro: [
      'Callisto is the outermost of the four large moons Galileo saw near Jupiter. Impacts have left their marks almost everywhere, from tiny pits to rings that stretch across entire regions.',
    ],
    conditions: [
      'Bright scars punctuate dark, dusty ground. A visitor might climb over knobs of ice and debris worn down as exposed ice slowly escaped into space. A trace of carbon dioxide provides almost no atmospheric pressure. Radiation from Jupiter is less intense here than at Europa, though a suit and shielding would still be essential.',
    ],
    inside: [
      'The interior may retain a mixture of rock and ice instead of having separated completely into layers. Magnetic measurements are consistent with salty water below the surface. An electrically charged upper atmosphere complicates the interpretation, so an ocean remains uncertain.',
    ],
    why: [
      'Callisto gives us a comparison with the heavily reworked crust of nearby Ganymede. Counting its craters helps reconstruct the history of collisions in the outer solar system.',
    ],
    exploration: [
      'Voyager photographed the great ringed basins. Galileo measured gravity and magnetic effects. Planned Juice flybys should help distinguish between competing models of the interior.',
    ],
    sources: [
      'https://science.nasa.gov/jupiter/jupiter-moons/callisto/facts/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/mission/galileo/galileo-science/',
      'https://www.esa.int/articles/about-us/directorates/science/juice/successful-earth-flyby-improves-juice-s-course-to-jupiter',
    ],
  },
}
