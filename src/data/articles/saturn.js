export default {
  gravity: 11.19,
  temp: '−189 to −139 °C at 0.1 to 1 bar',
  layers: ['Hydrogen envelope', 'Conducting fluid', 'Heavy-element core'],
  intro: [
    'Saturn is a gas giant encircled by a thin disk of ice. Each bright thread is a swarm of objects following separate paths.',
  ],
  conditions: [
    'A balloon near the upper clouds would drift through bitterly cold gas. The rings would arch across the sky, casting broad shadows that move with the seasons. Far below the balloon, rising pressure would gradually turn the gas into dense fluid. There is no solid ground where a visitor could set up camp.',
    'Even a probe built to resist pressure would eventually succumb to the heat. Deep in the atmosphere lightning flashes in towering storms that can disturb the cloud bands across an entire hemisphere.',
  ],
  atmosphere: [
    'By volume the air is approximately 96% hydrogen and 3% helium, with smaller amounts of methane, ammonia and other gases. Haze softens the contrast between the bands. Winds near the equator sweep clouds rapidly eastward.',
    'Around the north pole a jet stream follows a six-sided path. The corners mark a wave in moving gas, so clouds can pass through the pattern while the hexagon keeps its shape. As Saturn leans toward and away from the Sun, seasonal changes alter the colors of its polar haze.',
  ],
  inside: [
    'Models place a mixture rich in rock and ice near the center, surrounded by hydrogen compressed enough to conduct electricity. The transition may be gradual.',
    'Scientists can even use the rings to study the interior. Vibrations within Saturn slightly alter its gravity, launching waves through nearby ring particles. Measuring those waves helps reveal where dense material is concentrated.',
    'Droplets of helium may settle through the hydrogen, releasing energy as they sink.',
  ],
  history: [
    'Saturn grew about 4.5 billion years ago as material collected in the disk around the young Sun. It gathered a great envelope of gas before the disk dispersed. Cooling and contraction have continued ever since.',
    'The rings may have a different history. Tidal forces could have torn apart an icy moon or a passing object. Dust falling onto clean ice darkens it, so scientists study contamination to estimate how long the rings have been exposed.',
  ],
  exploration: [
    'Cassini arrived in 2004 and spent years watching seasons change. It discovered jets at Enceladus and used radar to see through Titan’s haze.',
    'In 2017 it passed between Saturn and the rings before plunging into the atmosphere. NASA’s Dragonfly rotorcraft is in development for a planned 2028 launch to Titan and arrival in 2034.',
  ],
  unknown: ['How old are the rings? What maintains the long-lived hexagon around the north pole?'],
  moons: [
    'The family ranges from tiny bodies embedded in the rings to Titan, where liquid methane falls as rain. Enceladus supplies fresh ice to the broad E ring.',
  ],
  rings: [
    'Most bright ring particles are water ice. Inner particles travel faster than outer ones. Repeated tugs from moons open gaps and raise ripples, while collisions damp motion out of the ring plane. At the right angle, long shadows reveal ridges along the edges of gaps.',
  ],
  sources: [
    'https://science.nasa.gov/saturn/facts/',
    'https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html',
    'https://spaceplace.nasa.gov/how-many-moons/en/',
    'https://science.nasa.gov/mission/cassini/',
    'https://science.nasa.gov/mission/cassini/science/rings/',
    'https://science.nasa.gov/missions/dragonfly/nasas-dragonfly-gears-up-to-probe-titan-element-by-element/',
  ],
}

