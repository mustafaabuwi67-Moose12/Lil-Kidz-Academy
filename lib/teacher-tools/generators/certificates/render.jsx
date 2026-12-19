/**
 * Certificates & Reward Charts: options -> printable pages. Pure and
 * deterministic. Vector drawing only (no new illustrations). A typed name is
 * drawn on the page and nowhere else (see config.js).
 */
import { site } from '@/lib/site'
import { getPaper } from '@/lib/teacher-tools/paper'
import { colorsFor } from '@/lib/teacher-tools/render/colors'
import { MotifCluster } from '@/lib/teacher-tools/render/motifs'
import { pageLayout, USAGE_TERMS, WorksheetPage } from '@/lib/teacher-tools/render/page'
import { SunMark, Text } from '@/lib/teacher-tools/render/primitives'
import { FONTS, fitSize, wrap } from '@/lib/teacher-tools/render/text'
import { getTheme } from '@/lib/teacher-tools/themes'
import { cleanName, normalize } from './config'
import { AWARDS, DAY_SETS, GOALS, WRITE_IN } from './content'

const GOLD = '#F5B52E'
const WEBSITE = site.domain.replace(/^https?:\/\//, '')

export function renderCertificates(input) {
  const o = normalize(input)
  const paper = getPaper(o.paper)
  const theme = getTheme(o.theme)
  const colors = colorsFor(o.mode, theme)
  const ctx = { o, paper, theme, colors }
  let element
  let label
  if (o.kind === 'certificate') {
    element = certificatePage(ctx)
    label = 'Certificate'
  } else if (o.kind === 'sticker-chart') {
    element = stickerChartPage(ctx)
    label = 'Sticker chart'
  } else {
    element = weeklyChartPage(ctx)
    label = 'Weekly chart'
  }
  return { options: o, paper, pages: [{ key: 'page-0', label, short: '1', element }], maxRows: Infinity, warnings: [] }
}

/* ---------------------------------------------------------------- certificates */

function certificatePage({ o, paper, theme, colors }) {
  const W = paper.width
  const H = paper.height
  const m = 26
  const footerH = 30
  const name = cleanName(o.childName)
  const award = AWARDS[o.award]
  const boxes =
    o.perPage === 2
      ? [0, 1].map((i) => {
          const h = (H - m * 2 - footerH - 18) / 2
          return { x: m, y: m + i * (h + 18), w: W - m * 2, h }
        })
      : [{ x: m, y: m, w: W - m * 2, h: H - m * 2 - footerH }]
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${award.label} certificate`} data-worksheet-page="">
      <rect x="0" y="0" width={W} height={H} fill="#FFFFFF" />
      {boxes.map((b, i) => (
        <Certificate key={i} {...b} wide={o.perPage === 2} award={award} awardId={o.award} name={name} border={o.border} signLines={o.signLines} theme={theme} colors={colors} />
      ))}
      {o.perPage === 2 ? (
        <g>
          <line x1={m} x2={W - m} y1={boxes[0].y + boxes[0].h + 9} y2={boxes[0].y + boxes[0].h + 9} stroke={colors.soft} strokeWidth={0.9} strokeDasharray="6 5" />
        </g>
      ) : null}
      <CertificateFooter x={m} y={H - m - 8} width={W - m * 2} colors={colors} />
    </svg>
  )
}

function CertificateFooter({ x, y, width, colors }) {
  return (
    <g>
      <SunMark x={x + 8} y={y - 2} size={15} colors={colors} />
      <Text x={x + 20} y={y + 1} font={FONTS.title} size={9} fill={colors.soft}>{`Little Kidz Academy · ${WEBSITE}`}</Text>
      <Text x={x + width} y={y + 1} font={FONTS.body} size={7.5} fill={colors.soft} anchor="end">{USAGE_TERMS.join(' ')}</Text>
    </g>
  )
}

const heading = (awardId) => (awardId.endsWith('-graduate') ? 'Certificate of Completion' : 'Certificate of Achievement')

function Certificate({ x, y, w, h, wide, award, awardId, name, border, signLines, theme, colors }) {
  const bw = colors.mode === 'bw'
  const accent = bw ? colors.ink : colors.accent
  const ink = colors.ink
  const s = wide ? h / 340 : w / 552 // scale for type and decoration
  // Text column: centered on the certificate, or right of the medal on wide ones.
  const col = wide ? { cx: x + w * 0.6, width: w * 0.68 } : { cx: x + w / 2, width: w * 0.78 }
  const at = (f) => y + h * f
  const L = wide
    ? { head: 0.2, title: 0.37, to: 0.47, name: 0.61, reason: 0.72, sign: 0.885, medal: [x + w * 0.16, at(0.46), h * 0.17] }
    : { head: 0.11, title: 0.43, to: 0.51, name: 0.62, reason: 0.715, sign: 0.885, medal: [x + w / 2, at(0.25), w * 0.085] }
  const titleSize = fitSize(award.label, FONTS.title, col.width, wide ? 36 : 50, 18)
  const nameSize = name ? fitSize(name, FONTS.title, col.width * 0.9, wide ? 34 : 46, 16) : 0
  const reasonSize = wide ? 13 : 17
  const reasonLines = wrap(award.reason, FONTS.body, reasonSize, col.width).slice(0, 2)
  const signW = wide ? w * 0.24 : w * 0.3

  return (
    <g>
      {/* Frame: thick outer line, thin inner line. */}
      <rect x={x} y={y} width={w} height={h} rx={14 * s} fill={bw ? '#FFFFFF' : colors.tint} stroke={accent} strokeWidth={4} />
      <rect x={x + 11 * s} y={y + 11 * s} width={w - 22 * s} height={h - 22 * s} rx={9 * s} fill="#FFFFFF" stroke={accent} strokeWidth={1.2} />
      {border === 'stars' ? <StarBorder x={x} y={y} w={w} h={h} s={s} colors={colors} /> : <RibbonBorder x={x} y={y} w={w} h={h} s={s} wide={wide} theme={theme} colors={colors} />}

      <Rosette cx={L.medal[0]} cy={L.medal[1]} r={L.medal[2]} colors={colors} />

      <Text x={col.cx} y={at(L.head)} font={FONTS.title} size={(wide ? 15 : 21) } fill={colors.soft} anchor="middle">{heading(awardId)}</Text>
      <Text x={col.cx} y={at(L.title)} font={FONTS.title} size={titleSize} fill={accent} anchor="middle">{award.label}</Text>
      <Text x={col.cx} y={at(L.to)} font={FONTS.body} size={wide ? 12 : 15} fill={ink} anchor="middle">This certificate is proudly presented to</Text>
      {name ? (
        <Text x={col.cx} y={at(L.name)} font={FONTS.title} size={nameSize} fill={ink} anchor="middle">{name}</Text>
      ) : (
        <line x1={col.cx - col.width * 0.4} x2={col.cx + col.width * 0.4} y1={at(L.name)} y2={at(L.name)} stroke={colors.line} strokeWidth={1.2} />
      )}
      {reasonLines.map((line, i) => (
        <Text key={i} x={col.cx} y={at(L.reason) + i * reasonSize * 1.25} font={FONTS.body} size={reasonSize} fill={ink} anchor="middle">{line}</Text>
      ))}
      {signLines ? (
        <g>
          {[
            [wide ? x + w * 0.3 : x + w * 0.12, 'Teacher or grown-up'],
            [wide ? x + w * 0.84 - signW : x + w * 0.88 - signW, 'Date'],
          ].map(([lx, text]) => (
            <g key={text}>
              <line x1={lx} x2={lx + signW} y1={at(L.sign)} y2={at(L.sign)} stroke={colors.line} strokeWidth={1} />
              <Text x={lx + signW / 2} y={at(L.sign) + (wide ? 11 : 14)} font={FONTS.body} size={wide ? 9 : 11} fill={colors.soft} anchor="middle">{text}</Text>
            </g>
          ))}
        </g>
      ) : null}
    </g>
  )
}

const starPath = (r, ri = r * 0.45) => {
  const pts = []
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rr = i % 2 ? ri : r
    pts.push(`${(rr * Math.cos(a)).toFixed(2)} ${(rr * Math.sin(a)).toFixed(2)}`)
  }
  return `M${pts.join(' L')}Z`
}

function Star({ cx, cy, r, fill, stroke, strokeWidth = 1.4 }) {
  return <path d={starPath(r)} transform={`translate(${cx} ${cy})`} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
}

/** Stars in the corners and along the top and bottom edges. */
function StarBorder({ x, y, w, h, s, colors }) {
  const bw = colors.mode === 'bw'
  const palette = bw ? ['#FFFFFF'] : colors.motif
  const stroke = bw ? colors.ink : colors.motifStroke
  const out = []
  const inset = 30 * s
  const corners = [[x + inset, y + inset], [x + w - inset, y + inset], [x + inset, y + h - inset], [x + w - inset, y + h - inset]]
  corners.forEach(([cx, cy], i) => out.push(<Star key={`c${i}`} cx={cx} cy={cy} r={13 * s} fill={bw ? '#FFFFFF' : GOLD} stroke={stroke} />))
  const n = Math.max(4, Math.round(w / (70 * s)))
  for (let i = 1; i < n; i++) {
    const cx = x + inset + ((w - inset * 2) * i) / n
    out.push(<Star key={`t${i}`} cx={cx} cy={y + 11 * s} r={4.5 * s} fill={palette[i % palette.length]} stroke={stroke} strokeWidth={0.8} />)
    out.push(<Star key={`b${i}`} cx={cx} cy={y + h - 11 * s} r={4.5 * s} fill={palette[(i + 1) % palette.length]} stroke={stroke} strokeWidth={0.8} />)
  }
  return <g>{out}</g>
}

/** The theme's decorations in the four corners. */
function RibbonBorder({ x, y, w, h, s, wide, theme, colors }) {
  const bw = w * (wide ? 0.12 : 0.2)
  const bh = 34 * s
  return (
    <g>
      <MotifCluster type={theme.motif} x={x + 18 * s} y={y + 16 * s} width={bw} height={bh} colors={colors} count={4} />
      <MotifCluster type={theme.motif} x={x + w - 18 * s - bw} y={y + 16 * s} width={bw} height={bh} colors={colors} count={4} />
      <MotifCluster type={theme.motif} x={x + 18 * s} y={y + h - 16 * s - bh} width={bw} height={bh} colors={colors} count={4} />
      <MotifCluster type={theme.motif} x={x + w - 18 * s - bw} y={y + h - 16 * s - bh} width={bw} height={bh} colors={colors} count={4} />
    </g>
  )
}

/** Award rosette: ribbon tails, scalloped medal and a star. */
function Rosette({ cx, cy, r, colors }) {
  const bw = colors.mode === 'bw'
  const accent = bw ? '#FFFFFF' : colors.accent
  const stroke = bw ? colors.ink : colors.motifStroke
  const pts = []
  for (let i = 0; i < 32; i++) {
    const a = (i * Math.PI) / 16
    const rr = i % 2 ? r * 0.9 : r
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)} ${(cy + rr * Math.sin(a)).toFixed(2)}`)
  }
  const tail = (dir) => {
    const x0 = cx + dir * r * 0.25
    return `M${x0 - r * 0.28} ${cy + r * 0.5} L${x0 + dir * r * 0.35 - r * 0.28} ${cy + r * 1.55} L${x0 + dir * r * 0.35 - r * 0.02} ${cy + r * 1.35} L${x0 + dir * r * 0.35 + r * 0.22} ${cy + r * 1.6} L${x0 + r * 0.28} ${cy + r * 0.5}Z`
  }
  return (
    <g>
      <path d={tail(-1)} fill={accent} stroke={stroke} strokeWidth={1.4} strokeLinejoin="round" />
      <path d={tail(1)} fill={accent} stroke={stroke} strokeWidth={1.4} strokeLinejoin="round" />
      <path d={`M${pts.join(' L')}Z`} fill={bw ? '#FFFFFF' : GOLD} stroke={stroke} strokeWidth={1.6} strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={r * 0.7} fill="#FFFFFF" stroke={stroke} strokeWidth={1.2} />
      <Star cx={cx} cy={cy + r * 0.04} r={r * 0.5} fill={bw ? '#FFFFFF' : GOLD} stroke={stroke} strokeWidth={1.4} />
    </g>
  )
}

