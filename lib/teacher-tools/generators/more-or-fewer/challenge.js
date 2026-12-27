/**
 * Ten number pairs for a harder page, built directly (nothing is drawn at random and thrown away):
 *   2 pairs of neighbors (14 and 15), 2 pairs that differ by 2 or 3, 4 pairs further apart,
 *   all from 10 to 20, and 2 pairs that cross ten (8 and 12). The answer is on the left in half of them.
 */
import { shuffle } from '@/lib/teacher-tools/random'

const PLAN = [
  { n: 2, from: 10, to: 20, min: 1, max: 1 },
  { n: 2, from: 10, to: 20, min: 2, max: 3 },
  { n: 4, from: 10, to: 20, min: 4, max: 10 },
  { n: 2, from: 6, to: 14, min: 1, max: 6, crossing: true },
]
const SAME_NUMBER = 3

export function challengePairs(rand, answerIsBigger) {
  const uses = {}
  const chosen = []
  for (const step of PLAN) {
    const all = []
    for (let a = step.from; a < step.to; a++) for (let b = a + step.min; b <= Math.min(step.to, a + step.max); b++) if (!step.crossing || (a < 10 && b >= 10)) all.push([a, b])
    const order = shuffle(all, rand)
    const got = []
    // A number is used up to three times; a fourth time only if a step could not be filled otherwise.
    for (const limit of [SAME_NUMBER, SAME_NUMBER + 1]) {
      for (const [a, b] of order) {
        if (got.length === step.n) break
        if (got.some((x) => x[0] === a && x[1] === b) || (uses[a] || 0) >= limit || (uses[b] || 0) >= limit) continue
        uses[a] = (uses[a] || 0) + 1
        uses[b] = (uses[b] || 0) + 1
        got.push([a, b])
      }
    }
    chosen.push(...got)
  }
  // Sides: two left and two right in every four questions, then one of each.
  const sides = [...shuffle([0, 0, 1, 1], rand), ...shuffle([0, 0, 1, 1], rand), ...shuffle([0, 1], rand)]
  return shuffle(chosen, rand).map(([small, big], i) => ((sides[i] === 0) === answerIsBigger ? [big, small] : [small, big]))
}
