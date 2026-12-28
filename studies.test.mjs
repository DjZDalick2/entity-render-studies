import { test } from 'node:test'
import assert from 'node:assert/strict'
import { faces, nextFace } from './crystal.mjs'
import { cameraAt } from './camera.mjs'
import { lightingAt } from './lighting.mjs'
import { frameStats } from './timing.mjs'

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' differs from ' + b)
test('The lookup retains the first hit for 4,096 repeatable rays', () => {
  let seed = 19
  const sample = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2 ** 32) * 2 - 1
  for (let i = 0; i < 4096; i++) {
    const origin = Array.from({ length: 3 }, () => sample() * 0.32)
    const ray = [sample(), sample(), sample()]
    const hit = nextFace(origin, ray)
    const full = nextFace(origin, ray, false)
    assert.equal(hit.index, full.index)
    near(hit.distance, full.distance)
    near(Math.hypot(...hit.reflected), 1)
    near(
      hit.point.reduce((sum, x) => sum + Math.abs(x), 0),
      1
    )
    assert.ok(hit.tested < faces.length)
  }
})
test('Axial ray and degenerate direction', () => {
  near(nextFace([0, 0, 0], [0, 1, 0]).distance, 1)
  assert.throws(() => nextFace([0, 0, 0], [0, 0, 0]), RangeError)
})
test('The camera wraps, clamps and reverses', () => {
  const rad = Math.PI / 180
  const a = { yaw: 359 * rad, distance: 640, fov: 50 },
    b = { yaw: rad, distance: 240, fov: 14 }
  near(cameraAt(a, b, 0.5).yaw, 360 * rad)
  near(cameraAt(a, b, -1).distance, a.distance)
  near(cameraAt(a, b, 2).fov, b.fov)
  near(cameraAt(a, b, 0.2).distance, cameraAt(b, a, 0.8).distance)
})
test('Lighting wraps on the audio timeline and preserves separate dimmers', () => {
  near(lightingAt(0).envelope, 0)
  near(lightingAt(2.65).eyeEnergy, 1)
  near(lightingAt(2.65, 0).haloEnergy, 0.45)
  near(lightingAt(2.65, 0).eyeEnergy, 0)
  near(lightingAt(-1).envelope, lightingAt(69).envelope)
})
test('Frame rate uses elapsed time and counts missed budgets', () => {
  const data = frameStats([0, 10, 20, 30, 70])
  near(data.fps, 4000 / 70)
  assert.equal(data.p95ms, 40)
  assert.equal(data.overBudget, 1)
  assert.throws(() => frameStats([10, 10]))
})
