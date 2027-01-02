import { toCard } from '@/lib/creative/library'
import ResourceCard from './ResourceCard'

/** One coloring page and one drawing lesson on worksheet and game pages. Nothing while both sections are closed. */
export default function ColorAndDraw({ items }) {
  const shown = items.filter(Boolean)
  if (!shown.length) return null
  return (
    <section className="section border-t border-slate-100" aria-labelledby="color-draw-heading">
      <div className="shell">
        <h2 id="color-draw-heading" className="heading-2">Color and draw</h2>
        <p className="lead mt-2 max-w-2xl">A quiet break with crayons and paper.</p>
        <ul className="mt-6 grid max-w-xl grid-cols-2 gap-3 sm:gap-5">
          {shown.map((r, i) => <li key={r.path}><ResourceCard card={toCard(r)} index={i} /></li>)}
        </ul>
      </div>
    </section>
  )
}
