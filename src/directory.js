import { asset } from './data/asset.js'
import { planets, bodies } from './data/bodies.js'
import { counts, total, countSource, formatDiameter, loadSystem } from './data/library.js'
import { videos } from './data/videos.js'
import { link, external, moonRow } from './articles.js'

const kinds = {
  'Regular moons':
    'Many formed from disks around growing planets. They tend to circle close to the equator in the direction their planet spins. The four large moons of Jupiter follow this pattern.',
  'Irregular and captured moons':
    'Distant moons often follow steeply tilted, elongated or backward orbits. A passing body can become trapped if it loses enough energy. Phoebe is a likely capture. The word irregular here describes an orbit, regardless of shape.',
  'Shepherds and ring moons':
    'Small moons can steer grains along the edge of a ring or clear a lane right through it. Pan circles in a gap in Saturn’s rings. Impacts on other small moons supply fresh dust.',
  'Ocean worlds':
    'A shell of ice can insulate liquid water, especially where tides flex the rock below. Europa’s magnetic response and Enceladus’s plumes give different clues to oceans that no camera has seen directly.',
}
const families = {
  earth:
    'Our Moon is Earth’s only permanent natural satellite. Small asteroids can share parts of Earth’s path around the Sun or spend a short time caught by Earth’s gravity.',
  mars: 'Phobos and Deimos account for both known moons. Neither has the gravity to hold a dense atmosphere. Their loose surface debris preserves a record of collisions.',
  jupiter:
    'Metis, Adrastea and Thebe share the inner region with Amalthea. Far beyond Callisto, the Himalia group travels with Jupiter’s spin. The Ananke, Carme and Pasiphae groups travel backward. Similar paths suggest fragments of captured bodies broken up by impacts. Expect dim light, very low gravity and surfaces exposed to space.',
  saturn:
    'Pan and Daphnis open gaps, Atlas skims the A ring and Prometheus tugs streamers from the F ring near Pandora. Janus and Epimetheus regularly exchange inner and outer orbits. These cold, airless moons can collect loose ring particles. Farther out, the Inuit and Gallic groups move forward on inclined paths and the Norse group moves backward. Many are probably collision fragments.',
  uranus:
    'A crowded inner family includes Portia and the shepherds Cordelia and Ophelia. Their dark surfaces see extreme seasons. Distant irregular moons such as Sycorax and Caliban follow tilted paths, probably after capture. We know their orbits better than their frozen landscapes.',
  neptune:
    'Naiad, Thalassa, Despina, Galatea, Larissa and Hippocamp travel inside Triton with Proteus. These dim, cold bodies have little gravity and no known thick air. Outer moons such as Psamathe and Neso wander much farther away on inclined orbits.',
  pluto:
    'Styx and Kerberos complete the family alongside Charon, Nix and Hydra. These tiny, irregular chunks orbit the Pluto–Charon pair. Weak sunlight falls on icy surfaces where even a gentle impact can throw material into space.',
}
const filters = {
  all: 'All',
  ocean: 'Likely ocean',
  active: 'Active eruptions',
  air: 'Has an atmosphere',
  shape: 'Irregular shape',
}
const systems = planets.filter((p) => p.moons.length)
function compare() {
  const sorted = [
    'jupiter/ganymede',
    'saturn/titan',
    'mercury',
    'jupiter/callisto',
    'jupiter/io',
    'earth/moon',
    'jupiter/europa',
    'neptune/triton',
    'pluto',
  ].map((id) => bodies.get(id))
  return `<section id="compare"><h2>Compare sizes</h2><p>Every disc uses the same scale. Ganymede spans 100 units, and the others are proportional to its diameter. Mercury and Pluto are included for reference.</p>
 <p class="note">Cassini mapped Titan?s surface through the haze in infrared light. The orange tint represents the haze.</p>
 <div class="discs">${sorted.map((b) => `<a href="#/${b.path}"><div><i style="width:${(100 * b.radius) / sorted[0].radius}%;background-image:url(${b.texture})"></i></div>${b.name}<span>${formatDiameter(b)}</span></a>`).join('')}</div></section>`
}
export async function directory() {
  const data = Object.assign(
    {},
    ...(await Promise.all(systems.map((p) => loadSystem(p.id)))).map((a) => a.satellites),
  )
  const list = (tag) =>
    systems
      .map((p) => {
        const rows = p.moons.filter((m) => tag === 'all' || data[m.id].tags.includes(tag))
        return rows.length
          ? '<h3>' + link(p) + '</h3>' + rows.map((m) => moonRow(m, data[m.id])).join('')
          : ''
      })
      .join('')
  const html = introduction() + catalog(list) + compare() + familiesAndLinks()
  return { html, list }
}
export async function credits() {
  const md = await (await fetch(asset('CREDITS.md'))).text()
  return (
    '<p class="lead">Maps, image processing and film sources for the explorer.</p><section><h2>Videos</h2>' +
    Object.values(videos)
      .map((v) => '<p>' + (v.page ? external(v.page, v.title) : v.title) + ' · ' + v.credit + '</p>')
      .join('') +
    '<p>Posters are frames from each film. NASA captions were converted to WebVTT. Silent sequences have descriptive captions. The Enceladus image sequence was converted to MP4.</p></section>' +
    md
      .split(/\r?\n/)
      .filter((t) => t && !t.startsWith('# '))
      .map((t) =>
        t.startsWith('## ')
          ? '<h2>' + t.slice(3) + '</h2>'
          : '<p>' +
            t
              .replace(/^- /, '')
              .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => external(url, label)) +
            '</p>',
      )
      .join('') +
    '<footer><a href="#/moons">Back to Moons</a></footer>'
  )
}

