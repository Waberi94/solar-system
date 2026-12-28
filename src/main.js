import './styles.css'
import { planets } from './data/bodies.js'
import { router } from './router.js'
import { SolarScene } from './scene/SolarScene.js'

const nav = document.querySelector('nav'),
  content = document.querySelector('main')
const title = content.querySelector('h1'),
  status = document.querySelector('#status')
for (const b of planets) {
  const a = document.createElement('a')
  a.href = '#/' + b.id
  a.innerHTML = '<i></i>' + b.name
  a.style.setProperty('--thumb', 'url(' + b.texture + ')')
  a.style.setProperty('--size', Math.round(10 + b.size * 0.42) + 'px')
  nav.append(a)
}
const canvas = document.querySelector('canvas')
let scene
if (canvas.getContext('webgl2', { antialias: true, alpha: true })) {
  scene = new SolarScene(canvas, status)
} else {
  status.textContent = 'WebGL is unavailable. Use the links to explore each world.'
  document.body.classList.add('fallback')
}
function fitTitle() {
  title.style.fontSize = ''
  if (title.scrollWidth > title.clientWidth)
    title.style.fontSize =
      Math.floor(
        (parseFloat(getComputedStyle(title).fontSize) * title.clientWidth) / title.scrollWidth,
      ) + 'px'
}
window.addEventListener('resize', fitTitle)
document.fonts.ready.then(fitTitle)

import { renderArticle, wireVideo } from './articles.js'
import { directory, credits } from './directory.js'
const articleRoot = content.querySelector('article')
let version = 0
function highlight(b) {
  for (const a of nav.children) {
    if (b && a.hash === '#/' + (b.parent || b.id)) {
      a.setAttribute('aria-current', 'page')
      nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.clientWidth) / 2
    } else a.removeAttribute('aria-current')
  }
}
function reset(view, b) {
  content.querySelector('video')?.pause()
  articleRoot.replaceChildren()
  document.body.dataset.view = view
  document.body.dataset.article = 'loading'
  document.documentElement.style.setProperty('--accent', b?.accent || '#eceae4')
  const name = b?.name || { moons: 'Moons', credits: 'Credits' }[view] || 'The Solar System'
  title.textContent = name
  document.title = view === 'overview' ? name : name + ' — Solar System'
  fitTitle()
  content.scrollTop = 0
  window.scrollTo(0, 0)
  title.focus({ preventScroll: true })
  highlight(b)
  const standalone = ['moons', 'credits'].includes(view)
  scene?.visit(b, standalone)
  scene?.pause(standalone)
  if (standalone) document.body.dataset.ready = 'true'
}
function filters(list) {
  const rows = content.querySelector('#rows')
  for (const button of content.querySelectorAll('[data-tag]')) {
    button.onclick = () => {
      for (const option of content.querySelectorAll('[data-tag]'))
        option.setAttribute('aria-pressed', String(option === button))
      rows.innerHTML = list(button.dataset.tag)
      const count = rows.querySelectorAll('.moonRow').length
      content.querySelector('#results').textContent =
        count + (count === 1 ? ' moon' : ' moons') + ' · mean diameters'
    }
  }
}
router(async (b, view) => {
  const request = ++version
  reset(view, b)
  let html, list
  if (b) html = await renderArticle(b)
  else if (view === 'moons') ({ html, list } = await directory())
  else if (view === 'credits') html = await credits()
  else html = '<p>One star, eight planets and hundreds of moons. Choose a world to visit it.</p>'
  if (request !== version) return
  articleRoot.innerHTML = html
  if (list) filters(list)
  for (const jump of content.querySelectorAll('[data-jump]')) {
    jump.onclick = () =>
      content.querySelector('#' + jump.dataset.jump).scrollIntoView({ block: 'start' })
  }
  wireVideo(content, scene)
  fitTitle()
  document.body.dataset.article = 'ready'
})
import './reading.css'
