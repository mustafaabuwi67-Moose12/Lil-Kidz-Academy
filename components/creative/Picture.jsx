/** A pre-made WebP in two sizes. Plain <img>: no paid image optimization, and the file names stay descriptive. */
export default function Picture({ image, sizes, alt = image.alt, priority = false, className = '' }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.src}
      srcSet={image.small ? `${image.small.src} ${image.small.width}w, ${image.src} ${image.width}w` : undefined}
      sizes={image.small ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={`h-auto ${className}`}
    />
  )
}

export function SampleMark({ show, draft = false, className = '' }) {
  if (!show && !draft) return null
  return (
    <span className={`rounded-full bg-ink/85 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white ${className}`}>
      {show ? 'Sample' : 'Draft'}
    </span>
  )
}
