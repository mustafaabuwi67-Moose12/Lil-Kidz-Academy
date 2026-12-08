export const tileColors = {
  rose: 'bg-rose-100 text-rose-700',
  amber: 'bg-amber-100 text-amber-700',
  sky: 'bg-sky-100 text-sky-700',
  violet: 'bg-violet-100 text-violet-700',
  emerald: 'bg-emerald-100 text-emerald-700',
  orange: 'bg-orange-100 text-orange-700',
  pink: 'bg-pink-100 text-pink-700',
  teal: 'bg-teal-100 text-teal-700',
}

function Glyph({ id }) {
  switch (id) {
    case 'abcs':
      return <span className="font-fredoka text-lg font-bold tracking-tight">ABC</span>
    case 'numbers':
      return <span className="font-fredoka text-lg font-bold tracking-tight">123</span>
    case 'phonics':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 6.5A2 2 0 0 1 5.5 4.5h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-3.5 3v-3a2 2 0 0 1-2-2z" />
          <path d="M18.5 8.5a3.5 3.5 0 0 1 0 4M20.8 6.3a6.6 6.6 0 0 1 0 8.4" />
        </svg>
      )
    case 'colors':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M12 3a9 9 0 1 0 0 18c1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2a1.7 1.7 0 0 1 1.2-2.9H16a5 5 0 0 0 5-5C21 6.2 17 3 12 3z" />
          <circle cx="7.5" cy="11.5" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="9.8" cy="7.4" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="14.6" cy="7.4" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="17.2" cy="11" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'shapes':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <circle cx="7.5" cy="7.5" r="4" />
          <path d="M16.5 3.5 21 11h-9z" />
          <rect x="12.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
          <circle cx="7.5" cy="17.5" r="2" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'animals':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
          <ellipse cx="12" cy="16" rx="4.6" ry="3.9" />
          <circle cx="5.6" cy="10.4" r="2" />
          <circle cx="9.4" cy="6.4" r="2" />
          <circle cx="14.6" cy="6.4" r="2" />
          <circle cx="18.4" cy="10.4" r="2" />
        </svg>
      )
    case 'music':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 17.5V5.5l10-2v12" />
          <circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" />
          <circle cx="16.5" cy="15.5" r="2.5" fill="currentColor" />
        </svg>
      )
    case 'sensory':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" fill="currentColor" />
          <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
        </svg>
      )
    case 'memory':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M4 8h3.5a2 2 0 1 1 4 0H15v3.5a2 2 0 1 1 0 4V20H4v-4.5a2 2 0 1 0 0-4z" />
        </svg>
      )
    default:
      return null
  }
}

export default function CategoryIcon({ id, color = 'sky', className = 'h-12 w-12' }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-2xl ${tileColors[color]} ${className}`}
      aria-hidden="true"
    >
      <Glyph id={id} />
    </span>
  )
}
