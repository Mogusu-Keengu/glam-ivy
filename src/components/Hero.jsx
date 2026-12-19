import { hero } from '../data/siteData'
import Img from './Img'
import Eyebrow from './Eyebrow'

export default function Hero({ onBook }) {
  return (
    <section id="top" className="bg-plum-800">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        {/* Text panel */}
        <div className="p-5 md:p-8 lg:py-10 lg:pr-4">
          <div className="flex h-full min-h-[420px] flex-col justify-center rounded-sm border border-gold-500/40 bg-plum-900/60 px-8 py-14 md:px-14">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
              <Eyebrow light>{hero.eyebrow}</Eyebrow>
            </div>

            <h1 className="mt-8 font-display text-6xl font-medium leading-[1.02] text-blush-100 md:text-7xl">
              {hero.titleLine1}
              <span className="block italic text-blush-200">{hero.titleLine2}</span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-blush-200/80 md:text-base">{hero.text}</p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                onClick={onBook}
                className="rounded-sm bg-gradient-to-b from-gold-400 to-gold-500 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-plum-900 shadow-lg shadow-black/30 transition hover:brightness-110"
              >
                {hero.cta}
              </button>
              <p className="text-[10px] uppercase tracking-[0.25em] text-blush-200/60">{hero.byLine}</p>
            </div>
          </div>
        </div>

        {/* Image panel */}
        <div className="relative min-h-[420px] lg:min-h-[600px] mt-5">
          {/* <Img
            src={hero.image}
            alt="Makeup portrait by Maison Roselle"
            fallback="from-[#a3304f] via-[#6b1634] to-[#2a0a1b]"
            className="absolute inset-0 h-full w-full"
          /> */}
          <div className="relative w-full overflow-hidden bg-gradient-to-br from-[#a3304f] via-[#6b1634] to-[#2a0a1b]">
          <Img
            src={hero.image}
            alt="Makeup portrait by Maison Roselle"
            fallback="from-[#a3304f] via-[#6b1634] to-[#2a0a1b]"
            className="block h-auto w-full  !object-contain !object-center"
          />
        </div>

          {/* <p className="absolute bottom-5 right-6 text-[10px] uppercase tracking-[0.25em] text-white/80 drop-shadow">
            {hero.caption}
          </p> */}
        </div>
      </div>
    </section>
  )
}
