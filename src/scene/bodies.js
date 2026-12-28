import * as T from 'three'
import { asset } from '../data/asset.js'
import { surface, material, clouds, air, rings, corona } from './materials.js'

const sphere = new T.SphereGeometry(1, 128, 80)
const atmosphere = {
  earth: 0x509bff,
  mars: 0xffad7b,
  venus: 0xffdfab,
  titan: 0xffac4f,
  uranus: 0x9beeff,
  neptune: 0x598eff,
}
const shapes = {
  phobos: [1.22, 1, 0.83],
  deimos: [1.21, 0.93, 0.83],
  amalthea: [1.39, 0.87, 0.77],
  hyperion: [1.24, 0.98, 0.81],
  proteus: [1.09, 1, 0.93],
  nix: [1.34, 0.92, 0.81],
  hydra: [1.4, 0.96, 0.73],
  nereid: [1.1, 0.96, 0.93],
  phoebe: [1, 0.97, 0.93],
}
function geometry(id) {
  if (!shapes[id]) return sphere
  const geo = sphere.clone(),
    pos = geo.attributes.position,
    v = new T.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const { x, y, z } = v
    v.multiplyScalar(
      1 +
        0.05 * Math.sin(x * 5 + y * 4) * Math.cos(z * 6) +
        0.024 * Math.sin(y * 12 - z * 7 + x * 9) +
        0.013 * Math.cos(z * 19 + x * 28),
    )
    pos.setXYZ(i, ...v.toArray())
  }
  geo.scale(...shapes[id])
  geo.computeVertexNormals()
  return geo
}
function illustrative(b) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = b.accent
  ctx.fillRect(0, 0, 1024, 512)
  let seed = b.radius * 100
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 26000; i++) {
    const x = rand() * 1024,
      y = rand() * 512,
      r = ((b.id === 'hyperion' ? 42 : 24) * Math.pow(rand(), 3)) / (1 + i / 550) + 0.5
    for (const cx of [x, x < 512 ? x + 1024 : x - 1024]) {
      if (cx + r < 0 || cx - r > 1024) continue
      const g = ctx.createRadialGradient(cx, y - r * 0.18, 0, cx, y, r)
      g.addColorStop(0, '#1c120fb0')
      g.addColorStop(0.68, '#25191248')
      g.addColorStop(0.8, '#ffedd544')
      g.addColorStop(1, '#20191500')
      ctx.fillStyle = g
      ctx.fillRect(cx - r, y - r, r * 2, r * 2)
    }
  }
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.wrapS = T.RepeatWrapping
  return tex
}
function ring(inner, outer, mat) {
  const geo = new T.RingGeometry(inner, outer, 256)
  const uv = geo.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, i < 257 ? 0 : 1, 0.5)
  geo.rotateX(-Math.PI / 2)
  mat.side = T.DoubleSide
  return new T.Mesh(geo, mat)
}
export function createBody(b, load) {
  const root = new T.Group(),
    axis = new T.Group()
  root.add(axis)
  axis.rotation.z = -T.MathUtils.degToRad(b.tilt ?? 0)
  const tint =
    { titan: 0xffb456, europa: 0xffe3bf, phobos: 0xffdcc3, pluto: 0xffe0c7, triton: 0xffe1e0 }[b.id] ||
    0xffffff
  const u = {
    surface: { value: b.texture ? load(b.texture) : illustrative(b) },
    time: { value: 0 },
    ambient: { value: 0.035 },
    tint: { value: new T.Color(tint) },
    lightDir: { value: new T.Vector3() },
    localSun: { value: new T.Vector3() },
    night: { value: b.id === 'earth' ? load(asset('textures/earth_nightmap.jpg')) : null },
    ringMap: { value: b.id === 'saturn' ? load(asset('textures/saturn_ring_alpha.png')) : null },
  }
  const mesh = new T.Mesh(geometry(b.id), surface(b, u))
  mesh.userData.body = b
  axis.add(mesh)
  let cloud
  if (b.id === 'earth') {
    cloud = new T.Mesh(
      sphere,
      material({ ...u, surface: { value: load(asset('textures/earth_clouds.jpg')) } }, clouds, true),
    )
    cloud.scale.setScalar(1.006)
    axis.add(cloud)
  }
  if (atmosphere[b.id]) {
    const haze = new T.Mesh(
      sphere,
      material({ ...u, tint: { value: new T.Color(atmosphere[b.id]) } }, air, true),
    )
    haze.scale.setScalar(1.014)
    haze.renderOrder = 3
    axis.add(haze)
  }
  if (b.id === 'sun') root.add(corona())
  if (b.id === 'saturn') axis.add(ring(1.15, 2.32, material(u, rings, true)))
  if (b.id === 'uranus')
    for (const r of [1.59, 1.68, 1.76, 1.93]) {
      axis.add(
        ring(
          r,
          r + 0.012,
          new T.MeshBasicMaterial({
            color: 0xb8caca,
            opacity: 0.32,
            transparent: true,
            depthWrite: false,
          }),
        ),
      )
    }
  return { b, root, mesh, axis, u, cloud }
}
