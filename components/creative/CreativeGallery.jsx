'use client'

import { useMemo, useState } from 'react'
import ResourceCard, { cardGrid } from './ResourceCard'

/**
 * Search and category chips over the full list. Every card is in the page's HTML.
 * Filtering stays in the browser: nothing is stored or sent, and the address never changes.
 */
export default function CreativeGallery({ cards, filters, noun, searchHint }) {
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = useMemo(
    () => cards.filter((c) => (!category || c.categories.includes(category)) && terms.every((t) => c.words.includes(t))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cards, category, query],
  )
  const clear = () => {
    setCategory('')
    setQuery('')
  }
  const chip = (on) =>
    `min-h-[48px] shrink-0 rounded-full px-5 text-[15px] font-extrabold transition-colors ${on ? 'bg-brand-blue text-white' : 'bg-white text-ink ring-1 ring-slate-200 hover:bg-sky-50'}`

  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <label className="relative block lg:w-72 lg:shrink-0">
          <span className="sr-only">Search {noun}</span>
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchHint}
            autoComplete="off"
            className="h-12 w-full rounded-full border-2 border-slate-200 bg-white pl-12 pr-4 text-base font-semibold text-ink placeholder:font-semibold placeholder:text-slate-500 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
        </label>
        {filters.length ? (
          <div role="group" aria-label="Categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:py-0">
            <button type="button" aria-pressed={!category} onClick={() => setCategory('')} className={chip(!category)}>
              All
            </button>
            {filters.map((f) => (
              <button key={f.id} type="button" aria-pressed={category === f.id} onClick={() => setCategory(category === f.id ? '' : f.id)} className={chip(category === f.id)}>
                {f.label} <span className="font-bold opacity-75">{f.count}</span>
              </button>
            ))}
          </div>
        ) : null}
      </form>

      <p className="mt-5 text-sm font-bold text-slate-600" role="status">
        {shown.length === cards.length ? `${cards.length} ${noun}` : `${shown.length} of ${cards.length} ${noun}`}
      </p>

      {shown.length ? (
        <ul className={`mt-3 ${cardGrid}`}>
          {shown.map((c) => (
            <li key={c.path}>
              <ResourceCard card={c} index={cards.indexOf(c)} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-3 rounded-3xl border-2 border-dashed border-slate-200 p-10 text-center">
          <p className="font-fredoka text-xl font-semibold text-ink">Nothing here with that name yet.</p>
          <button type="button" onClick={clear} className="btn-secondary mt-4">
            Show everything
          </button>
        </div>
      )}
    </div>
  )
}
