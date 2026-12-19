/**
 * Answer marks for answer keys: a ring around a whole group or picture, and a
 * check mark. Green in color printing, black in black-and-white. Pure
 * functions of their props, like primitives.jsx.
 *
 * `answer` is not drawn: it names what the ring marks (for example "a" or
 * "triangle") so the Worksheet Factory can recompute the answer and compare.
 */
import { Text } from './primitives'
import { FONTS, textWidth } from './text'

export const answerInk = (colors) => (colors.mode === 'bw' ? colors.ink : '#1FA463')

/** A rounded rectangle drawn around an answer. */
export function AnswerRing({ x, y, width, height, colors, radius = 16 }) {
  return <rect x={x} y={y} width={width} height={height} rx={radius} fill="none" stroke={answerInk(colors)} strokeWidth={3.2} />
}

/** A round ring around an answer centered on (cx, cy). */
export function AnswerCircle({ cx, cy, r, colors }) {
  return <circle cx={cx} cy={cy} r={r} fill="none" stroke={answerInk(colors)} strokeWidth={3} />
}

/**
 * Words to choose from (typed, in the title font), spread across a width, with
 * the answer ringed on answer keys. Every copy of `answer` is ringed, so the
 * same component serves "circle the name" and "find every 'the'".
 * `y` is the vertical middle of the row.
 */
export function WordChoices({ items, answer, showAnswer = false, x, y, width, size, colors }) {
  const step = width / items.length
  return (
    <g>
      {items.map((word, i) => {
        const cx = x + step * (i + 0.5)
        const w = textWidth(word, FONTS.title, size)
        const hit = showAnswer && word === answer
        return (
          <g key={`${word}-${i}`}>
            <Text x={cx} y={y + size * 0.36} font={FONTS.title} size={size} fill={colors.ink} anchor="middle">{word}</Text>
            {hit ? <rect x={cx - w / 2 - size * 0.42} y={y - size * 0.78} width={w + size * 0.84} height={size * 1.56} rx={size * 0.78} fill="none" stroke={answerInk(colors)} strokeWidth={3} /> : null}
          </g>
        )
      })}
    </g>
  )
}
