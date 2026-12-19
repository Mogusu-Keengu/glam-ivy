import { brand, footer } from '../data/siteData'

export default function Footer() {
  return (
    <footer className="bg-plum-900 py-10 text-blush-200/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-display text-2xl text-blush-100">{brand.name}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-gold-400">{footer.subtitle}</p>
        </div>
        <nav className="flex gap-6" aria-label="Footer">
          {footer.links.map((l) => (
            <a key={l.href + l.label} href={l.href} className="text-[10px] uppercase tracking-[0.2em] transition-colors hover:text-gold-400">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-8 max-w-6xl border-t border-white/10 px-5 pt-5 text-[10px] tracking-wide text-blush-200/50 md:px-8">
        © {new Date().getFullYear()} {brand.name}. All rights reserved.
      </p>
    </footer>
  )
}
