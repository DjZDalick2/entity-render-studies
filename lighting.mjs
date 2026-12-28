// Sample one timeline, ideally the audio clock, once per frame.
// A missed frame changes the sampling time without accumulating phase error.
export function lightingAt(seconds, eyes = 1, halo = 0.45) {
  const phase = ((seconds % 7) + 7) % 7
  const t = phase < 2.65 ? phase / 2.65 : Math.min(1, (7 - phase) / 4.04)
  const envelope = 0.5 - 0.5 * Math.cos(Math.PI * t)
  return {
    envelope,
    eyeEnergy: eyes * (0.105 + 0.895 * envelope),
    haloEnergy: halo * (0.074 + 0.926 * envelope),
  }
}
