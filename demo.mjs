import { nextFace } from './crystal.mjs'
import { cameraAt } from './camera.mjs'
import { lightingAt } from './lighting.mjs'
import { frameStats } from './timing.mjs'

let point = [0.11, -0.04, 0.08],
  direction = [0.14, 0.36, 0.92]
const rows = []
for (let bounce = 1; bounce <= 7; bounce++) {
  const hit = nextFace(point, direction)
  rows.push({
    bounce,
    face: hit.index,
    planesChecked: hit.tested,
    distance: hit.distance.toFixed(4),
  })
  point = hit.point
  direction = hit.reflected
}
console.table(rows)
const wide = { yaw: 6.1, distance: 672, fov: 49 },
  detail = { yaw: 0.18, distance: 282, fov: 14 }
console.table([0, 0.25, 0.5, 0.75, 1].map((t) => ({ progress: t, ...cameraAt(wide, detail, t) })))
console.table([0, 1.4, 2.65, 4.6, 7].map((t) => ({ seconds: t, ...lightingAt(t) })))
console.log('Illustrative frame intervals from synthetic data', frameStats([0, 16, 32, 63, 79, 95]))
