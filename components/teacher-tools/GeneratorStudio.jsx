'use client'

/**
 * The worksheet maker: options on the left, a live preview on the right,
 * Download PDF and Print. Everything happens on this device: settings live in
 * memory only (no URL parameters, no cookies, no storage), and nothing is sent
 * to a server. Generators are loaded on demand from components/teacher-tools/generators.js.
 *
 * A published library worksheet links here as #worksheet=LKW-000123 (a public id
 * in the link fragment, which browsers never send to the server). The maker then
 * opens with that worksheet's settings and pinned picture library, drawn with the
 * newest corrections (lib/teacher-tools/drawing.js), so a corrected page can differ
 * from an older printable; the fragment is removed from the address bar at once.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Icon from '@/components/Icon'
import starts from '@/lib/worksheets/starts.generated.json'
import { DRAWING, drawingOf } from '@/lib/teacher-tools/drawing'
import { ASSET_LIBRARY_VERSION } from '@/lib/learning-assets/illustrations.generated'
import { generatorLoaders } from './generators'
import OptionsPanel from './OptionsPanel'

export default function GeneratorStudio({ toolId, toolTitle }) {
  const [gen, setGen] = useState(null)
  const [failed, setFailed] = useState(false)
  const [options, setOptions] = useState(null)
  const [pageIndex, setPageIndex] = useState(0)
  const [origin, setOrigin] = useState(null) // the published worksheet this maker was opened from
  const [job, setJob] = useState(null) // { type: 'pdf' | 'print' }
  const [status, setStatus] = useState('')
  const exportRoot = useRef(null)
  const studioRef = useRef(null)

  // Open a published worksheet named in the link (#worksheet=LKW-000123), then clear the fragment.
  const openFromLink = useCallback(
    (g) => {
      const id = (window.location.hash.match(/^#worksheet=(LKW-\d{6})$/) || [])[1]
      if (!id) return false
      window.history.replaceState(window.history.state, '', window.location.pathname)
      const start = starts[id]
      if (!start || start.tool !== toolId) return false
      setOptions(g.normalize({ ...g.defaults, ...start.options, drawing: DRAWING }))
      setOrigin({ id, title: start.title, version: start.version, corrected: drawingOf(start.options) < DRAWING })
      setPageIndex(0)
      return true
    },
    [toolId],
  )

  useEffect(() => {
    if (!gen) return undefined
    const onHash = () => openFromLink(gen)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [gen, openFromLink])

  useEffect(() => {
    let alive = true
    generatorLoaders[toolId]()
      .then((g) => {
        if (!alive) return
        setGen(g)
        if (!openFromLink(g)) setOptions(g.normalize(g.defaults))
      })
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [toolId, openFromLink])

  const result = useMemo(() => (gen && options ? gen.render(options) : null), [gen, options])
  const pageCount = result ? result.pages.length : 0
  const current = Math.min(pageIndex, Math.max(0, pageCount - 1))

  const change = useCallback(
    (id, value) => {
      setOptions((o) => gen.onChange(o, id, value))
      if (id === 'letters' || gen.resetPageOn?.includes(id)) setPageIndex(0)
    },
    [gen],
  )

  const applyPreset = (preset) => {
    setOrigin(null)
    setOptions(gen.normalize({ ...gen.defaults, ...preset.options }))
    setPageIndex(0)
    setStatus(`Loaded: ${preset.title}`)
    studioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Export: render every page at full size off screen, then build the PDF or print.
  useEffect(() => {
    if (!job || !exportRoot.current || !result) return
    const svgs = [...exportRoot.current.querySelectorAll('svg[data-worksheet-page]')]
    let cancelled = false
    ;(async () => {
      try {
        if (job.type === 'pdf') {
          setStatus(`Making your PDF (${svgs.length} ${svgs.length === 1 ? 'page' : 'pages'})…`)
          await document.fonts?.ready
          const { savePdf } = await import('./exportWorksheet')
          await savePdf(svgs, result.paper, { fileName: gen.fileName(result.options), title: gen.documentTitle(result.options) })
          if (!cancelled) setStatus('Your PDF is ready. Check your downloads.')
        } else {
          await document.fonts?.ready
          const { printPages } = await import('./exportWorksheet')
          await printPages(exportRoot.current, result.paper)
          if (!cancelled) setStatus('')
        }
      } catch {
        if (!cancelled) setStatus('Sorry, that did not work. Please try again, or use Print and choose "Save as PDF".')
      } finally {
        if (!cancelled) setJob(null)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [job, result, gen])

  if (failed) {
    return <div className="card text-slate-600">The worksheet maker could not load. Please refresh the page.</div>
  }
  if (!gen || !result) {
    return (
      <div className="grid gap-6 lg:grid-cols-[340px_1fr]" aria-busy="true">
        <div className="card h-[560px] animate-pulse bg-slate-50" />
        <div className="card aspect-[8.5/11] animate-pulse bg-slate-50" />
      </div>
    )
  }

  const page = result.pages[current]
  const busy = !!job

  return (
    <div ref={studioRef} className="scroll-mt-24">
      {gen.presets?.length ? (
        <div className="mb-6">
          <h2 className="text-sm font-extrabold text-ink">Quick starts</h2>
          <ul className="mt-2 grid gap-3 sm:grid-cols-3">
            {gen.presets.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => applyPreset(p)}
                  className="h-full w-full rounded-2xl border-2 border-slate-100 bg-white p-4 text-left transition hover:border-brand-blue/40 hover:shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                >
                  <span className="block font-fredoka text-base font-semibold text-ink">{p.title}</span>
                  <span className="mt-1 block text-sm text-slate-600">{p.description}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {origin ? (
        <div className="mb-6 rounded-2xl border-2 border-brand-blue/20 bg-sky-50 p-4 text-sm text-slate-700" role="status">
          <p>
            <strong className="text-ink">Opened from &ldquo;{origin.title}&rdquo;</strong>
            {origin.version > 1 ? ` (version ${origin.version})` : ''}. {origin.corrected
              ? 'It starts with the settings of the printable worksheet, drawn with our latest corrections, so some details or questions can differ from the printable.'
              : 'It starts with the same pictures and settings as the printable worksheet.'}{' '}
            Change anything you like.
          </p>
          {options?.assets && options.assets !== ASSET_LIBRARY_VERSION ? (
            <button
              type="button"
              className="text-link mt-2 text-sm"
              onClick={() => setOptions((o) => {
                const { assets, ...rest } = o
                return gen.normalize(rest)
              })}
            >
              Use the newest pictures instead
            </button>
          ) : null}
        </div>
      ) : null}

      <div className="grid items-start gap-6 lg:grid-cols-[340px_1fr]">
        <section aria-labelledby="tt-options-heading" className="card lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
          <h2 id="tt-options-heading" className="heading-3 mb-4">Customize your worksheet</h2>
          <OptionsPanel options={gen.options} values={result.options} onChange={change} maxRows={result.maxRows} />
        </section>

        <section id="tt-preview" aria-labelledby="tt-preview-heading" className="min-w-0 scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="tt-preview-heading" className="heading-3">
              Preview
              <span className="ml-2 text-sm font-bold text-slate-500">
                page {current + 1} of {pageCount}
              </span>
            </h2>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn-secondary !min-h-[42px] !px-4" disabled={busy} onClick={() => setJob({ type: 'print' })}>
                <Icon name="printer" className="h-4 w-4" />
                Print
              </button>
              <button type="button" className="btn-primary !min-h-[42px] !px-4" disabled={busy} onClick={() => setJob({ type: 'pdf' })}>
                <Icon name="download" className="h-4 w-4" />
                {job?.type === 'pdf' ? 'Making PDF…' : 'Download PDF'}
              </button>
            </div>
          </div>
          <p className="mt-1 min-h-[1.25rem] text-sm font-semibold text-emerald-700" role="status" aria-live="polite">
            {status}
          </p>
          {result.warnings.length ? <p className="mt-1 text-sm text-amber-700">{result.warnings.join(' ')}</p> : null}

          <div className="mt-3 rounded-3xl bg-slate-100 p-3 sm:p-5">
            <div className="mx-auto max-w-[680px] overflow-hidden rounded-md bg-white shadow-lift [&>svg]:block [&>svg]:h-auto [&>svg]:w-full">
              {page.element}
            </div>
          </div>

          {pageCount > 1 ? (
            <nav aria-label="Worksheet pages" className="mt-4 flex items-center justify-center gap-2">
              <button type="button" className="btn-secondary !min-h-[40px] !px-3" onClick={() => setPageIndex(Math.max(0, current - 1))} disabled={current === 0} aria-label="Previous page">
                <Icon name="chevronLeft" className="h-4 w-4" />
              </button>
              <div className="flex max-w-full flex-wrap justify-center gap-1">
                {result.pages.map((p, i) => (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setPageIndex(i)}
                    aria-current={i === current ? 'page' : undefined}
                    aria-label={p.label}
                    className={`h-8 min-w-[32px] rounded-lg px-2 text-sm font-bold ${i === current ? 'bg-ink text-white' : 'bg-white text-ink ring-1 ring-slate-200 hover:bg-slate-50'}`}
                  >
                    {p.short ?? p.label.replace(/^Letter /, '')}
                  </button>
                ))}
              </div>
              <button type="button" className="btn-secondary !min-h-[40px] !px-3" onClick={() => setPageIndex(Math.min(pageCount - 1, current + 1))} disabled={current === pageCount - 1} aria-label="Next page">
                <Icon name="chevronRight" className="h-4 w-4" />
              </button>
            </nav>
          ) : null}

          <p className="mt-5 flex items-start gap-2 rounded-2xl bg-emerald-50 p-4 text-sm leading-relaxed text-emerald-900">
            <Icon name="lock" className="mt-0.5 h-4 w-4 flex-none" />
            <span>
              Made on your device. Your choices are not sent to Little Kidz Academy or anyone else, and nothing is saved after you leave this page.
            </span>
          </p>
        </section>
      </div>

      {/* Phones: the preview sits below the options, so keep the actions in reach. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_-16px_rgba(27,37,89,0.35)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-md gap-2">
          <a href="#tt-preview" className="btn-secondary !min-h-[44px] flex-1 !px-3">
            See preview
          </a>
          <button type="button" className="btn-primary !min-h-[44px] flex-1 !px-3" disabled={busy} onClick={() => setJob({ type: 'pdf' })}>
            <Icon name="download" className="h-4 w-4" />
            {job?.type === 'pdf' ? 'Making…' : 'Download PDF'}
          </button>
        </div>
      </div>
      <div className="h-20 lg:hidden" aria-hidden="true" />

      {job
        ? createPortal(
            <div ref={exportRoot} className="tt-print-root" aria-hidden="true" data-tool={toolTitle}>
              {result.pages.map((p) => (
                <div key={p.key} className="tt-print-page">
                  {p.element}
                </div>
              ))}
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
