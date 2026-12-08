/**
 * Two-column layout for long-form legal pages with an "On this page" index.
 * `toc` is an array of { id, title } matching the section ids in `children`.
 */
export default function LegalLayout({ toc, notice, children }) {
  return (
    <div className="shell section !pt-8 sm:!pt-10">
      <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
        <nav aria-label="On this page" className="lg:order-none">
          <details className="group rounded-2xl border border-slate-100 bg-slate-50 p-5 lg:hidden">
            <summary className="cursor-pointer list-none font-extrabold text-ink">
              On this page
              <span className="float-right text-slate-400 group-open:rotate-180" aria-hidden="true">
                &#9662;
              </span>
            </summary>
            <TocList toc={toc} />
          </details>
          <div className="sticky top-24 hidden lg:block">
            <p className="eyebrow text-slate-500">On this page</p>
            <TocList toc={toc} />
          </div>
        </nav>

        <div className="min-w-0 max-w-3xl">
          {notice}
          <div className={`legal ${notice ? 'mt-10' : ''}`}>{children}</div>
        </div>
      </div>
    </div>
  )
}

function TocList({ toc }) {
  return (
    <ol className="mt-4 space-y-2.5 text-sm">
      {toc.map((item, i) => (
        <li key={item.id}>
          <a href={`#${item.id}`} className="flex gap-2 font-semibold text-slate-600 hover:text-brand-blue-dark">
            <span className="w-5 shrink-0 text-slate-400">{i + 1}.</span>
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  )
}
