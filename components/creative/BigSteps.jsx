'use client'

import { useEffect, useRef, useState } from 'react'
import Icon from '@/components/Icon'

/**
 * One step at a time, as large as the screen allows, for drawing beside a phone or tablet.
 * A native dialog: focus stays inside, Escape closes it, and the arrow keys change the step.
 */
export default function BigSteps({ title, steps, finished }) {
  const dialog = useRef(null)
  const [open, setOpen] = useState(false)
  const [at, setAt] = useState(0)
  const pages = [...steps, finished]
  const last = pages.length - 1
  const go = (n) => setAt(Math.max(0, Math.min(last, n)))

  useEffect(() => {
    if (!open) return undefined
    dialog.current.showModal()
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [open])

  const start = () => {
    setAt(0)
    setOpen(true)
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(at + 1)
    if (e.key === 'ArrowLeft') go(at - 1)
  }
  const page = pages[at]

  return (
    <>
      <button type="button" onClick={start} className="btn-primary w-full !min-h-[52px] !text-base sm:w-auto sm:!px-7">
        <Icon name="pencil" className="h-5 w-5" />
        Draw with big steps
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onKeyDown={onKeyDown}
        aria-label={`${title}, one step at a time`}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-sky-50 p-0 backdrop:bg-ink/60"
      >
        {open ? (
          <div className="big-steps mx-auto flex h-full max-w-3xl flex-col p-3 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="font-fredoka text-lg font-semibold text-ink">{at < last ? `Step ${at + 1} of ${last}` : 'You did it!'}</p>
              <button type="button" onClick={() => dialog.current.close()} className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-4 font-extrabold text-ink ring-1 ring-slate-200 hover:bg-slate-50">
                <Icon name="close" className="h-5 w-5" />
                Close
              </button>
            </div>
            <div className="big-steps-picture my-3 flex min-h-0 flex-1 items-center justify-center rounded-3xl bg-white p-2 shadow-soft">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP */}
              <img key={page.src} src={page.src} width={page.width} height={page.height} alt={page.alt} className="max-h-full w-auto max-w-full object-contain" />
            </div>
            <p className="flex min-h-[5.25rem] items-center justify-center text-center font-fredoka text-xl font-medium leading-snug text-ink sm:text-2xl" aria-live="polite">
              {page.text}
            </p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <button type="button" onClick={() => go(at - 1)} disabled={at === 0} className="btn-secondary !min-h-[56px] flex-1 !text-lg disabled:opacity-40 sm:flex-none sm:!px-8">
                <Icon name="chevronLeft" className="h-6 w-6" />
                Back
              </button>
              <ol className="hidden gap-2 sm:flex" aria-hidden="true">
                {pages.map((p, i) => (
                  <li key={p.src} className={`h-3 w-3 rounded-full ${i <= at ? 'bg-brand-blue' : 'bg-slate-300'}`} />
                ))}
              </ol>
              {at < last ? (
                <button type="button" onClick={() => go(at + 1)} className="btn-primary !min-h-[56px] flex-1 !text-lg sm:flex-none sm:!px-8">
                  Next
                  <Icon name="chevronRight" className="h-6 w-6" />
                </button>
              ) : (
                <button type="button" onClick={() => go(0)} className="btn-primary !min-h-[56px] flex-1 !text-lg sm:flex-none sm:!px-8">
                  <Icon name="restart" className="h-5 w-5" />
                  Again
                </button>
              )}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  )
}