/* ---------------------------------------------------------------- charts */

function RewardBox({ x, y, width, height, colors }) {
  const bw = colors.mode === 'bw'
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx={14} fill={bw ? '#FFFFFF' : colors.tint} stroke={bw ? colors.ink : colors.accent} strokeWidth={1.6} />
      <Star cx={x + 30} cy={y + height / 2} r={16} fill={bw ? '#FFFFFF' : GOLD} stroke={bw ? colors.ink : colors.motifStroke} />
      <Text x={x + 58} y={y + 30} font={FONTS.title} size={17} fill={colors.ink}>When I finish my chart, I get:</Text>
      <line x1={x + 58} x2={x + width - 20} y1={y + height - 20} y2={y + height - 20} stroke={colors.line} strokeWidth={1} />
    </g>
  )
}

function GoalLine({ x, y, width, goal, colors }) {
  if (goal === WRITE_IN) {
    return (
      <g>
        <Text x={x} y={y} font={FONTS.title} size={20} fill={colors.ink}>My goal:</Text>
        <line x1={x + 88} x2={x + width} y1={y + 2} y2={y + 2} stroke={colors.line} strokeWidth={1} />
      </g>
    )
  }
  const text = GOALS[goal].label
  return (
    <g>
      <Text x={x} y={y} font={FONTS.title} size={20} fill={colors.soft}>My goal:</Text>
      <Text x={x + 88} y={y} font={FONTS.title} size={fitSize(text, FONTS.title, width - 88, 24, 14)} fill={colors.mode === 'bw' ? colors.ink : colors.accent}>{text}</Text>
    </g>
  )
}

