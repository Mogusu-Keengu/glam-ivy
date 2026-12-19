export default function QuantityStepper({ value, onChange, label }) {
  const btn =
    'flex h-8 w-8 items-center justify-center text-lg leading-none text-plum-700 transition hover:bg-white/70 disabled:opacity-30'
  return (
    <div
      className="inline-flex items-center overflow-hidden rounded-md border border-plum-700/20 bg-white/50"
      role="group"
      aria-label={`Quantity for ${label}`}
    >
      <button className={btn} onClick={() => onChange(Math.max(0, value - 1))} disabled={value === 0} aria-label="Decrease">
        −
      </button>
      <span className="w-8 text-center text-sm font-medium tabular-nums" aria-live="polite">{value}</span>
      <button className={btn} onClick={() => onChange(Math.min(20, value + 1))} aria-label="Increase">
        +
      </button>
    </div>
  )
}
