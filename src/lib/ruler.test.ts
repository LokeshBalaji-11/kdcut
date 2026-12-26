import { expect, it } from 'vitest'
import { rulerTicks } from './ruler'

it('retains whole seconds and four seconds of padding', () => {
  expect(rulerTicks(1.2)).toEqual([0, 1, 2, 3, 4, 5, 6])
})

it.each([86400, 5e9])('bounds ticks at %i seconds without shifting labels', duration => {
  const ticks = rulerTicks(duration)
  expect(ticks.length).toBeLessThanOrEqual(1001)
  expect(ticks[0]).toBe(0)
  expect(ticks[2]).toBe(2 * ticks[1])
  expect(ticks.at(-1)! + ticks[1]).toBeGreaterThan(duration)
})

it('keeps zoom-dependent intervals on short and long timelines', () => {
  expect(rulerTicks(5, 5)).toEqual([0, 5])
  expect(rulerTicks(10, 2)).toEqual([0, 2, 4, 6, 8, 10, 12, 14])
  const ticks = rulerTicks(86400, 5)
  expect(ticks.length).toBeLessThanOrEqual(1001)
  expect(ticks[1] % 5).toBe(0)
})