const GRIDS = { 10: [5, 2], 15: [5, 3], 20: [5, 4], 30: [6, 5] }

function stickerChartPage({ o, paper, theme, colors }) {
  const layout = pageLayout(paper, { nameLine: o.nameLine })
  const c = layout.content
  const bw = colors.mode === 'bw'
  const [cols, rows] = GRIDS[o.spaces]
  const top = c.y + 30
  const boxH = o.rewardBox ? 96 : 0
  const gridH = c.height - (top - c.y) - (boxH ? boxH + 18 : 0)
  const cw = c.width / cols
  const ch = Math.min(gridH / rows, cw * 1.05)
  const gy = top + (gridH - ch * rows) / 2
  const r = Math.min(cw, ch) * 0.4
  const cells = []
  for (let i = 0; i < o.spaces; i++) {
    const row = Math.floor(i / cols)
    const col = row % 2 ? cols - 1 - (i % cols) : i % cols // snake order: easy to follow
    const cx = c.x + cw * (col + 0.5)
    const cy = gy + ch * (row + 0.5)
    const last = i === o.spaces - 1
    cells.push(
      <g key={i}>
        {last ? (
          <Star cx={cx} cy={cy} r={r * 1.18} fill={bw ? '#FFFFFF' : GOLD} stroke={colors.ink} strokeWidth={1.6} />
        ) : (
          <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={bw ? colors.ink : colors.motif[i % colors.motif.length]} strokeWidth={3} strokeDasharray="7 5" />
        )}
        <Text x={cx} y={cy + r * 0.18} font={FONTS.title} size={r * 0.5} fill={last ? colors.ink : colors.faint} anchor="middle">{String(i + 1)}</Text>
      </g>,
    )
  }
  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title="My Sticker Chart" subtitle="Add a sticker or a stamp each time you reach your goal." nameLine={o.nameLine} label="Sticker chart">
      <GoalLine x={c.x} y={c.y + 8} width={c.width} goal={o.goal} colors={colors} />
      {cells}
      {o.rewardBox ? <RewardBox x={c.x} y={c.y + c.height - boxH} width={c.width} height={boxH} colors={colors} /> : null}
    </WorksheetPage>
  )
}

