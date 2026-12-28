export default {
  gravity: 0.62,
  temp: 'About −240 to −226 °C',
  layers: ['Frozen surface', 'Water-ice mantle', 'Rocky core'],
  intro: [
    'Pluto is a dwarf planet in the Kuiper Belt beyond Neptune. Glaciers of nitrogen flow past mountains of water ice.',
  ],
  conditions: [
    'Look across the bright plain called Sputnik Planitia and you would see an expanse of pale ice divided into vast polygonal cells. A distant mountain might look like bare stone. Here water ice is cold enough to play the role that bedrock plays on Earth. Nitrogen ice is softer and can creep downhill, carrying blocks of the harder material with it.',
    'A visitor would need a heated pressure suit. Even in weak gravity, a jump across broken terrain would end in a hard landing. Sunlight is dim, yet a person standing outdoors could still see the landscape clearly.',
  ],
  atmosphere: [
    'The thin atmosphere is about 99% nitrogen with small amounts of methane and carbon monoxide. Sunlight warms patches of frost enough for molecules to escape directly into gas. On colder ground that gas can turn back into frost. The exchange moves volatile material around as seasons change over a long, elongated orbit.',
    'High above the ground ultraviolet light drives reactions that build larger molecules. Tiny particles collect into layers of blue haze visible when the Sun shines through them from behind.',
  ],
  inside: [
    'Pluto’s density suggests a substantial rocky center surrounded by water ice. A thin outer coating includes the more easily evaporated ices visible from space.',
    'Heat released by radioactive elements in the rock might keep some water liquid below the frozen shell. Long fractures suggest the globe expanded at some stage, perhaps as underground water froze. An ocean today remains a possibility. A single flyby could not directly measure what lies beneath the crust.',
  ],
  history: [
    'Pluto grew from icy and rocky debris left over from planet formation about 4.5 billion years ago. A large collision may have produced the material that formed its moons. Pluto and Charon gradually slowed each other’s spins until each kept the same face toward the other.',
    'Elsewhere on Pluto, ancient cratered ground sits beside plains with hardly any craters. Slowly overturning nitrogen ice may continually smooth away the marks of small impacts.',
  ],
  exploration: [
    'Clyde Tombaugh identified Pluto in 1930 by comparing photographs of the same star field. What looked like a shifting speck became a landscape when NASA’s New Horizons flew past in July 2015. The spacecraft mapped different ices by splitting reflected sunlight into its component colors.',
    'Looking back after closest approach, it caught sunlight shining through the atmosphere and revealed the structure of the haze. The far side was seen at much lower resolution and parts of the south were in darkness.',
  ],
  unknown: [
    'How deep is the nitrogen ice? Could liquid water still survive below the shell, and how much of the atmosphere will freeze out as Pluto travels farther from the Sun?',
  ],
  moons: [
    'Charon is large enough that the pair orbit a common point outside Pluto. Four much smaller moons travel around both bodies. Their erratic spins give clues to the changing gravitational pull of the central pair.',
  ],
  sources: [
    'https://science.nasa.gov/dwarf-planets/pluto/facts/',
    'https://nssdc.gsfc.nasa.gov/planetary/factsheet/plutofact.html',
    'https://spaceplace.nasa.gov/how-many-moons/en/',
    'https://science.nasa.gov/mission/new-horizons/',
    'https://science.nasa.gov/dwarf-planets/pluto/moons/',
  ],
}

