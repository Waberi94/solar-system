import { asset } from './data/asset.js'
import { sourceTitles } from './data/sources.js'
import { bodies, planets } from './data/bodies.js'
import { article, counts, facts, fmt, formatDiameter, loadSystem } from './data/library.js'
import { videos, stream } from './data/videos.js'

export const link = (b, label = b.name) => '<a href="#/' + b.path + '">' + label + '</a>'
export const external = (url, label) =>
  '<a href="' + url + '" target="_blank" rel="noopener">' + label + ' ↗</a>'
export function thumb(b) {
  const fill = b.texture ? 'url(' + b.texture + ')' : b.accent
  const property = b.texture ? 'background-image' : 'background-color'
  return `<i aria-hidden="true" style="${property}:${fill}"></i>`
}
export function moonRow(b, a) {
  return `<a class="moonRow" href="#/${b.path}">${thumb(b)}<span><strong>${b.name}</strong>${a.summary}</span><span>${formatDiameter(b)}</span></a>`
}
function paragraphs(blocks) {
  return blocks.map((text) => '<p>' + text + '</p>').join('')
}
function section(id, title, body) {
  return '<section id="' + id + '"><h2>' + title + '</h2>' + body + '</section>'
}
function interior(b, a) {
  const sizes = {
    sun: [90, 64, 22],
    mercury: [90, 86, 74],
    venus: [90, 86, 46],
    earth: [90, 86, 49, 18],
    mars: [90, 85, 46],
    jupiter: [90, 73, 42],
    saturn: [90, 54, 34],
    uranus: [90, 72, 28],
    neptune: [90, 71, 29],
    pluto: [90, 86, 62],
  }[b.id]
  const colors =
    b.id === 'sun'
      ? ['#ef7636', '#ffb445', '#fff6b2']
      : a.rings
        ? [b.accent, '#60778c', '#e1ad79']
        : [b.accent, '#bc6949', '#f4ac57', '#fff1ac']
  const layers = sizes
    .map((r, i) => {
      return `<circle cx="102" cy="100" r="${r}" fill="${colors[i]}" ${a.rings && i === 2 ? 'filter="url(#diffuse)"' : ''}/><circle cx="102" cy="100" r="${r}" fill="url(#shade)"/>`
    })
    .join('')
  return `<figure><svg role="img" aria-label="Schematic interior of ${b.name}" viewBox="0 0 420 206"><defs><radialGradient id="shade" cx=".34" cy=".28" r=".73"><stop stop-color="#fff" stop-opacity=".20"/><stop offset="1" stop-color="#160e12" stop-opacity=".36"/></radialGradient><filter id="diffuse" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>${layers}
 ${sizes
   .map((r, i) => {
     const x = 102 + ((sizes[i + 1] || 0) + r) / 2,
       y = 24 + (i * 150) / (sizes.length - 1)
     const angle = (i / (sizes.length - 1) - 0.5) * 1.64,
       xx = 102 + (x - 102) * Math.cos(angle),
       yy = 100 + (x - 102) * Math.sin(angle)
     return `<path d="M${xx},${yy} L204,${y} H223" fill="none" stroke="#f1eddf" stroke-width="1"/><circle cx="${xx}" cy="${yy}" r="2.4" fill="#fff"/><text x="231" y="${y + 5}" font-size="15" fill="currentColor">${a.layers[i]}</text>`
   })
   .join('')}</svg><figcaption>Interior model · schematic, not to scale</figcaption></figure>`
}
function watch(b, v) {
  return section(
    'watch',
    'Watch',
    `<h3>${v.title}</h3>
 <video controls playsinline preload="none" poster="${asset('video/' + b.id + '.jpg')}" aria-label="${v.title}">
 <source src="${stream(v)}" type="video/mp4">${v.id ? '<source src="' + stream(v, 'small') + '" type="video/mp4">' : ''}
 <track default src="${asset('video/' + b.id + '.vtt')}" kind="captions" srclang="en" label="English"></video>
 <p class="videoError" role="alert" hidden>Playback is unavailable. ${v.page ? external(v.page, 'Watch on NASA') : 'Please try again.'}</p>
 <p class="note">${Math.floor(v.length / 60)}:${String(v.length % 60).padStart(2, '0')} ? ${v.credit} ${v.page ? external(v.page, 'NASA video page') : ''}</p>`,
  )
}
export function wireVideo(root, scene) {
  const v = root.querySelector('video')
  if (!v) return
  const fail = () => {
    if (v.isConnected) {
      root.querySelector('.videoError').hidden = false
      scene?.pause(false)
    }
  }
  v.onplaying = () => {
    if (v.isConnected) scene?.pause(true)
  }
  v.onpause = v.onended = () => {
    if (v.isConnected) scene?.pause(false)
  }
  v.onerror = fail
  v.querySelector('source:last-of-type').onerror = fail
  root.querySelector('.play').onclick = () => {
    root.querySelector('#watch').scrollIntoView({ block: 'start' })
    v.play().catch((e) => {
      if (e.name !== 'AbortError') fail()
    })
  }
}
function introduction(a, parent, v) {
  const jumps = {
    conditions: 'Conditions',
    ...(!parent ? { atmosphere: 'Atmosphere' } : {}),
    inside: 'Inside',
    exploration: 'Exploration',
    ...(!parent ? { moons: 'Moons' } : {}),
    ...(v ? { watch: 'Watch' } : {}),
  }
  const intro = `${a.intro.map((t) => '<p class="lead">' + t + '</p>').join('')}${v ? '<button class="play"><span aria-hidden="true">▶</span> Watch video</button>' : ''}
 <div class="jumps">${Object.entries(jumps)
   .map(([id, label]) => '<button data-jump="' + id + '">' + label + '</button>')
   .join('')}</div>`
  return intro
}
function keyFacts(b, a, parent) {
  const map = b.partialMap
    ? 'Parts of this map were never photographed; those areas are filled with a plain tone.'
    : b.textureKind === 'illustrative'
      ? b.id === 'nereid'
        ? 'Only distant views exist. The shape and surface of this 3D model are illustrative.'
        : 'No complete map of this surface exists. The 3D model is an illustration based on its known color and shape.'
      : ''
  const table =
    '<dl>' +
    Object.entries(facts(b, a))
      .map(([key, val]) => '<dt>' + key + '</dt><dd>' + val + '</dd>')
      .join('') +
    '</dl>'
  return section(
    'facts',
    'Key facts',
    table +
      `<p class="note">${parent ? 'Orbit distances are measured from center to center. Gravity estimates use mass and mean radius.' : 'Distances are orbital averages. Weight comparisons use Earth gravity. Mass stays the same.'}</p>` +
      (map ? '<p class="note">' + map + '</p>' : ''),
  )
}
function articleFooter(b, parent) {
  const list = parent ? parent.moons : planets,
    i = list.indexOf(b)
  return (
    '<footer>' +
    (parent
      ? link(parent, 'Back to ' + parent.name) +
        (list.length > 1
          ? link(
              list[(i + list.length - 1) % list.length],
              '← ' + list[(i + list.length - 1) % list.length].name,
            )
          : '')
      : '') +
    (list.length > 1
      ? link(list[(i + 1) % list.length], 'Next · ' + list[(i + 1) % list.length].name + ' →')
      : '') +
    '</footer>'
  )
}
function sources(a) {
  const items = a.sources.map((url) => {
    const publisher = url.includes('esa.int') ? 'ESA' : url.includes('ssd.jpl') ? 'JPL' : 'NASA'
    return '<li>' + external(url, publisher + ' · ' + sourceTitles[url]) + '</li>'
  })
  return section(
    'sources',
    'Sources',
    '<ul>' + items.join('') + '</ul><a href="#/credits">Texture and video credits</a>',
  )
}
export async function renderArticle(b) {
  const a = await article(b),
    parent = bodies.get(b.parent),
    v = videos[b.id]
  let html = introduction(a, parent, v) + keyFacts(b, a, parent)
  html += section(
    'conditions',
    parent ? 'Conditions' : 'What it is like there',
    paragraphs(a.conditions),
  )
  if (!parent) html += section('atmosphere', 'Atmosphere', paragraphs(a.atmosphere))
  html += section(
    'inside',
    parent ? 'Beneath the surface' : 'Inside',
    (parent ? '' : interior(b, a)) + paragraphs(a.inside),
  )
  if (parent) html += section('why', 'Why it matters', paragraphs(a.why))
  else html += section('formation', 'How it formed and changed', paragraphs(a.history))
  if (a.rings) html += section('rings', 'Rings', paragraphs(a.rings))
  html += section('exploration', 'Exploration', paragraphs(a.exploration))
  if (!parent) {
    const { satellites } = await loadSystem(b.id),
      more = counts[b.id] - b.moons.length
    html += section('unknown', 'Still unknown', paragraphs(a.unknown))
    html += section(
      'moons',
      'Moons',
      paragraphs(a.moons) +
        b.moons.map((m) => moonRow(m, satellites[m.id])).join('') +
        `<p class="note">${more > 0 ? fmt(more) + ' more known moons. ' : ''}<a href="#/moons">Explore all moon systems →</a></p>`,
    )
  }
  if (v) html += watch(b, v)
  return html + sources(a) + articleFooter(b, parent)
}