function weeklyChartPage({ o, paper, theme, colors }) {
  const layout = pageLayout(paper, { nameLine: o.nameLine })
  const c = layout.content
  const bw = colors.mode === 'bw'
  const days = DAY_SETS[o.days].days
  const goals = [...o.weeklyGoals, ...(o.weeklyGoals.length < 6 ? [null] : [])]
  const boxH = o.rewardBox ? 96 : 0
  const headH = 34
  const totalH = 40
  const avail = c.height - (boxH ? boxH + 18 : 0) - headH - totalH - 8
  const rowH = Math.min(avail / goals.length, 96)
  const labelW = c.width * (days.length > 5 ? 0.3 : 0.34)
  const cellW = (c.width - labelW) / days.length
  const y0 = c.y
  const line = bw ? colors.ink : colors.line
  const out = []
  out.push(<rect key="head" x={c.x} y={y0} width={c.width} height={headH} rx={8} fill={bw ? '#FFFFFF' : colors.tint} stroke={line} strokeWidth={1} />)
  out.push(<Text key="goal" x={c.x + 12} y={y0 + 23} font={FONTS.title} size={15} fill={colors.ink}>Goal</Text>)
  days.forEach((d, i) => out.push(<Text key={d} x={c.x + labelW + cellW * (i + 0.5)} y={y0 + 23} font={FONTS.title} size={15} fill={bw ? colors.ink : colors.accent} anchor="middle">{d}</Text>))
  goals.forEach((g, r) => {
    const y = y0 + headH + r * rowH
    out.push(<rect key={`row${r}`} x={c.x} y={y} width={c.width} height={rowH} fill="none" stroke={line} strokeWidth={0.9} />)
    if (g) {
      const size = 15
      const lines = wrap(g, FONTS.bold, size, labelW - 20).slice(0, 2)
      lines.forEach((t, i) => out.push(<Text key={`g${r}${i}`} x={c.x + 12} y={y + rowH / 2 + (i - (lines.length - 1) / 2) * size * 1.2 + size * 0.35} font={FONTS.bold} size={size} fill={colors.ink}>{t}</Text>))
    } else {
      out.push(<line key={`w${r}`} x1={c.x + 12} x2={c.x + labelW - 12} y1={y + rowH * 0.68} y2={y + rowH * 0.68} stroke={colors.faint} strokeWidth={1} />)
    }
    days.forEach((d, i) => {
      const cx = c.x + labelW + cellW * (i + 0.5)
      out.push(<line key={`v${r}${i}`} x1={c.x + labelW + cellW * i} x2={c.x + labelW + cellW * i} y1={y} y2={y + rowH} stroke={line} strokeWidth={0.9} />)
      out.push(<Star key={`s${r}${i}`} cx={cx} cy={y + rowH / 2} r={Math.min(cellW, rowH) * 0.28} fill="none" stroke={colors.faint} strokeWidth={1.2} />)
    })
  })
  const ty = y0 + headH + goals.length * rowH + 8
  out.push(<Text key="total" x={c.x + 12} y={ty + 25} font={FONTS.title} size={17} fill={colors.ink}>Stars this week:</Text>)
  out.push(<rect key="tbox" x={c.x + 150} y={ty + 4} width={70} height={30} rx={8} fill="#FFFFFF" stroke={line} strokeWidth={1.2} />)
  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title="My Weekly Reward Chart" subtitle="Add a sticker or a check for each goal you meet." nameLine={o.nameLine} label="Weekly reward chart">
      {out}
      {o.rewardBox ? <RewardBox x={c.x} y={c.y + c.height - boxH} width={c.width} height={boxH} colors={colors} /> : null}
    </WorksheetPage>
  )
}
