'use client'

/**
 * Worksheet options, built from a generator's OPTIONS list. Plain controls
 * (radio buttons, checkboxes, selects) for keyboard and screen-reader use.
 * Not a <form>: nothing is ever submitted anywhere.
 */
import { useId } from 'react'
import { visibleChoices } from '@/lib/teacher-tools/membership'

function Fieldset({ label, help, children }) {
  return (
    <fieldset className="border-t border-slate-100 pt-4 first:border-t-0 first:pt-0">
      <legend className="mb-2 text-sm font-extrabold text-ink">{label}</legend>
      {children}
      {help ? <p className="mt-2 text-xs leading-relaxed text-slate-500">{help}</p> : null}
    </fieldset>
  )
}

function Choice({ option, value, onChange }) {
  const name = useId()
  const layout =
    option.style === 'stack'
      ? 'flex flex-col gap-2'
      : option.style === 'chips'
        ? 'grid grid-cols-2 gap-2'
        : 'grid auto-cols-fr grid-flow-col gap-1 rounded-2xl bg-slate-100 p-1'
  return (
    <div className={layout}>
      {option.choices.map((c) => {
        const checked = value === c.value
        const base =
          option.style === 'segmented'
            ? `rounded-xl px-2 py-2 text-center text-[13px] font-bold ${checked ? 'bg-white text-ink shadow-soft ring-1 ring-slate-200' : 'text-slate-600 hover:text-ink'}`
            : `rounded-xl border-2 px-3 py-2 text-left text-sm ${checked ? 'border-brand-blue bg-sky-50 text-ink' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'}`
        return (
          <label key={c.value} className={`relative cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-brand-blue focus-within:ring-offset-1 ${base}`}>
            <input type="radio" name={name} value={c.value} checked={checked} onChange={() => onChange(c.value)} className="sr-only" />
            <span className="block font-bold">{c.label}</span>
            {c.note && option.style !== 'segmented' ? <span className="mt-0.5 block text-xs font-semibold text-slate-500">{c.note}</span> : null}
          </label>
        )
      })}
    </div>
  )
}

function Letters({ option, value, onChange }) {
  const all = option.choices
  const item = option.itemLabel || 'Letter'
  const unit = option.unit || 'letter'
  const toggle = (l) => {
    // option.max: at most this many can be chosen (the oldest choice gives way to the new one).
    let next = value.includes(l) ? value.filter((x) => x !== l) : [...value, l]
    if (option.max && next.length > option.max) next = next.slice(next.length - option.max)
    if (next.length) onChange(all.filter((x) => next.includes(x)))
  }
  return (
    <div>
      <div className={option.wide ? 'flex flex-wrap gap-1.5' : 'grid grid-cols-7 gap-1.5 sm:grid-cols-9 lg:grid-cols-7'} role="group" aria-label={`${option.label} to include`}>
        {all.map((l) => {
          const on = value.includes(l)
          return (
            <button
              key={l}
              type="button"
              aria-pressed={on}
              aria-label={`${item} ${l}`}
              onClick={() => toggle(l)}
              className={`h-9 rounded-lg ${option.wide ? 'px-2.5' : ''} font-fredoka text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${on ? 'bg-brand-blue text-white' : 'bg-slate-100 text-ink hover:bg-slate-200'}`}
            >
              {l}
            </button>
          )
        })}
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-xs font-bold">
        {option.max ? null : (
          <button type="button" className="rounded-full bg-slate-100 px-3 py-1.5 text-ink hover:bg-slate-200" onClick={() => onChange(all)}>
            {option.allLabel || `All ${all.length} ${unit}s`}
          </button>
        )}
        <button type="button" className="rounded-full bg-slate-100 px-3 py-1.5 text-ink hover:bg-slate-200" onClick={() => onChange([value[0] || all[0]])}>
          Just one {unit}
        </button>
      </div>
      <p className="mt-2 text-xs text-slate-500" aria-live="polite">
        {value.length === 1 ? `1 ${unit} selected` : `${value.length} ${unit}s selected`}
        {option.max ? ` (up to ${option.max})` : ''}
        {option.onePagePer ? ` (${value.length} ${value.length === 1 ? 'page' : 'pages'})` : ''}
      </p>
    </div>
  )
}