function introduction() {
  return `<p class="lead">The eight planets have ${total} known moons. Dwarf planet Pluto has ${counts.pluto} more. Small, distant moons are hard to spot. Astronomers add them to the count as repeated observations confirm their orbits.</p>
 <p class="note">As of December 2026 · ${external(countSource, 'NASA Space Place')} · Jupiter updated in April and Saturn in June.</p>
 <div class="jumps"><button data-jump="catalog">Explore 28 moons</button><button data-jump="compare">Compare sizes</button><button data-jump="families">The rest of the moons</button></div>
 <div class="counts">${planets
   .slice(1)
   .map((p) => `<a href="#/${p.id}">${p.name}<b>${counts[p.id]}</b></a>`)
   .join('')}</div>
 <section><h2>Kinds of moon</h2>${Object.entries(kinds)
   .map(([name, text]) => '<p><strong>' + name + '.</strong> ' + text + '</p>')
   .join('')}</section>
`
}

function catalog(list) {
  return ` <section id="catalog"><h2>Explore 28 moons</h2><p>“Has an atmosphere” means enough gas to sustain clouds and weather like Titan’s. Trace exospheres are excluded. Eruptions include observed plumes, even when activity is intermittent. Ocean candidates here have strong evidence for liquid water.</p>
 <div class="filters">${Object.entries(filters)
   .map(([id, name]) => `<button data-tag="${id}" aria-pressed="${id === 'all'}">${name}</button>`)
   .join('')}</div>
 <p class="note" aria-live="polite" id="results">28 moons · mean diameters</p><div id="rows">${list('all')}</div></section>
`
}

function familiesAndLinks() {
  return ` <section id="families"><h2>The rest of the moons</h2><p>Mercury and Venus have no known moons. For many small satellites, conditions are inferred from size, distance and reflected light.</p>
 ${systems.map((p) => `<h3>${link(p)} · ${counts[p.id]}</h3><p>${families[p.id]}</p>`).join('')}</section>
 <p class="note">Further reading · ${systems
   .slice(1)
   .map((p) =>
     external(
       'https://science.nasa.gov/' + (p.id === 'pluto' ? 'dwarf-planets/' : '') + p.id + '/moons/',
       p.name,
     ),
   )
   .join(' · ')}</p>
 <footer><a href="#/credits">Texture and video credits →</a></footer>`
}
