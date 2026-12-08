const rays = Array.from({ length: 12 }, (_, i) => {
  const a = (i * 30 * Math.PI) / 180
  const point = (r) => [32 + r * Math.sin(a), 32 - r * Math.cos(a)].map((n) => Number(n.toFixed(2)))
  const [x1, y1] = point(17.5)
  const [x2, y2] = point(23.5)
  return { x1, y1, x2, y2 }
})

/**
 * Smiling-sun brand mark, simplified from the sun mascot in the
 * Little Kidz Academy banner artwork. Matches app/icon.svg.
 */
export function SunMark({ className = 'h-11 w-11' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="16" fill="#2B7FE0" />
      <g stroke="#FFC233" strokeWidth="4" strokeLinecap="round">
        {rays.map((r, i) => (
          <line key={i} {...r} />
        ))}
      </g>
      <circle cx="32" cy="32" r="14" fill="#FFD84D" />
      <g fill="none" stroke="#3A2A1E" strokeWidth="2.4" strokeLinecap="round">
        <path d="M24.8 29.6q2.3-2.8 4.6 0" />
        <path d="M34.6 29.6q2.3-2.8 4.6 0" />
      </g>
      <path
        d="M25.6 34.4h12.8a6.4 6.4 0 0 1-12.8 0z"
        fill="#E5484D"
        stroke="#3A2A1E"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="22.8" cy="34.2" r="2.3" fill="#FF8FA3" />
      <circle cx="41.2" cy="34.2" r="2.3" fill="#FF8FA3" />
    </svg>
  )
}

const academyColors = {
  dark: ['text-amber-500', 'text-emerald-500', 'text-sky-500', 'text-rose-500', 'text-violet-500', 'text-orange-500', 'text-emerald-500'],
  light: ['text-amber-300', 'text-emerald-300', 'text-sky-300', 'text-rose-300', 'text-violet-300', 'text-orange-300', 'text-emerald-300'],
}

/** Wordmark echoing the brand artwork: "LITTLE KIDZ" over a multicolor "ACADEMY". */
export default function Logo({ tone = 'dark' }) {
  const colors = academyColors[tone]
  return (
    <span className="inline-flex items-center gap-2.5">
      <SunMark className="h-9 w-9 shrink-0" />
      <span className="font-fredoka leading-none" aria-hidden="true">
        <span
          className={`block text-[1.1rem] font-semibold tracking-tight ${
            tone === 'light' ? 'text-white' : 'text-ink'
          }`}
        >
          Little Kidz
        </span>
        <span className="mt-0.5 block text-[0.64rem] font-bold uppercase tracking-[0.3em]">
          {'Academy'.split('').map((letter, i) => (
            <span key={i} className={colors[i]}>
              {letter}
            </span>
          ))}
        </span>
      </span>
      <span className="sr-only">Little Kidz Academy</span>
    </span>
  )
}
