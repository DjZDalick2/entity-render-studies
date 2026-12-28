// A small equivalent of the inner facet search. Each half-space contains
// points p where dot(normal, p) <= distance. Normals are unit length.
const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0)
export const unit = (a) => {
  const length = Math.hypot(...a)
  if (!length || !Number.isFinite(length)) throw new RangeError('Expected a direction')
  return a.map((x) => x / length)
}

// An analytic octahedron |x| + |y| + |z| <= 1. No mesh file is required.
export const faces = Array.from({ length: 8 }, (_, i) => ({
  normal: unit([1, 2, 4].map((bit) => (i & bit ? 1 : -1))),
  distance: 1 / Math.sqrt(3),
}))
const all = faces.map((_, i) => i)

// An outward ray can only hit faces for which dot(normal, ray) > 0.
// Cache a conservative list for each of the eight direction octants.
// This deliberately small example trades tight bounds for easy inspection.
const octant = (v) => v.reduce((mask, x, axis) => (x >= 0 ? mask | (1 << axis) : mask), 0)
const candidates = faces.map(({ normal }) =>
  all.filter((i) => faces[i].normal.some((x, axis) => x * normal[axis] > 0))
)
export function nextFace(origin, direction, useLookup = true) {
  const ray = unit(direction)
  const ids = useLookup ? candidates[octant(ray)] : all
  let index = -1,
    distance = Infinity
  for (const i of ids) {
    const plane = faces[i]
    const speed = dot(plane.normal, ray)
    if (speed <= 1e-9) continue
    const t = (plane.distance - dot(plane.normal, origin)) / speed
    if (t > 1e-8 && t < distance) {
      index = i
      distance = t
    }
  }
  if (index < 0) throw new RangeError('Start the ray inside the stone')
  const n = faces[index].normal
  const point = origin.map((x, i) => x + ray[i] * distance)
  const incidence = dot(n, ray)
  // Reflection only. The full shader also computes transmission.
  const reflected = ray.map((x, i) => x - 2 * incidence * n[i])
  return { index, distance, point, reflected, tested: ids.length }
}
