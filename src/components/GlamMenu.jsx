import { menu, services, calendarNote } from '../data/siteData'
import ServiceCard from './ServiceCard'
import GlassCard from './GlassCard'
import Eyebrow from './Eyebrow'

export default function GlamMenu({ quantities, setQuantity }) {
  return (
    <section id="menu" className="relative overflow-hidden bg-blush-100 pb-24 pt-20">
      {/* Colour blobs so the glass has something to blur */}
      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-blush-300/70 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-gold-400/30 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-plum-700/15 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="text-center">
          <Eyebrow>{menu.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-5xl font-medium text-plum-800 md:text-6xl">{menu.title}</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-plum-700/75">{menu.subtitle}</p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard
              key={s.id}
              service={s}
              qty={quantities[s.id] || 0}
              onQtyChange={(n) => setQuantity(s.id, n)}
            />
          ))}

          <GlassCard dark className="flex flex-col justify-center p-6">
            <Eyebrow light>{calendarNote.eyebrow}</Eyebrow>
            <h3 className="mt-3 font-display text-2xl font-medium italic text-blush-100">{calendarNote.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-blush-200/80">{calendarNote.text}</p>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
