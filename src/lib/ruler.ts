export function rulerTicks(duration: number): number[] {
  const end = Math.ceil(duration + 4)
  const step = Math.max(1, Math.ceil(end / 1000))
  return Array.from({ length: Math.floor(end / step) + 1 }, (_, i) => i * step)
}
