const eyebrowColors = {
  rose: 'text-rose-600',
  sky: 'text-brand-blue-dark',
  amber: 'text-amber-700',
  emerald: 'text-emerald-700',
  violet: 'text-violet-700',
  sunshine: 'text-sunshine',
}

/**
 * Consistent section intro: eyebrow, H2 and optional lead paragraph(s).
 */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  align = 'left',
  color = 'rose',
  invert = false,
}) {
  const centered = align === 'center'
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && <p className={`eyebrow ${eyebrowColors[color]}`}>{eyebrow}</p>}
      <h2 id={id} className={`heading-2 mt-2 ${invert ? '!text-white' : ''}`}>
        {title}
      </h2>
      {children && (
        <div className={`mt-3 space-y-3 text-base leading-relaxed sm:text-[17px] ${invert ? 'text-slate-300' : 'text-slate-600'}`}>
          {children}
        </div>
      )}
    </div>
  )
}
