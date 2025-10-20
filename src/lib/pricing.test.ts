import { calcTotal } from './pricing'

test('calculates totals correctly', () => {
  expect(calcTotal(1, 0)).toBe(249)
  expect(calcTotal(2, 0)).toBe(498)
  expect(calcTotal(1, 1)).toBe(288)
  expect(calcTotal(3, 2)).toBe(249 * 3 + 39 * 2)
})
