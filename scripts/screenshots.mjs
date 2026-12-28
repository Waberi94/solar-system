import { chromium } from 'playwright'
import { createServer } from 'vite'
import { bodies } from '../src/data/bodies.js'
import { mkdir, readdir, readFile } from 'node:fs/promises'
import sharp from 'sharp'
import assert from 'node:assert/strict'

const dir = '.screenshots/m2'
await mkdir(dir, { recursive: true })
const files = await readdir('public/textures'),
  credits = await readFile('public/CREDITS.md', 'utf8')
for (const f of files) {
  assert(credits.includes('[' + f + ']'), f)
  const { info } = await sharp('public/textures/' + f)
    .raw()
    .toBuffer({ resolveWithObject: true })
  assert(f.endsWith('.png') || info.width === 2 * info.height, f)
}
console.log(files.length, 'textures decoded and credited')
const server = await createServer({ server: { host: '127.0.0.1', port: 5193 }, logLevel: 'error' })
await server.listen()
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
const errors = []
const capture = async (page, name) => {
  await page.mouse.move(1, 1)
  await page.screenshot({ path: dir + '/' + name + '.png' })
  if (['mars-mobile', 'saturn-mobile'].includes(name)) {
    const { channels } = await sharp(dir + '/' + name + '.png')
      .extract({ left: 173, top: 210, width: 44, height: 44 })
      .png()
      .toBuffer()
      .then((b) => sharp(b).stats())
    assert(channels[0].mean > 45, 'Missing visible globe in ' + name)
  }
  console.log(name)
}
async function go(page, path) {
  await page.goto(server.resolvedUrls.local[0] + '#/' + path)
  await page.waitForFunction(
    (path) =>
      location.hash === '#/' + path &&
      document.body.dataset.article === 'ready' &&
      document.body.dataset.ready === 'true' &&
      document.querySelector('#status').hidden &&
      document.querySelector('h1').textContent.toLowerCase() ===
        (path.split('/').at(-1) || 'the solar system'),
    path,
  )
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
  })
}
async function jump(page, id) {
  await page.locator('[data-jump="' + id + '"]').click()
  await page.waitForTimeout(220)
}
async function video(page, path) {
  await go(page, path)
  await page.locator('.play').click()
  await page.waitForFunction(
    () => {
      const v = document.querySelector('video')
      return v.currentTime > 0 && !v.paused && v.textTracks[0].cues?.length > 0
    },
    null,
    { timeout: 45000 },
  )
  console.log(
    path,
    await page.locator('video').evaluate((v) => [v.currentTime, v.textTracks[0].cues.length]),
  )
  if (path === 'earth') {
    await page.locator('video').evaluate((v) => {
      v.currentTime = 18
    })
    await page.waitForFunction(() => {
      const v = document.querySelector('video')
      return v.currentTime > 18.2 && !v.seeking && !v.paused && v.readyState >= 2
    })
    await capture(page, 'video-playing')
  }
  await page.locator('video').evaluate((v) => v.pause())
}
async function checkWorlds(page, width, height) {
  const shots =
    width === 390
      ? ['', 'mars', 'saturn']
      : [
          '',
          'sun',
          'earth',
          'mars',
          'jupiter',
          'saturn',
          'uranus',
          'jupiter/europa',
          'saturn/titan',
          'pluto',
          'jupiter/io',
          'saturn/enceladus',
          'saturn/hyperion',
        ]
  const routes = new Set([...shots, ...(!process.argv.includes('--quick') ? bodies.keys() : [])])
  for (const path of routes) {
    await go(page, path)
    const layout = await page.evaluate(() => ({
      article: document.querySelector('article').innerText.length,
      overflow:
        document.documentElement.scrollWidth > innerWidth ||
        document.querySelector('main').scrollWidth > document.querySelector('main').clientWidth + 1,
    }))
    assert(layout.article > (path ? 500 : 50), path + ' missing text')
    assert(!layout.overflow, path + ' overflow at ' + width)
    const boxes = await page
      .locator('#labels a:visible')
      .evaluateAll((nodes) => nodes.map((a) => a.getBoundingClientRect().toJSON()))
    assert.equal(boxes.length, path ? bodies.get(path).moons.length : 10, path)
    for (const [i, a] of boxes.entries())
      for (const b of boxes.slice(i + 1))
        assert(
          a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top,
          'Label overlap at ' + path,
        )
    assert(
      await page.locator('h1').evaluate((h) => h.scrollWidth <= h.clientWidth + 1),
      'Heading overflow at ' + path,
    )
    if (shots.includes(path)) {
      const name = (path || 'overview').replace('/', '-') + (width === 390 ? '-mobile' : '')
      await capture(page, name)
      if (
        (width === 1440 && ['jupiter', 'earth'].includes(path)) ||
        (width === 390 && path === 'mars')
      ) {
        await jump(page, path === 'jupiter' ? 'inside' : 'conditions')
        await capture(page, name + (path === 'jupiter' ? '-inside' : '-mid'))
      }
    }
  }
  console.log(width, height, routes.size, 'routes')
}