function Names({ option, value, onChange }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {option.label}
      </label>
      {/* Not inside a form, never submitted, and the browser is asked not to remember it. */}
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
        maxLength={2000}
        placeholder={option.placeholder}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="words"
        spellCheck={false}
        data-1p-ignore=""
        data-lpignore="true"
        data-form-type="other"
        className="block w-full resize-y rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 font-fredoka text-lg font-semibold text-ink placeholder:font-nunito placeholder:text-base placeholder:font-semibold placeholder:text-slate-400 focus:border-brand-blue focus:outline-none"
      />
    </div>
  )
}

function Shuffle({ option, value, onChange }) {
  return (
    <button type="button" onClick={() => onChange((Number(value) || 1) + 1)} className="btn-secondary !min-h-[40px] w-full !px-3 text-sm">
      <span aria-hidden="true">🔀</span> {option.button || 'Mix up the pictures'}
    </button>
  )
}

function Toggle({ option, value, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl py-1 text-sm font-bold text-ink">
      <span>{option.label}</span>
      <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative h-6 w-11 flex-none rounded-full bg-slate-300 transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-brand-blue peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-blue peer-focus-visible:ring-offset-2"
      />
    </label>
  )
}

function SelectField({ label, value, onChange, children }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-bold text-ink focus:border-brand-blue focus:outline-none"
      >
        {children}
      </select>
    </div>
  )
}

export default function OptionsPanel({ options, values, onChange, maxRows }) {
  // Only choices of live membership tiers are offered (today: Free only; lib/teacher-tools/membership.js).
  const visible = options.filter((o) => !o.showIf || o.showIf(values)).map((o) => (o.choicesFor ? { ...o, choices: o.choicesFor(values) } : o))
    .map((o) => (Array.isArray(o.choices) && o.choices.some((c) => c && c.tier) ? { ...o, choices: visibleChoices(o.choices) } : o))
  const toggles = visible.filter((o) => o.type === 'toggle')
  return (
    <div className="space-y-4">
      {visible.map((option) => {
        if (option.type === 'toggle') return null
        if (option.hideIfSingle && option.choices.length < 2) return null
        const value = values[option.id]
        const set = (v) => onChange(option.id, v)
        switch (option.type) {
          case 'choice':
            if (option.style === 'select') {
              return (
                <Fieldset key={option.id} label={option.label} help={option.help}>
                  <SelectField label={option.label} value={value} onChange={set}>
                    {option.choices.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </SelectField>
                </Fieldset>
              )
            }
            return (
              <Fieldset key={option.id} label={option.label} help={option.help}>
                <Choice option={option} value={value} onChange={set} />
              </Fieldset>
            )
          case 'letters':
            return (
              <Fieldset key={option.id} label={option.label} help={option.help}>
                <Letters option={option} value={value} onChange={set} />
              </Fieldset>
            )
          case 'theme': {
            const groups = [...new Set(option.choices.map((c) => c.group))]
            return (
              <Fieldset key={option.id} label={option.label} help="Changes the decorations and, where available, the pictures. The learning stays the same.">
                <SelectField label={option.label} value={value} onChange={set}>
                  {groups.map((g) => (
                    <optgroup key={g} label={g}>
                      {option.choices.filter((c) => c.group === g).map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                    </optgroup>
                  ))}
                </SelectField>
              </Fieldset>
            )
          }
          case 'names':
            return (
              <Fieldset key={option.id} label={option.label} help={option.help}>
                <Names option={option} value={value} onChange={set} />
              </Fieldset>
            )
          case 'shuffle':
            return (
              <Fieldset key={option.id} label={option.label} help={option.help}>
                <Shuffle option={option} value={value} onChange={set} />
              </Fieldset>
            )
          case 'rows':
            return (
              <Fieldset key={option.id} label={option.label}>
                <SelectField label={option.label} value={String(value)} onChange={(v) => set(v === 'auto' ? 'auto' : Number(v))}>
                  <option value="auto">Fill the page{Number.isFinite(maxRows) ? ` (${maxRows} rows)` : ''}</option>
                  {Array.from({ length: Number.isFinite(maxRows) ? maxRows : 6 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'row' : 'rows'}
                    </option>
                  ))}
                </SelectField>
              </Fieldset>
            )
          default:
            return null
        }
      })}
      {toggles.length ? (
        <fieldset className="border-t border-slate-100 pt-4">
          <legend className="mb-1 text-sm font-extrabold text-ink">Include</legend>
          <div className="divide-y divide-slate-100">
            {toggles.map((option) => (
              <div key={option.id} className="py-1.5">
                <Toggle option={option} value={values[option.id]} onChange={(v) => onChange(option.id, v)} />
              </div>
            ))}
          </div>
        </fieldset>
      ) : null}
    </div>
  )
}
