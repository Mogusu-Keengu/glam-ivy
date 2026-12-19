import { brand, nav } from '../data/siteData'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-plum-700/10 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="leading-none">
          <span className="block font-display text-2xl font-medium text-plum-800">{brand.name}</span>
          <span className="mt-1 block text-[9px] uppercase tracking-[0.3em] text-gold-600">{brand.tagline}</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-plum-700 transition-colors hover:text-gold-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-plum-700">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
          {brand.city}
        </p>
      </div>
    </header>
  )
}
