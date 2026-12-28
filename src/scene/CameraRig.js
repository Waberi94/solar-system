import * as T from 'three'
const lerp = T.MathUtils.lerp
export const orientation = (yaw, pitch) =>
  new T.Quaternion().setFromEuler(new T.Euler(-pitch, yaw, 0, 'YXZ'))
export class CameraRig {
  camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 6000)
  current = null
  zoom = 1
  yaw = 0
  pitch = 0
  start(reduced) {
    this.from = reduced ? null : this.current
    this.startTime = performance.now()
    this.zoom = 1
    this.yaw = this.pitch = 0
  }
  update(target, now) {
    const { camera, from } = this
    const t = from ? T.MathUtils.clamp((now - this.startTime) / 1600, 0, 1) : 1
    const k = t * t * (3 - 2 * t)
    const state = {
      ...target,
      scale: target.scale * this.zoom,
      rotation: orientation(
        target.yaw + this.yaw,
        T.MathUtils.clamp(target.pitch + this.pitch, -1.53, 1.53),
      ),
    }
    if (t < 1) {
      state.center = from.center.clone().lerp(target.center, k)
      state.rotation = from.rotation.clone().slerp(state.rotation, k)
      state.scale = Math.exp(lerp(Math.log(from.scale), Math.log(state.scale), k))
      // Widen the field during transfers between distant systems.
      const span = from.center.distanceTo(target.center)
      const travel = span * 4 * k * (1 - k)
      const fit = Math.min(innerWidth, innerHeight) * 0.56
      state.scale = 1 / Math.hypot(1 / state.scale, travel / fit)
      state.x = lerp(from.x, state.x, k)
      state.y = lerp(from.y, state.y, k)
    } else this.from = null
    this.current = state
    const w = innerWidth,
      h = innerHeight
    camera.left = -w / 2
    camera.right = w / 2
    camera.top = h / 2
    camera.bottom = -h / 2
    camera.zoom = state.scale
    camera.quaternion.copy(state.rotation)
    camera.position.set(0, 0, 2600).applyQuaternion(state.rotation).add(state.center)
    camera.setViewOffset(w, h, w * (0.5 - state.x), h * (0.5 - state.y), w, h)
    camera.updateMatrixWorld()
    return k
  }
}
