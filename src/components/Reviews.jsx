import { reviews } from '../data/siteData'
import GlassCard from './GlassCard'
import Eyebrow from './Eyebrow'

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-blush-100 py-20">
      <div className="pointer-events-none absolute left-10 top-10 h-72 w-72 rounded-full bg-blush-300/70 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-72 w-72 rounded-full bg-gold-400/30 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="text-center">
          <Eyebrow>{reviews.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-5xl font-medium text-plum-800">{reviews.title}</h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.items.map((r) => (
            <GlassCard key={r.id} className="p-6">
              <p className="text-sm tracking-[0.2em] text-gold-500" aria-label="5 out of 5 stars">★★★★★</p>
              <blockquote className="mt-4 font-display text-xl italic leading-snug text-plum-800">
                “{r.quote}”
              </blockquote>
              <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-plum-700/70">
                {r.name} <span className="text-gold-600">/</span> {r.service}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
