'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import Icon from '@/components/Icon'

/**
 * Filterable grid of ready-to-print worksheets. Filtering happens in the
 * browser, in memory only: nothing is stored, sent or added to the address.
 * `filters` comes from availableFilters(), so only useful filters appear.
 */
export default function WorksheetLibrary({ cards, filters }) {
  const [selected, setSelected] = useState({})
  const active = Object.entries(selected).filter(([, v]) => v)

  const shown = useMemo(
    () => cards.filter((c) => active.every(([key, value]) => c.facets[key]?.includes(value))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cards, selected],
  )

  return (
    <div>
      {filters.length ? (
        <form className="rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:p-5" onSubmit={(e) => e.preventDefault()} aria-label="Filter worksheets">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {filters.map((f) => (
              <label key={f.key} className="block min-w-0">
                <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">{f.label}</span>
                <select
                  value={selected[f.key] || ''}
                  onChange={(e) => setSelected((s) => ({ ...s, [f.key]: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-ink focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-sky-200"
                >
                  <option value="">All</option>
                  {f.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label} ({o.count})
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
            <p className="font-semibold text-slate-600" aria-live="polite">
              {shown.length === cards.length ? `${cards.length} worksheets` : `${shown.length} of ${cards.length} worksheets`}
            </p>
            {active.length ? (
              <button type="button" onClick={() => setSelected({})} className="font-extrabold text-brand-blue-dark hover:underline">
                Clear filters
              </button>
            ) : null}
          </div>
        </form>
      ) : null}

      {shown.length ? (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((c) => (
            <li key={c.id}>
              <Link href={`/worksheets/${c.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
                <div className="border-b border-slate-100 bg-slate-50 px-8 pt-6">
                  {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP; avoids paid image optimization */}
                  <img
                    src={c.preview.src}
                    width={c.preview.width}
                    height={c.preview.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="mx-auto h-auto w-full max-w-[260px] rounded-t-lg shadow-soft"
                    style={{ aspectRatio: `${c.preview.width} / ${Math.round(c.preview.width * 0.62)}`, objectFit: 'cover', objectPosition: 'top' }}
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    {c.subject} · {c.ages}
                  </p>
                  <h3 className="heading-3 mt-1.5 !text-lg">{c.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{c.summary}</p>
                  <p className="mt-auto flex items-center justify-between pt-4 text-sm">
                    <span className="font-semibold text-slate-500">
                      {c.format} · {c.pages} {c.pages === 1 ? 'page' : 'pages'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-extrabold text-brand-blue-dark">
                      Free PDF
                      <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-200 p-8 text-center">
          <p className="font-extrabold text-ink">No worksheets match all of those filters yet.</p>
          <button type="button" onClick={() => setSelected({})} className="mt-2 text-sm font-extrabold text-brand-blue-dark hover:underline">
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