async function checkDirectory(page, width) {
  await go(page, 'moons')
  await capture(page, width === 390 ? 'moons-mobile' : 'moons')
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await jump(page, 'catalog')
  if (width === 1440) await capture(page, 'moons-list')
  for (const [id, n] of Object.entries({ air: 1, shape: 7, active: 3, ocean: 3, all: 28 })) {
    await page.locator('[data-tag="' + id + '"]').click()
    assert.equal(await page.locator('.moonRow').count(), n, id)
    if (id === 'shape')
      assert.deepEqual(await page.locator('#rows strong').allTextContents(), [
        'Phobos',
        'Deimos',
        'Amalthea',
        'Hyperion',
        'Proteus',
        'Nix',
        'Hydra',
      ])
  }
  await jump(page, 'compare')
  if (width === 1440) await capture(page, 'moons-compare')
  await go(page, 'credits')
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
}

async function checkNavigation(page) {
  await go(page, 'saturn')
  await page.locator('#labels a[href="#/saturn/titan"]').click()
  await page.waitForURL('**/#/saturn/titan')
  await page.keyboard.press('Escape')
  await page.waitForURL('**/#/saturn')
  await page.keyboard.press('ArrowRight')
  await page.waitForURL('**/#/uranus')
  await page.goBack()
  await page.waitForURL('**/#/saturn')
  await page.goForward()
  await page.waitForURL('**/#/uranus')
  await page.goto(server.resolvedUrls.local[0] + '#/invalid')
  await page.waitForURL('**/#/')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.locator('nav a[href="#/earth"]').click()
  await page.waitForFunction(() => document.body.dataset.ready === 'false')
  await page.locator('nav a[href="#/mars"]').click()
  await page.waitForFunction(
    () => document.body.dataset.ready === 'true' && document.querySelector('h1').textContent === 'Mars',
  )
  assert.equal(await page.title(), 'Mars \u2014 Solar System')
  const before = page.url()
  await page.mouse.move(195, 228)
  await page.mouse.down()
  await page.mouse.move(261, 259, { steps: 4 })
  await page.mouse.up()
  assert.equal(page.url(), before)
  await page.mouse.wheel(0, 200)
  await page.keyboard.press('Escape')
  await page.waitForURL('**/#/')
  await page.waitForFunction(
    () => document.body.dataset.ready === 'true' && document.body.dataset.view === 'overview',
  )
  await page.mouse.click(195, 451)
  await page.waitForURL('**/#/sun')
}

async function checkFallback() {
  const fallback = await browser.newPage()
  await fallback.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null
  })
  await fallback.goto(server.resolvedUrls.local[0] + '#/jupiter/europa')
  await fallback.waitForSelector('.fallback', { state: 'attached' })
  assert.equal(await fallback.locator('h1').textContent(), 'Europa')
}

try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e)
  })
  page.on('console', (m) => {
    if (m.type() === 'error') {
      errors.push(m.text())
      console.error(m.text())
    }
  })
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await checkWorlds(page, width, height)
    await checkDirectory(page, width)
    if (width === 1440 && !process.argv.includes('--visual')) {
      await video(page, 'earth/moon')
      await video(page, 'earth')
    }
  }
  await checkNavigation(page)
  await checkFallback()
  console.log('Navigation, history, interrupted flight and fallback passed')
  assert.deepEqual(errors, [])
  console.log('No browser errors')
} finally {
  await browser.close()
  await server.close()
}
