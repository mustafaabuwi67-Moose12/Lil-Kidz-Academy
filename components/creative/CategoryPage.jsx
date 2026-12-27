import Link from 'next/link'
import { categoryFilters, resources, SECTIONS, toCard } from '@/lib/creative/library'
import { collectionData } from '@/lib/creative/seo'
import CreativeGallery from './CreativeGallery'
import { Breadcrumbs, Data, Eyebrow, PreviewBanner } from './Parts'
import Picture from './Picture'

export default function CategoryPage({ section, category }) {
  const copy = category.pages[section]
  const { path, label } = SECTIONS[section]
  const list = resources(section).filter((r) => r.categories.includes(category.id))
  const heroes = list.slice(0, 3)
  return (
    <>
      <PreviewBanner section={section} />
      <Data items={[collectionData({ name: copy.title, description: copy.seoDescription, path: `${path}/${category.id}`, list })]} />
      <div className="bg-gradient-to-b from-sky-50 to-white">
        <Breadcrumbs trail={[{ name: label, path }, { name: copy.title, path: `${path}/${category.id}` }]} />
        <div className="shell grid items-center gap-8 py-8 lg:grid-cols-[1fr_minmax(0,460px)] lg:py-10">
          <div>
            <Eyebrow>{list.length} free {section === 'lessons' ? 'lessons' : 'printables'}</Eyebrow>
            <h1 className="heading-1 mt-4">{copy.title}</h1>
            <div className="lead mt-4 max-w-2xl space-y-3">
              {copy.intro.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3" aria-hidden="true">
            {heroes.map((r, i) => (
              <span key={r.slug} className={`block overflow-hidden rounded-2xl bg-white p-1 shadow-lift ${['-rotate-3', 'translate-y-3', 'rotate-3'][i]}`}>
                <Picture image={r.images.color || r.images.finished || r.images.line} alt="" sizes="(min-width: 1024px) 150px, 30vw" priority className="w-full" />
              </span>
            ))}
          </div>
        </div>
      </div>
      <section className="section !pt-6" aria-label={copy.title}>
        <div className="shell">
          <CreativeGallery cards={list.map(toCard)} filters={categoryFilters(list)} noun={section === 'lessons' ? 'lessons' : 'pages'} searchHint={`Search ${category.label.toLowerCase()}`} />
        </div>
      </section>
      <section className="section border-t border-slate-100 bg-slate-50" aria-labelledby="ideas-heading">
        <div className="shell">
          <h2 id="ideas-heading" className="heading-2">{copy.ideasTitle}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {copy.ideas.map((i) => (
              <div key={i.title}>
                <h3 className="heading-3">{i.title}</h3>
                <p className="mt-1.5 leading-relaxed text-slate-600">{i.text}</p>
              </div>
            ))}
          </div>
          <Link href={path} className="btn-secondary mt-8">
            See all {label.toLowerCase()}
          </Link>
        </div>
      </section>
    </>
  )
}
