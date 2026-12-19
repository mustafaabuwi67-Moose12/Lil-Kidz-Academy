'use client'

/**
 * The Teacher Tools list with filters for grade and subject. Every card is in
 * the server-rendered HTML (all filters start at "All"), so search engines
 * and visitors without JavaScript see every tool. Filtering happens only in
 * the browser; nothing is sent or stored.
 */
import Link from 'next/link'
import { useState } from 'react'
import Icon from '@/components/Icon'

const accent = {
  handwriting: 'bg-sky-50 text-brand-blue-dark',
  phonics: 'bg-rose-50 text-rose-600',
  math: 'bg-amber-50 text-amber-700',
  classroom: 'bg-emerald-50 text-emerald-700',
}

function Chips({ label, items, value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={label}>
      <span className="mr-1 text-xs font-extrabold uppercase tracking-wider text-slate-500">{label}</span>
      {[{ id: 'all', label: 'All' }, ...items].map((it) => {
        const on = value === it.id
        return (
          <button
            key={it.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(it.id)}
            className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-sm font-extrabold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${on ? 'bg-brand-blue text-white' : 'bg-slate-100 text-ink hover:bg-slate-200'}`}
          >
            {it.label}
          </button>
        )
      })}
    </div>
  )
}

/** `tools`: plain objects prepared by the hub page (labels already resolved). */
export default function ToolFinder({ tools, grades, subjects }) {
  const [grade, setGrade] = useState('all')
  const [subject, setSubject] = useState('all')
  const shown = tools.filter((t) => (grade === 'all' || t.grades.includes(grade)) && (subject === 'all' || t.subjects.includes(subject)))
  return (
    <div>
      <div className="mt-6 space-y-3 rounded-2xl bg-slate-50 p-4">
        <Chips label="Grade" items={grades} value={grade} onChange={setGrade} />
        <Chips label="Subject" items={subjects} value={subject} onChange={setSubject} />
      </div>
      <p className="sr-only" aria-live="polite">{`${shown.length} ${shown.length === 1 ? 'tool' : 'tools'} shown`}</p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((tool) => (
          <li key={tool.id}>
            <Link href={`/teacher-tools/${tool.slug}`} className="group card block h-full transition hover:-translate-y-0.5 hover:shadow-lift">
              <div className="flex items-center justify-between gap-3">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${accent[tool.category]}`}>
                  <Icon name={tool.icon} className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">Free</span>
              </div>
              <h3 className="heading-3 mt-4 !text-xl">{tool.title}</h3>
              <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                {tool.categoryLabel} · {tool.ages}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.summary}</p>
              {tool.objectives.length ? (
                <ul className="mt-3 space-y-1 text-xs font-semibold text-slate-500">
                  {tool.objectives.map((o) => (
                    <li key={o} className="flex gap-1.5">
                      <Icon name="check" className="mt-0.5 h-3.5 w-3.5 flex-none text-emerald-600" />
                      {o}
                    </li>
                  ))}
                </ul>
              ) : null}
              <p className="mt-3 text-xs font-bold text-slate-500">{tool.gradeLabels.join(' · ')}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-blue-dark">
                Make a worksheet
                <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {!shown.length ? <p className="mt-8 text-sm font-semibold text-slate-600">No tools match yet. Try another grade or subject.</p> : null}
    </div>
  )
}