export const satellites = {
  mimas: {
    gm: 2.50349,
    discovery: 'William Herschel, 1789',
    temp: '−196 to −181 °C in mapped regions',
    tags: [],
    summary: 'A giant crater and a puzzle beneath the ice.',
    intro: [
      'Mimas is a small, bright satellite just beyond Saturn’s main rings. The enormous crater Herschel dominates one hemisphere. A peak rises from its floor, surrounded by steep walls and fractured ground.',
    ],
    conditions: [
      'A visitor would face freezing water ice and an almost perfect vacuum. In daylight neighboring patches can warm at surprisingly different rates. Bombardment by energetic electrons may change the texture of the ice, altering how it stores heat. In weak gravity, debris kicked loose on a slope could travel a long way.',
    ],
    inside: [
      'The moon’s slight wobble and changing orbit have been used to argue for a buried ocean. Researchers have also tested models with an elongated rocky core. The heavily cratered exterior offers few obvious signs of moving water.',
    ],
    why: [
      'If liquid persists beneath such an old-looking crust, other apparently quiet moons may hide internal activity too. Mimas also helps shape a prominent gap in Saturn’s rings through repeated gravitational tugs.',
    ],
    exploration: [
      'Cassini mapped the odd pattern of surface temperatures and tracked the tiny movements that make the interior debate possible.',
    ],
    sources: [
      'https://science.nasa.gov/saturn/moons/mimas/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/photojournal/bizarre-temperatures-on-mimas/',
      'https://science.nasa.gov/saturn/moons/',
      'https://science.nasa.gov/mission/cassini/',
      'https://science.nasa.gov/mission/cassini/science/rings/',
    ],
  },
  enceladus: {
    gm: 7.21037,
    discovery: 'William Herschel, 1789',
    temp: 'About −201 °C away from warmer fractures',
    tags: ['ocean', 'active'],
    summary: 'Water-rich plumes escape through south polar cracks.',
    intro: [
      'Enceladus is a brilliant white moon that sprays material into space. Some ice grains fall back as fresh frost. Others escape to feed Saturn’s wide E ring.',
    ],
    conditions: [
      'On older ground a visitor would find craters. Near the south pole, long fractures cut across much younger ice. Water vapor and tiny frozen particles stream from these warmer zones into near vacuum. Even here there is no breathable air. Low gravity lets the plumes rise far above the horizon.',
    ],
    inside: [
      'Measurements of the way the shell rocks in orbit strongly support a global ocean. Gravity and plume chemistry suggest salty water in contact with a rocky core. Tidal flexing supplies heat. Silica grains and hydrogen in the escaping material point to reactions between hot rock and water below.',
    ],
    why: [
      'A spacecraft can collect samples from a deeply buried environment without drilling through the ice. The ingredients detected so far are consistent with potentially habitable conditions. None establishes that life exists.',
    ],
    exploration: [
      'Cassini discovered the jets and flew through the plume, sampling gas and grains with instruments originally designed to study Saturn’s environment.',
    ],
    sources: [
      'https://science.nasa.gov/saturn/moons/enceladus/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/saturn/moons/',
      'https://science.nasa.gov/mission/cassini/',
      'https://science.nasa.gov/mission/cassini/science/rings/',
    ],
  },
  tethys: {
    gm: 41.21353,
    discovery: 'Giovanni Cassini, 1684',
    temp: 'Around −187 °C',
    tags: [],
    summary: 'Bright ice cut by a vast trench.',
    intro: [
      'Tethys has two landmarks big enough to recognize from space. The crater Odysseus occupies much of one hemisphere, while the enormous valley called Ithaca Chasma curves across the globe.',
    ],
    conditions: [
      'Nearly pure water ice reflects much of the weak sunlight. At these temperatures ice behaves like hard rock. There is no substantial air, so an astronaut on a valley wall would see sharply outlined cliffs against black sky. Tiny impacts slowly churn the upper layer of frost. Charged particles from Saturn alter the way some areas warm during the day.',
    ],
    inside: [
      'The low density leaves little room for a large rocky core. One idea is that freezing water expanded and split the crust to make the great valley. Another links the fracture to the impact that formed Odysseus. The relative ages of the features matter to that debate.',
    ],
    why: [
      'Tethys shows how a world made mostly of ice can preserve scars on the scale of a whole hemisphere.',
    ],
    exploration: [
      'Voyager revealed the long fracture. Cassini mapped the terrain and measured a distinctive cold patch on the side facing forward in orbit.',
    ],
    sources: [
      'https://science.nasa.gov/saturn/moons/tethys/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/saturn/moons/',
      'https://science.nasa.gov/mission/cassini/',
      'https://science.nasa.gov/mission/cassini/science/rings/',
    ],
  },
  dione: {
    gm: 73.11607,
    discovery: 'Giovanni Cassini, 1684',
    temp: 'Around −186 °C',
    tags: [],
    summary: 'Steep ice cliffs crossing cratered plains.',
    intro: [
      'Dione looks streaked with white threads when seen from a distance. Close views reveal that many of the threads are fractures lined with steep, bright walls of ice.',
    ],
    conditions: [
      'A traveler approaching one of those lines might find a sudden drop instead of a trail of fresh snow. Impacts have battered the surrounding plains, while exposed cliff faces reflect more light. Oxygen ions have been detected around Dione. Their presence is a sign of particles knocking material off the ice. Pressure is much too low to sustain a person or carry sound as air does on Earth.',
    ],
    inside: [
      'The density suggests a rocky interior wrapped in water ice. An earlier episode of internal heating may have driven the stretching recorded in the crust. Researchers have considered a layer of liquid water at depth, but its present extent is uncertain.',
    ],
    why: [
      'Dione and Enceladus repeatedly line up in a way that helps maintain the flexing responsible for heat on Enceladus.',
    ],
    exploration: [
      'Voyager first showed the wispy markings. Cassini’s closer pictures revealed their relief, turning a puzzle about color into a question about tectonics.',
    ],
    sources: [
      'https://science.nasa.gov/saturn/moons/dione/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/saturn/moons/',
      'https://science.nasa.gov/mission/cassini/',
      'https://science.nasa.gov/mission/cassini/science/rings/',
    ],
  },
  rhea: {
    gm: 153.94175,
    discovery: 'Giovanni Cassini, 1672',
    temp: '−220 to −174 °C',
    tags: [],
    summary: 'An impact-scarred world with a trace of oxygen.',
    intro: [
      'Rhea is Saturn’s second-largest moon. Its pale face carries overlapping bowls left by ancient collisions, interrupted in places by bright lines where the icy crust broke.',
    ],
    conditions: [
      'A visitor crossing from sunlight into shade would encounter an abrupt drop in temperature. There is almost no air to redistribute warmth. Cassini detected a very thin envelope of oxygen and carbon dioxide. Energetic particles striking the surface can split water molecules and release oxygen. Even standing in the densest part of that envelope, a person would still need a sealed pressure suit.',
    ],
    inside: [
      'Water ice accounts for much of Rhea’s bulk. Rock supplies the rest, although its distribution inside remains uncertain. The abundance of old craters suggests that large areas have avoided extensive recent resurfacing.',
    ],
    why: [
      'The oxygen offers an example of chemistry driven by radiation alone. Finding oxygen around another world can have several explanations, even when the surface looks inactive.',
    ],
    exploration: [
      'Voyager surveyed Rhea and Cassini returned for close encounters. Its instruments sampled the sparse gas directly while cameras mapped fractures and craters.',
    ],
    sources: [
      'https://science.nasa.gov/saturn/moons/rhea/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/saturn/moons/',
      'https://science.nasa.gov/mission/cassini/',
      'https://science.nasa.gov/mission/cassini/science/rings/',
    ],
  },
  titan: {
    gm: 8978.1371,
    discovery: 'Christiaan Huygens, 1655',
    temp: 'Around −180 °C',
    tags: ['air'],
    summary: 'A thick nitrogen sky over methane lakes and dunes.',
    intro: [
      'Titan is Saturn’s largest moon and the only moon with a dense atmosphere. Clouds, rainfall, winding channels and lakes look familiar until you consider what flows through them.',
    ],
    conditions: [
      'A visitor would stand under an orange haze at a pressure higher than sea level on Earth. The nitrogen-rich air contains methane and lacks breathable oxygen. The cold would demand excellent insulation. Water ice forms hard ground while methane and ethane pool in low places. Winds shape broad dunes of organic grains near the equator.',
      'Cassini’s cameras looked through the haze in infrared light to make the surface map used here. The orange tint represents the haze.',
    ],
    inside: [
      'Cassini measurements once seemed to favor a deep global ocean. A newer analysis of how Titan responds to tides suggests that slushy ice with pockets of liquid may explain the observations better. The arrangement of ice, water and rock remains under study.',
    ],
    why: [
      'Sunlight turns simple gases into complex organic molecules. Researchers want to see what happens when those materials encounter water melted by an impact.',
    ],
    exploration: [
      'Huygens descended through the haze in 2005 and photographed rounded cobbles. NASA plans to launch the Dragonfly rotorcraft in 2028 to sample several sites after arrival in 2034.',
    ],
    sources: [
      'https://science.nasa.gov/saturn/moons/titan/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://www.nasa.gov/missions/cassini/nasa-study-suggests-saturns-moon-titan-may-not-have-global-ocean/',
      'https://science.nasa.gov/photojournal/titan-temperature-lag-maps-and-animation/',
      'https://science.nasa.gov/saturn/moons/',
      'https://science.nasa.gov/mission/cassini/',
      'https://science.nasa.gov/mission/cassini/science/rings/',
      'https://science.nasa.gov/missions/dragonfly/nasas-dragonfly-gears-up-to-probe-titan-element-by-element/',
    ],
  },
  hyperion: {
    gm: 0.37049,
    discovery: 'William Lassell and William and George Bond, 1848',
    temp: 'Around −180 °C',
    tags: ['shape'],
    summary: 'Deep pits on a porous moon that tumbles.',
    intro: [
      'Hyperion rotates in a chaotic tumble. On this uneven moon the direction of the next sunrise would be difficult to predict over a long stay. The pull of nearby Titan helps keep the motion complicated.',
    ],
    conditions: [
      'Crater after crater cuts into the slopes. Many hollows have dark floors and narrow rims, giving the landscape the appearance of a sponge. There is no substantial atmosphere. In the weak, uneven gravity an astronaut would have to choose a foothold carefully. Dust disturbed by a landing could escape rather than settling around the site.',
    ],
    inside: [
      'Its low density suggests that much of the interior is empty space between pieces of ice and rock. An impact can compress this material instead of flinging a thick blanket of debris back over the crater.',
    ],
    why: [
      'The unusual pits offer a way to study collisions in a porous target. The tumbling motion also tests predictions about how an irregular body turns under changing gravity.',
    ],
    exploration: [
      'Voyager established the irregular shape. Cassini obtained detailed views of sharp rims, dark deposits and the striking differences in color across the surface.',
    ],
    sources: [
      'https://science.nasa.gov/saturn/moons/hyperion/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/saturn/moons/',
      'https://science.nasa.gov/mission/cassini/',
      'https://science.nasa.gov/mission/cassini/science/rings/',
    ],
  },
  iapetus: {
    gm: 120.51511,
    discovery: 'Giovanni Cassini, 1671',
    temp: 'Near −143 °C at noon on dark equatorial ground',
    tags: [],
    summary: 'Dark slopes, bright frost and an equatorial ridge.',
    intro: [
      'Iapetus has a dark forward-facing hemisphere and a much brighter trailing side. The contrast is strong enough that its discoverer initially saw it on only one side of Saturn.',
    ],
    conditions: [
      'A mountain ridge follows part of the equator. From its slopes you might see white ice beside ground as dark as charcoal. No substantial atmosphere softens the contrast. Darker ground absorbs more sunlight, so water ice there escapes directly into vapor. Molecules travel in long arcs before freezing onto colder terrain, making the bright regions brighter still.',
    ],
    inside: [
      'The density points to a large proportion of ice mixed with rock. The bulge around the equator may preserve a time when the moon spun much faster. How the narrow ridge grew on top of that shape is still debated.',
    ],
    why: [
      'Dust drifting inward from outer satellites may have started the color difference. Heat and migrating frost could then magnify a small initial contrast.',
    ],
    exploration: [
      'Voyager mapped the two faces. Cassini flew close to the ridge and measured how surface temperatures change with brightness, helping test the frost migration idea.',
    ],
    sources: [
      'https://science.nasa.gov/saturn/moons/iapetus/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/resource/iapetus-thermal-radiation-image/',
      'https://science.nasa.gov/saturn/moons/',
      'https://science.nasa.gov/mission/cassini/',
      'https://science.nasa.gov/mission/cassini/science/rings/',
    ],
  },
  phoebe: {
    gm: 0.55479,
    discovery: 'William Pickering, 1898 photographs',
    temp: 'Peak measured near −161 °C',
    tags: [],
    summary: 'A dark, distant traveler on a backward orbit.',
    intro: [
      'Phoebe travels around Saturn in the opposite direction from its large inner moons. Its tilted path and unusual composition suggest Saturn captured a body that formed elsewhere.',
    ],
    conditions: [
      'An astronaut would see pale streaks cutting through dark crater walls. A loose coating hides brighter material that impacts and small landslides have uncovered. Sunlight is weak and there is essentially no air to hold warmth through the night. A stone knocked from a rim can make a long, slow descent in this weak gravity.',
    ],
    inside: [
      'The density and spectra point to a mixture of rock, water ice and carbon-bearing material. Heating early in its history might have allowed some separation inside. The size and composition of any core are uncertain.',
    ],
    why: [
      'Phoebe may preserve ingredients from the distant region where icy bodies formed. Impacts also release dust that spreads along a huge ring and may eventually reach Iapetus.',
    ],
    exploration: [
      'Cassini flew past Phoebe in 2004 on its approach to Saturn. Its cameras resolved individual landslides and its instruments identified ice where the dark coating had been stripped away.',
    ],
    sources: [
      'https://science.nasa.gov/saturn/moons/phoebe/',
      'https://ssd.jpl.nasa.gov/sats/phys_par/',
      'https://ssd.jpl.nasa.gov/sats/elem/',
      'https://science.nasa.gov/resource/iapetus-thermal-radiation-image/',
      'https://science.nasa.gov/saturn/moons/',
      'https://science.nasa.gov/mission/cassini/',
      'https://science.nasa.gov/mission/cassini/science/rings/',
    ],
  },
}
