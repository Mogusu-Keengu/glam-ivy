import { portfolio } from '../data/siteData'
import Img from './Img'
import Eyebrow from './Eyebrow'

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-plum-800 py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Eyebrow light>{portfolio.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-5xl font-medium text-blush-100">{portfolio.title}</h2>
        <p className="mt-2 text-sm text-blush-200/70">{portfolio.subtitle}</p>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {portfolio.items.map((item, i) => (
            <figure key={item.id}>
              <div className="overflow-hidden rounded-sm border border-gold-500/20">
                <Img
                  src={item.image}
                  alt={item.title}
                  fallback={item.fallback}
                  className="aspect-[3/4] w-full transition duration-500 hover:scale-105"
                />
              </div>
              <figcaption className="mt-3 text-[10px] uppercase tracking-[0.2em] text-blush-200/70">
                <span className="text-gold-400">{String(i + 1).padStart(2, '0')}</span> / {item.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
