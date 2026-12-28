import * as T from 'three'

export const distances = [0, 119, 177, 240, 300, 370, 465, 533, 593, 650]
export function orbitLine(radius) {
  const points = Array.from({ length: 256 }, (_, i) => {
    const a = (i * Math.PI) / 128
    return new T.Vector3(radius * Math.cos(a), 0, radius * Math.sin(a))
  })
  return new T.LineLoop(
    new T.BufferGeometry().setFromPoints(points),
    new T.LineBasicMaterial({ color: 0xa4afc2, transparent: true, opacity: 0.24, depthWrite: false }),
  )
}
export function satelliteOffset(parent, i, time, rotation) {
  const b = parent.moons[i]
  const angle =
    (parent.id === 'saturn' ? -1.44 : -2.42) +
    i * 2.4 +
    (time * 0.016 * Math.sign(b.orbit)) / (1 + i * 0.14)
  const r =
    parent.id === 'saturn' ? 2.58 + i * 0.18 : parent.id === 'uranus' ? 2.17 + i * 0.24 : 1.42 + i * 0.29
  return new T.Vector3(Math.cos(angle) * r, Math.sin(angle) * r * 0.81, Math.sin(angle) * r * 0.586)
    .applyQuaternion(rotation)
    .multiplyScalar(parent.size)
}