export const satellites = {
  charon: {
    gm: 106.1,
    discovery: 'James Christy and Robert Harrington, 1978',
    temp: 'Down to −257 °C in polar winter',
    tags: [],
    summary: 'A red polar cap above fractured water ice.',
    intro: [
      'Charon is so large compared with Pluto that the two turn together around a point in space between them. From the hemisphere facing Pluto, the dwarf planet hangs in nearly the same part of the sky.',
    ],
    conditions: [
      'Cliffs and canyons divide rough northern ground from smoother southern plains. A reddish stain covers the north polar region. Methane escaping from Pluto may freeze there during the long winter and change into darker compounds under radiation. There is no substantial atmosphere to carry warmth to the night side. An astronaut could jump high in the weak gravity.',
    ],
    inside: [
      'One explanation for the huge fractures is expansion as an ancient internal ocean froze. Material that escaped through cracks may have spread across the southern plains. The details remain uncertain.',
    ],
    why: [
      'Charon offers a test of whether one world can supply the raw ingredients for surface chemistry on another through empty space.',
    ],
    exploration: [
      'New Horizons photographed the canyons and the striking polar color in 2015. The flyby also showed how different the terrain is from Pluto’s moving nitrogen glaciers.',
    ],
    sources: [
      'https://science.nasa.gov/dwarf-planets/pluto/moons/charon/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/mission/new-horizons/',
      'https://www.nasa.gov/missions/pluto-paints-its-largest-moon-red/',
    ],
  },
  nix: {
    gm: 0.0015,
    discovery: 'Hal Weaver and the Hubble discovery team, 2005',
    temp: 'No dependable global range',
    tags: ['shape'],
    summary: 'A bright elongated body with a reddish mark.',
    intro: [
      'Nix is one of the small satellites that circle both Pluto and Charon. Its long shape and changing orientation give it a very different pattern of daylight from the steady face Charon presents to Pluto.',
    ],
    conditions: [
      'The bright surface is consistent with exposed water ice. A reddish patch coincides with what looks like an impact crater. From nearby you might see a change in color where a collision dug into material below the top layer. No substantial atmosphere is expected. A careless jump could carry an explorer a remarkable distance, and a thrown tool might escape altogether.',
    ],
    inside: [
      'The small size limits how much heat Nix can retain. It may consist of fragments assembled after a collision. Images alone cannot tell us how tightly the pieces are packed.',
    ],
    why: [
      'Its spin responds to the changing pull of two large neighbors. Following the motion tests models of how moons behave around a pair of worlds.',
    ],
    exploration: [
      'Hubble revealed Nix as a speck. New Horizons resolved its outline and the reddish feature during the 2015 encounter.',
    ],
    sources: [
      'https://science.nasa.gov/dwarf-planets/pluto/moons/nix/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/blogs/new-horizons/2015/10/05/plutos-small-moons-nix-and-hydra/',
      'https://science.nasa.gov/mission/new-horizons/',
      'https://www.nasa.gov/missions/new-data-compare-contrast-plutos-icy-moons/',
    ],
  },
  hydra: {
    gm: 0.002,
    discovery: 'Hubble Pluto companion search team, 2005',
    temp: 'No dependable global range',
    tags: ['shape'],
    summary: 'A fast-spinning moon with a bright icy surface.',
    intro: [
      'Hydra travels farthest out among Pluto’s known moons. It spins rapidly while following a much slower orbit around the combined mass of Pluto and Charon.',
    ],
    conditions: [
      'The surface reflects a surprising amount of sunlight. Images reveal an uneven outline with patches of different brightness. In a landscape with almost no gravity and no substantial air, a lander would need to avoid bouncing back into space. From a fixed spot on the ground the stars would sweep quickly overhead. The exact pattern would depend on the orientation of the spin axis.',
    ],
    inside: [
      'Water ice appears to be abundant at the surface. Scientists cannot yet tell whether the interior is a loose pile of icy fragments or a more coherent body with rock mixed through it.',
    ],
    why: [
      'A bright icy exterior fits the idea that Pluto’s small moons grew from debris after a collision involving ice-rich outer layers. Their unusual spins put further constraints on that story.',
    ],
    exploration: [
      'New Horizons obtained the first resolved views in 2015. Hubble observations before the flyby helped the team predict where to point its cameras.',
    ],
    sources: [
      'https://science.nasa.gov/dwarf-planets/pluto/moons/hydra/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/blogs/new-horizons/2015/10/05/plutos-small-moons-nix-and-hydra/',
      'https://science.nasa.gov/mission/new-horizons/',
      'https://www.nasa.gov/missions/new-data-compare-contrast-plutos-icy-moons/',
    ],
  },
}
