import GlassCard from './GlassCard'
import QuantityStepper from './QuantityStepper'
import Eyebrow from './Eyebrow'
import { formatKES } from '../utils/format'

export default function ServiceCard({ service, qty, onQtyChange }) {
  const active = qty > 0
  return (
    <GlassCard
      className={`flex flex-col p-6 transition ${
        active ? 'ring-1 ring-gold-500 bg-white/65' : 'hover:bg-white/55'
      }`}
    >
      <Eyebrow>{service.tag}</Eyebrow>
      <h3 className="mt-3 font-display text-2xl font-medium text-plum-800">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-plum-700/80">{service.description}</p>

      <div className="mt-6 flex items-end justify-between gap-3">
        <div>
          <p className="font-display text-xl font-medium text-plum-800">{formatKES(service.price)}</p>
          <p className="text-[10px] uppercase tracking-[0.18em] text-plum-700/60">{service.unit}</p>
        </div>
        <QuantityStepper value={qty} onChange={onQtyChange} label={service.name} />
      </div>
    </GlassCard>
  )
}
