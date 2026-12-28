import { bodies, planets } from './data/bodies.js'
export function router(change) {
  let body, renderedHash
  function read() {
    if (renderedHash === location.hash) return
    const path = location.hash.slice(2)
    body = location.hash.startsWith('#/') ? bodies.get(path) : undefined
    if (!location.hash.startsWith('#/') || (!body && !['moons', 'credits'].includes(path) && path))
      history.replaceState(null, '', '#/')
    renderedHash = location.hash
    change(body, body ? 'detail' : location.hash.slice(2) || 'overview')
  }
  window.addEventListener('popstate', read)
  window.addEventListener('hashchange', read)
  window.addEventListener('keydown', (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
    read()
    if (event.key === 'Escape') location.hash = '#/' + (body?.parent || '')
    if (event.target.closest('a,input,textarea,select,button,video,[contenteditable]')) return
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!step) return
    const index = body ? planets.indexOf(bodies.get(body.parent) || body) : step === 1 ? -1 : 0
    location.hash = '#/' + planets[(index + step + planets.length) % planets.length].id
  })
  read()
}
