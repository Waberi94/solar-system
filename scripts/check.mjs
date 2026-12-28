import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import sharp from 'sharp'
import { bodies, planets } from '../src/data/bodies.js'
import { article, counts, total } from '../src/data/library.js'
import { sourceTitles } from '../src/data/sources.js'
import { videos } from '../src/data/videos.js'
import { renderArticle } from '../src/articles.js'
import { directory } from '../src/directory.js'
import { online } from './online.mjs'

const routes = new Set(['', 'moons', 'credits', ...bodies.keys()])
const urls = new Set()
function links(html, name) {
  for (const [, path] of html.matchAll(/href="#\/([^"]*)"/g))
    assert(routes.has(path), name + ' invalid link ' + path)
  for (const [, jump] of html.matchAll(/data-jump="([^"]+)"/g))
    assert(html.includes('id="' + jump + '"'), name + ' invalid section ' + jump)
}
async function checkBody(b) {
  const a = await article(b)
  assert.doesNotMatch(a.temp, /\d\s*°?\s*(?:K|kelvins?)\b/i, b.path + ' must use Celsius')
  const fields = b.parent
    ? ['why', 'summary', 'discovery']
    : ['history', 'atmosphere', 'layers', 'moons', 'unknown', 'gravity']
  if (['jupiter', 'saturn', 'uranus', 'neptune'].includes(b.id)) fields.push('rings')
  for (const field of ['intro', 'conditions', 'inside', 'exploration', 'temp', ...fields]) {
    assert(a[field] && String(a[field]).trim(), b.path + ' lacks ' + field)
  }
  if (b.parent) assert('gm' in a, b.id)
  for (const key of ['intro', 'conditions', 'inside', 'exploration'])
    assert(
      Array.isArray(a[key]) && a[key].every((t) => typeof t === 'string' && t.trim()),
      b.path + ' invalid prose ' + key,
    )
  assert(a.sources.length >= 2, b.path + ' missing sources')
  for (const url of a.sources) {
    assert(/^https:\/\/([\w.-]+\.)?(nasa\.gov|esa\.int)\//.test(url), url)
    assert(sourceTitles[url], b.id + ' missing citation title: ' + url)
    urls.add(url)
  }
  if (b.texture) await image('public' + b.texture)
  else assert.equal(b.textureKind, 'illustrative')
  const html = await renderArticle(b)
  links(html, b.path)
  if (!b.parent)
    assert.equal((html.match(/<text /g) || []).length, a.layers.length, b.name + ' layer labels')
  if (b.textureKind === 'illustrative') assert(/illustrat/i.test(html))
  if (b.partialMap) assert(html.includes('plain tone'))
  for (const moon of b.moons) assert(html.includes('href="#/' + moon.path + '"'))
}
async function image(path) {
  const { info } = await sharp(path).raw().toBuffer({ resolveWithObject: true })
  assert(info.width > 10 && info.height > 10, path)
}
async function captions(id) {
  const s = (await readFile('public/video/' + id + '.vtt', 'utf8')).replaceAll('\r', '').trim()
  const [header, ...blocks] = s.split(/\n{2,}/)
  assert(header === 'WEBVTT' && blocks.length, id)
  let previous = -1
  for (const block of blocks) {
    const cue = block.match(/^(?:\d+\n)?(\d+:\d\d:\d\d\.\d{3}) --> (\d+:\d\d:\d\d\.\d{3})\n([\s\S]+)$/)
    assert(cue, id + ' invalid WebVTT cue ' + block)
    const seconds = (value) => value.split(':').reduce((x, v) => x * 60 + Number(v), 0)
    const start = seconds(cue[1])
    assert(start >= previous && seconds(cue[2]) > start && cue[3].trim(), id + ' invalid cue timing')
    previous = start
  }
}
assert.equal(planets.length, 10)
assert.equal(bodies.size, 38)
assert.equal(total, 456)
assert.deepEqual(
  planets.slice(1).map((p) => counts[p.id]),
  [0, 0, 1, 2, 115, 293, 29, 16, 5],
)
for (const p of planets) {
  assert(videos[p.id], p.id)
  assert(
    p.moons.every((m, i) => m.parent === p.id && (!i || p.moons[i - 1].distance < m.distance)),
    p.name,
  )
}
for (const b of bodies.values()) await checkBody(b)
const { html } = await directory()
links(html, 'moons')
for (const [, url] of html.matchAll(/href="(https:[^"]+)"/g)) urls.add(url)
assert.equal(html.match(/class="moonRow"/g).length, 28)
const credits = await readFile('public/CREDITS.md', 'utf8')
for (const file of await readdir('public/textures')) {
  assert(credits.includes('[' + file + ']'), file)
  await image('public/textures/' + file)
}
for (const [id, v] of Object.entries(videos)) {
  await image('public/video/' + id + '.jpg')
  await captions(id)
  if (v.src?.startsWith('/'))
    assert.equal((await readFile('public' + v.src)).toString('ascii', 4, 8), 'ftyp')
}
console.log(
  '38 articles, 28 moon rows, 456 planetary moons + 5 Pluto moons, internal links, textures and ' +
    Object.keys(videos).length +
    ' captioned videos passed',
)
if (process.argv.includes('--online')) {
  const { results, errors } = await online(urls)
  assert.deepEqual(errors, [])
  console.log(Object.keys(results).length + ' source URLs and all remote MP4 streams passed')
}
