export function rulerTicks(duration: number, minimumStep = 1): number[] {
  const end = Math.ceil(duration + 4)
  const step = Math.max(minimumStep, Math.ceil(end / 1000 / minimumStep) * minimumStep)
  return Array.from({ length: Math.floor(end / step) + 1 }, (_, i) => i * step)
}
