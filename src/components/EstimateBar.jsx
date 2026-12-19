import { formatKES } from '../utils/format'

export default function EstimateBar({ total, onBook }) {
  return (
    <div className="sticky top-[4.5rem] z-30 mx-auto -mb-6 pt-8 max-w-5xl px-5 md:px-8">
      <div className="flex items-center justify-between gap-4 rounded-xl border border-gold-500/40 bg-plum-800/85 px-5 py-3 text-blush-100 shadow-glassDark backdrop-blur-xl">
        <div>
          <p className="text-[9px] uppercase tracking-[0.25em] text-gold-400">Your estimate</p>
          <p className="font-display text-2xl leading-tight" aria-live="polite">{formatKES(total)}</p>
        </div>
        <button
          onClick={onBook}
          className="rounded-sm bg-gradient-to-b from-gold-400 to-gold-500 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-plum-900 transition hover:brightness-110"
        >
          Book via WhatsApp
        </button>
      </div>
    </div>
  )
}
