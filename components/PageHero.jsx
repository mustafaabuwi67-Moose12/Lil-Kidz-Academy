/**
 * Interior page hero: eyebrow, H1 and intro with light decorative shapes.
 */
export default function PageHero({ eyebrow, title, children }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-sky-50 via-sky-50/40 to-white">
      <Decor />
      <div className="shell relative py-10 sm:py-12 lg:py-14">
        {eyebrow && (
          <p className="eyebrow rounded-full bg-white px-3.5 py-1.5 text-rose-600 shadow-soft ring-1 ring-rose-100">
            <span className="h-2 w-2 rounded-full bg-rose-500" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h1 className="heading-1 mt-4 max-w-3xl lg:!text-[40px]">{title}</h1>
        {children && <div className="lead mt-4 max-w-2xl space-y-3">{children}</div>}
      </div>
    </section>
  )
}

function Decor() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute -right-24 -top-24 h-52 w-52 rounded-full bg-sunshine/35 sm:h-64 sm:w-64" />
      <div className="absolute right-[18%] top-10 hidden h-12 w-12 rounded-full border-[5px] border-sky-200 md:block" />
      <div className="absolute bottom-8 right-[8%] hidden h-8 w-8 rotate-12 rounded-xl bg-rose-200 md:block" />
      <div className="absolute bottom-12 right-[30%] hidden h-4 w-4 rounded-full bg-emerald-300 lg:block" />
      <svg className="absolute right-[24%] bottom-8 hidden h-8 w-8 text-violet-300 lg:block" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.5 14.2 9l6.8.2-5.4 4.1 2 6.6L12 16l-5.6 3.9 2-6.6L3 9.2 9.8 9z" />
      </svg>
    </div>
  )
}
