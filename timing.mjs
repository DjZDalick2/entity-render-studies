// Pass animation frame timestamps in milliseconds from one continuous run.
// A 95th percentile interval captures long frames that the mean can hide.
export function frameStats(times, target = 60) {
  if (times.length < 2 || !Number.isFinite(target) || target <= 0)
    throw new RangeError('Provide at least two timestamps and a positive target')
  const intervals = times.slice(1).map((time, i) => time - times[i])
  if (intervals.some((dt) => !Number.isFinite(dt) || dt <= 0))
    throw new RangeError('Timestamps must increase')
  intervals.sort((a, b) => a - b)
  return {
    frames: intervals.length,
    fps: (1000 * intervals.length) / (times.at(-1) - times[0]),
    p95ms: intervals[Math.ceil(intervals.length * 0.95) - 1],
    overBudget: intervals.filter((dt) => dt > 1000 / target + 1e-5).length,
  }
}
