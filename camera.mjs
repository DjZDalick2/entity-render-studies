// Angles in radians. Interpolate the wrapped difference so a move from
// 359° to 1° takes the two-degree path. Progress can run in either direction.
export function cameraAt(start, end, progress) {
  const t = Math.min(1, Math.max(0, progress))
  const amount = t * t * (3 - 2 * t)
  const delta = end.yaw - start.yaw
  const shortTurn = Math.atan2(Math.sin(delta), Math.cos(delta))
  const mix = (a, b) => a + (b - a) * amount
  return {
    yaw: start.yaw + shortTurn * amount,
    distance: mix(start.distance, end.distance),
    fov: mix(start.fov, end.fov),
  }
}
