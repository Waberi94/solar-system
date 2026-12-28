import * as T from 'three'
const host = document.querySelector('#labels')
export class Labels {
  set(list) {
    host.hidden = false
    host.replaceChildren()
    this.items = list.map((o) => {
      const a = document.createElement('a')
      a.href = '#/' + o.b.path
      a.textContent = o.b.name
      host.append(a)
      return { a, o, width: a.offsetWidth }
    })
  }
  update(camera, hidden, focus) {
    host.hidden = hidden
    if (hidden) return
    const w = innerWidth,
      h = innerHeight,
      mobile = w < 820
    const taken = []
    if (focus) {
      const p = focus.root.position.clone().project(camera),
        r = focus.root.scale.x * camera.zoom
      taken.push({ x: ((1 + p.x) * w) / 2, y: ((1 - p.y) * h) / 2, w: r * 1.77, h: r * 1.77 })
    }
    const items = this.items.map(({ a, o, width }) => {
      const pos = o.root.position.clone().project(camera)
      const x = ((pos.x + 1) * w) / 2,
        y = ((1 - pos.y) * h) / 2,
        r = o.root.scale.x * camera.zoom * (o.b.id === 'saturn' ? 1.96 : 1)
      taken.push({ x, y, w: r * 1.7, h: r * 1.7 })
      return { a, x, y, r, width: a.offsetWidth || width }
    })
    const box = document.querySelector('main').getBoundingClientRect()
    taken.push({ x: box.x + box.width / 2, y: box.y + box.height / 2, w: box.width, h: box.height })
    for (const { a, x, y, r, width } of items) {
      a.hidden = x < 0 || x > w || y < 0 || y > h
      a.style.display = a.hidden ? 'none' : ''
      if (a.hidden) continue
      let best,
        score = Infinity
      for (let i = 0; i < 80; i++) {
        const angle = ((i % 8) * Math.PI) / 4,
          extra = Math.floor(i / 8) * 16
        const cx = T.MathUtils.clamp(
          x + Math.sin(angle) * (width / 2 + r + 6 + extra),
          (focus && !mobile ? box.right : 0) + width / 2 + 10,
          w - width / 2 - 10,
        )
        const cy = T.MathUtils.clamp(
          y + Math.cos(angle) * (r + 16 + extra),
          mobile ? 60 : 74,
          focus && mobile ? h * 0.465 : h - (mobile ? 116 : 132),
        )
        const hit = taken.some(
          (rect) =>
            Math.abs(rect.x - cx) < (rect.w + width) / 2 + 3 &&
            Math.abs(rect.y - cy) < (rect.h + 44) / 2,
        )
        const cost = (hit ? 1000 : 0) + Math.hypot(cx - x, cy - y) + i * 0.15
        if (cost < score) {
          score = cost
          best = { x: cx, y: cy, w: width, h: 44 }
        }
      }
      taken.push(best)
      a.style.transform =
        'translate(' + Math.round(best.x - width / 2) + 'px,' + Math.round(best.y - 22) + 'px)'
    }
  }
}
