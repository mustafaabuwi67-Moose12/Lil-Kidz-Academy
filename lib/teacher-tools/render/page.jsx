/**
 * The Little Kidz Academy worksheet page: frame, name and date lines, themed
 * title banner, footer with branding, website address and usage terms.
 * Tools draw their activity inside `layout.content` (page coordinates, points).
 */
import { site } from '@/lib/site'
import { MotifCluster } from './motifs'
import { SunMark, Text } from './primitives'
import { FONTS, fitSize } from './text'

export const USAGE_TERMS = ['Free for home and classroom use.', 'Not for resale or commercial redistribution.']
const WEBSITE = site.domain.replace(/^https?:\/\//, '')

/** Page regions for a paper size. All values in points. */
export function pageLayout(paper, { nameLine = true, compact = false } = {}) {
  const inset = 22
  const left = 44
  const right = paper.width - 44
  const nameY = nameLine ? 54 : 30
  const bannerY = nameLine ? 66 : 40
  const bannerH = compact ? 42 : 60
  const footerY = paper.height - 48
  return {
    width: paper.width,
    height: paper.height,
    inset,
    nameY,
    banner: { x: left, y: bannerY, width: right - left, height: bannerH },
    content: { x: left, y: bannerY + bannerH + 16, width: right - left, height: footerY - 12 - (bannerY + bannerH + 16) },
    footerY,
  }
}

export function WorksheetPage({ layout, colors, theme, title, subtitle, nameLine = true, children, label, badge }) {
  const { width: W, height: H, inset, banner } = layout
  const bw = colors.mode === 'bw'
  const compact = banner.height < 50
  const titleMax = banner.width * 0.64 - 18
  const titleSize = fitSize(title, FONTS.title, titleMax, compact ? 22 : 27, 14)
  const subSize = fitSize(subtitle || '', FONTS.body, titleMax, 12.5, 9)
  const ink = colors.ink
  const lineW = 0.9

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label || title}
      data-worksheet-page=""
    >
      <rect x="0" y="0" width={W} height={H} fill="#FFFFFF" />
      <rect x={inset} y={inset} width={W - inset * 2} height={H - inset * 2} rx="16" fill="none" stroke={colors.frame} strokeWidth={bw ? 1.1 : 1.6} />

      {nameLine ? (
        <g>
          <Text x={banner.x} y={layout.nameY} font={FONTS.bold} size={11} fill={ink}>Name</Text>
          <line x1={banner.x + 36} x2={banner.x + banner.width * 0.62} y1={layout.nameY + 2} y2={layout.nameY + 2} stroke={colors.line} strokeWidth={lineW} />
          <Text x={banner.x + banner.width * 0.68} y={layout.nameY} font={FONTS.bold} size={11} fill={ink}>Date</Text>
          <line x1={banner.x + banner.width * 0.68 + 31} x2={banner.x + banner.width} y1={layout.nameY + 2} y2={layout.nameY + 2} stroke={colors.line} strokeWidth={lineW} />
        </g>
      ) : null}

      <rect x={banner.x} y={banner.y} width={banner.width} height={banner.height} rx="14" fill={bw ? '#FFFFFF' : colors.tint} stroke={bw ? '#111111' : 'none'} strokeWidth={bw ? 1 : 0} />
      {badge ? (
        <g>
          <rect x={banner.x + banner.width - 118} y={banner.y + banner.height / 2 - 13} width={104} height={26} rx={13} fill={bw ? '#FFFFFF' : colors.accent} stroke={bw ? ink : 'none'} strokeWidth={1.2} />
          <Text x={banner.x + banner.width - 66} y={banner.y + banner.height / 2 + 4.5} font={FONTS.title} size={13} fill={bw ? ink : '#FFFFFF'} anchor="middle">{badge}</Text>
        </g>
      ) : (
        <MotifCluster type={theme.motif} x={banner.x + banner.width * 0.66} y={banner.y + 6} width={banner.width * 0.32} height={banner.height - 12} colors={colors} />
      )}
      <Text x={banner.x + 16} y={compact ? banner.y + banner.height / 2 + titleSize * 0.36 : banner.y + 30} font={FONTS.title} size={titleSize} fill={bw ? ink : colors.accent}>
        {title}
      </Text>
      {subtitle && !compact ? (
        <Text x={banner.x + 16} y={banner.y + 49} font={FONTS.body} size={subSize} fill={ink}>
          {subtitle}
        </Text>
      ) : null}

      {children}

      <Footer layout={layout} colors={colors} />
    </svg>
  )
}

function Footer({ layout, colors }) {
  const y = layout.footerY
  const { x, width } = layout.banner
  const brand = 'Little Kidz Academy'
  return (
    <g>
      <line x1={x} x2={x + width} y1={y - 9} y2={y - 9} stroke={colors.faint} strokeWidth="0.8" />
      <SunMark x={x + 9} y={y + 4} size={18} colors={colors} />
      <Text x={x + 22} y={y + 2} font={FONTS.title} size={10.5} fill={colors.ink}>{brand}</Text>
      <Text x={x + 22} y={y + 13} font={FONTS.body} size={8.5} fill={colors.soft}>{WEBSITE}</Text>
      <Text x={x + width} y={y + 2} font={FONTS.body} size={7.8} fill={colors.soft} anchor="end">{USAGE_TERMS[0]}</Text>
      <Text x={x + width} y={y + 12} font={FONTS.body} size={7.8} fill={colors.soft} anchor="end">{USAGE_TERMS[1]}</Text>
    </g>
  )
}
