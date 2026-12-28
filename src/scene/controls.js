import * as T from 'three'
export function controls(canvas, scene) {
  const points = new Map(),
    ray = new T.Raycaster()
  const rig = scene.rig
  let dragged = false,
    start
  function hit(e) {
    ray.setFromCamera(
      new T.Vector2((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2),
      rig.camera,
    )
    return ray.intersectObjects(
      [...scene.objects.values()].filter((o) => o.root.visible).map((o) => o.mesh),
      false,
    )[0]?.object.userData.body
  }
  function zoom(f) {
    scene.dirty = true
    rig.zoom = T.MathUtils.clamp(rig.zoom * f, 0.65, 3)
  }
  function distance() {
    const [a, b] = points.values()
    return a.distanceTo(b)
  }
  canvas.addEventListener(
    'wheel',
    (e) => {
      if (innerWidth < 820 && scene.focus && !e.ctrlKey) return
      e.preventDefault()
      zoom(Math.exp(-e.deltaY * 0.001))
    },
    { passive: false },
  )
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    start = new T.Vector2(e.clientX, e.clientY)
    points.set(e.pointerId, start)
    dragged = points.size > 1
  }
  canvas.onpointermove = (e) => {
    const old = points.get(e.pointerId)
    if (!old) {
      canvas.style.cursor = hit(e) ? 'pointer' : 'grab'
      return
    }
    const next = new T.Vector2(e.clientX, e.clientY)
    if (points.size === 2) {
      const d = distance()
      points.set(e.pointerId, next)
      zoom(distance() / Math.max(d, 1))
    } else {
      if (next.distanceTo(start) > 4) dragged = true
      if (dragged) {
        scene.dirty = true
        rig.yaw -= (next.x - old.x) * 0.006
        rig.pitch += (next.y - old.y) * 0.006
      }
      points.set(e.pointerId, next)
    }
  }
  canvas.onpointercancel = (e) => {
    points.delete(e.pointerId)
    dragged = true
  }
  canvas.onpointerup = (e) => {
    if (
      !points.delete(e.pointerId) ||
      dragged ||
      start.distanceTo(new T.Vector2(e.clientX, e.clientY)) > 4
    )
      return
    const b = hit(e)
    if (b) location.hash = '#/' + b.path
  }
}
