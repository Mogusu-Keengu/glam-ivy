import { categories } from '../data/siteData'

export default function CategoryStrip() {
  return (
    <div className="border-y border-plum-700/10 bg-blush-200/70">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-3 md:gap-x-10">
        {categories.map((c, i) => (
          <li key={c} className="flex items-center gap-6 md:gap-10">
            {i > 0 && <span className="h-1 w-1 rotate-45 bg-gold-500" aria-hidden="true" />}
            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-plum-700">{c}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
