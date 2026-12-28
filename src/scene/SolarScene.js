import * as T from 'three'
import { bodies, planets } from '../data/bodies.js'
import { createBody } from './bodies.js'
import { CameraRig, orientation } from './CameraRig.js'
import { distances, orbitLine, satelliteOffset } from './orbits.js'
import { Labels } from './labels.js'
import { controls } from './controls.js'

export class SolarScene {
  world = new T.Scene()
  rig = new CameraRig()
  labels = new Labels()
  objects = new Map()
  reduced = matchMedia('(prefers-reduced-motion: reduce)')
  time = 0
  constructor(canvas, status) {
    this.renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
    this.renderer.toneMapping = T.ACESFilmicToneMapping
    this.renderer.outputColorSpace = T.SRGBColorSpace
    const manager = new T.LoadingManager()
    manager.onStart = () => {
      status.hidden = false
    }
    manager.onProgress = (_, n, total) => {
      status.textContent = 'Loading ' + Math.round((100 * n) / total) + '%'
    }
    manager.onLoad = () => {
      status.hidden = true
      this.dirty = true
    }
    const loader = new T.TextureLoader(manager)
    this.load = (path) => {
      const texture = loader.load(path)
      texture.colorSpace = T.SRGBColorSpace
      texture.wrapS = T.RepeatWrapping
      texture.generateMipmaps = true
      texture.minFilter = T.LinearMipmapLinearFilter
      texture.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy())
      return texture
    }
    this.lines = new T.Group()
    this.world.add(this.lines)
    planets.forEach((b, i) => {
      this.add(b)
      if (i) this.lines.add(orbitLine(distances[i]))
    })
    const resize = () => {
      this.dirty = true
      this.renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, 1.5), 2))
      this.renderer.setSize(innerWidth, innerHeight, false)
    }
    resize()
    window.addEventListener('resize', resize)
    controls(canvas, this)
    this.reduced.addEventListener('change', () => {
      this.dirty = true
    })
    const run = () => {
      cancelAnimationFrame(this.frame)
      this.last = performance.now()
      if (!document.hidden && !this.paused) this.frame = requestAnimationFrame(this.draw)
    }
    this.pause = (paused) => {
      this.paused = paused
      run()
    }
    document.addEventListener('visibilitychange', run)
    run()
  }
  add(b) {
    if (this.objects.has(b.id)) return
    const obj = createBody(b, this.load)
    this.objects.set(b.id, obj)
    this.world.add(obj.root)
  }
  visit(b, placeholder) {
    // Snapshot the rendered pose so a new flight can interrupt any previous one.
    this.departure = new Map()
    for (const { root } of this.objects.values()) {
      if (root.visible)
        this.departure.set(root, { position: root.position.clone(), scale: root.scale.x })
    }
    this.lineOpacity = this.lines.visible ? this.lines.children[0].material.opacity : 0
    this.dirty = true
    this.focus = b
    document.body.dataset.ready = 'false'
    this.parent = bodies.get(b?.parent) || b
    this.parent?.moons.forEach((m) => this.add(m))
    const list = placeholder || b?.parent ? [] : b ? b.moons : planets
    this.labels.set(list.map((m) => this.objects.get(m.id)))
    this.rig.start(this.reduced.matches)
  }
  draw = (now) => {
    this.frame = requestAnimationFrame(this.draw)
    const dt = Math.min((now - this.last) / 1000, 0.08)
    this.last = now
    if (!this.reduced.matches) this.time += dt
    else this.rig.from = null
    const w = innerWidth,
      h = innerHeight,
      mobile = w < 820,
      b = this.focus,
      parent = this.parent
    const { rig, objects, time } = this
    const scale = mobile ? Math.min(w / 1450, h / 1980) : Math.min(w / 1420, h / 855)
    const target = {
      center: new T.Vector3(),
      x: 0.5,
      y: mobile ? 0.535 : 0.525,
      scale,
      yaw: 0,
      pitch: mobile ? 1.12 : 0.385,
    }
    for (const o of objects.values()) o.root.visible = false
    planets.forEach((p, i) => {
      const o = objects.get(p.id),
        a = p.phase - (time * 0.004) / (1 + i * 0.32)
      o.root.position.set(Math.cos(a) * distances[i], 0, Math.sin(a) * distances[i])
      o.root.scale.setScalar(p.size * (mobile ? 1.45 : 1))
      o.root.visible = !b || p === parent
      o.root.rotation.y = -Math.PI / 2 - a + 0.55
    })
    this.lines.visible = !b
    if (b) {
      const obj = objects.get(parent.id),
        pos = obj.root.position
      obj.root.scale.setScalar(parent.size)
      const yaw = parent.id === 'sun' ? 0 : Math.atan2(-pos.x, -pos.z) + 1.143
      const pitch = parent.id === 'saturn' ? 0.24 : 0.16
      const base = orientation(yaw, pitch)
      const fraction =
        {
          saturn: 0.11,
          uranus: 0.145,
          jupiter: 0.178,
          pluto: 0.2,
          neptune: 0.19,
          mars: 0.224,
          earth: 0.235,
        }[b.id] || 0.268
      const extent =
        { saturn: 4.16, uranus: 3.26, jupiter: 2.75, neptune: 2.2, pluto: 2.2, mars: 1.87, earth: 1.56 }[
          b.id
        ] || (b.parent ? 1.85 : 1.2)
      const radius = Math.min(
        Math.min(mobile ? w * 0.91 : w * 0.54, h * (mobile ? 0.43 : 0.81)) *
          fraction *
          (mobile ? 1.5 : 1.2),
        (mobile ? w * 0.434 : w * 0.285) / extent,
        (mobile ? h * 0.216 : h * 0.386) / (extent * 0.84),
      )
      Object.assign(target, {
        yaw,
        pitch,
        x: mobile ? 0.5 : 0.683,
        y: mobile ? 0.274 : 0.461,
        center: pos.clone(),
        scale: radius / parent.size,
      })
      parent.moons.forEach((m, i) => {
        const o = objects.get(m.id)
        o.root.visible = !b.parent || b === m
        o.root.scale.setScalar(parent.size * (0.044 + 0.085 * Math.sqrt(m.radius / 2632)))
        o.root.position.copy(pos).add(satelliteOffset(parent, i, time, base))
        if (m === b) {
          target.center = o.root.position.clone()
          target.scale = radius / o.root.scale.x
        }
      })
    }
    const k = rig.update(target, now)
    if (b?.parent) {
      // Forced perspective in the orthographic view keeps the parent in the distance.
      const obj = objects.get(parent.id),
        r = objects.get(b.id).root.scale.x
      obj.root.position.copy(
        target.center
          .clone()
          .add(
            new T.Vector3(mobile ? 1.27 : 1.38, 0.94, -5)
              .multiplyScalar(r)
              .applyQuaternion(orientation(target.yaw, target.pitch)),
          ),
      )
      obj.root.scale.setScalar(r * 0.215)
    }
    const opacity = T.MathUtils.lerp(this.lineOpacity, b ? 0 : 0.24, k)
    this.lines.visible = opacity > 0
    if (this.lines.visible) for (const line of this.lines.children) line.material.opacity = opacity
    if (k < 1) {
      for (const { root } of objects.values()) {
        const start = this.departure.get(root)
        if (!start && !root.visible) continue
        const size = root.visible ? root.scale.x : 0
        if (start) root.position.lerp(start.position, 1 - k)
        root.scale.setScalar(T.MathUtils.lerp(start?.scale ?? 0, size, k))
        root.visible = root.scale.x > 0.0001
      }
    } else this.departure.clear()
    const inverse = rig.camera.quaternion.clone().invert()
    for (const { root, axis, u, mesh, cloud, b: data } of objects.values()) {
      if (!root.visible) continue
      const sun = root.position.clone().negate().normalize()
      u.lightDir.value.copy(sun).applyQuaternion(inverse)
      u.localSun.value.copy(sun).applyQuaternion(axis.getWorldQuaternion(new T.Quaternion()).invert())
      u.ambient.value = b?.id === data.id ? 0.044 : 0.2
      u.time.value = time
      if (data.id === 'uranus')
        for (const band of axis.children) {
          if (band.geometry?.type === 'RingGeometry')
            band.material.opacity = 0.28 * T.MathUtils.smoothstep(root.scale.x * rig.camera.zoom, 32, 74)
        }
      // The pole already includes the tilt past 90 degrees for retrograde planets.
      mesh.rotation.y =
        ({ earth: 3.2, titan: 3.8, europa: 1.25, jupiter: 3.55, pluto: -2.22 }[data.id] ?? 1.7) +
        (time * 0.028) / Math.pow(Math.abs(data.spin), 0.23)
      if (data.id === 'hyperion') mesh.rotation.x = 0.52 * Math.sin(time * 0.041)
      if (cloud) cloud.rotation.y = mesh.rotation.y + time * 0.005
    }
    this.labels.update(rig.camera, k < 1, b && objects.get(b.id))
    // Static views only need to draw again after input, image loads or a resize.
    if (!this.reduced.matches || this.dirty) this.renderer.render(this.world, rig.camera)
    this.dirty = false
    document.body.dataset.ready = String(k === 1)
  }
}
