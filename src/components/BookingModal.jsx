// import { useEffect, useState } from 'react'
// import { booking, brand, services } from '../data/siteData'
// import { formatKES } from '../utils/format'
// import GlassCard from './GlassCard'
// import Eyebrow from './Eyebrow'

// const emptyForm = { name: '', phone: '', date: '', location: '' }

// function Field({ label, id, ...props }) {
//   return (
//     <div>
//       <label htmlFor={id} className="mb-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-plum-700">
//         {label}
//       </label>
//       <input
//         id={id}
//         className="w-full rounded-md border border-plum-700/20 bg-white/70 px-3 py-2.5 text-sm text-plum-800 placeholder:text-plum-700/40 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
//         {...props}
//       />
//     </div>
//   )
// }

// export default function BookingModal({ open, onClose, quantities, total }) {
//   const [form, setForm] = useState(emptyForm)
//   const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

//   useEffect(() => {
//     if (!open) return
//     const onKey = (e) => e.key === 'Escape' && onClose()
//     document.addEventListener('keydown', onKey)
//     document.body.style.overflow = 'hidden'
//     return () => {
//       document.removeEventListener('keydown', onKey)
//       document.body.style.overflow = ''
//     }
//   }, [open, onClose])

//   if (!open) return null

//   const selected = services.filter((s) => (quantities[s.id] || 0) > 0)

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     const lines = selected.map((s) => `• ${quantities[s.id]} × ${s.name} (${formatKES(s.price * quantities[s.id])})`)
//     const message = [
//       `Hello ${brand.name}, I'd like to book a glam session.`,
//       '',
//       `Name: ${form.name}`,
//       `Phone: ${form.phone}`,
//       `Event date: ${form.date}`,
//       `Event location: ${form.location}`,
//       '',
//       lines.length ? 'Services:' : 'Services: not selected yet',
//       ...lines,
//       '',
//       `Estimated total: ${formatKES(total)}`,
//     ].join('\n')
//     window.open(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
//   }

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-plum-900/70 p-4 backdrop-blur-md"
//       onMouseDown={(e) => e.target === e.currentTarget && onClose()}
//     >
//       <div className="pointer-events-none fixed left-1/4 top-1/4 h-80 w-80 rounded-full bg-[#a3304f]/50 blur-3xl" aria-hidden="true" />
//       <div className="pointer-events-none fixed bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-gold-500/30 blur-3xl" aria-hidden="true" />

//       <GlassCard
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="booking-title"
//         className="relative my-auto w-full max-w-3xl bg-white/70 p-6 md:p-8"
//       >
//         <button
//           onClick={onClose}
//           aria-label="Close booking form"
//           className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-xl text-plum-700 transition hover:bg-white/70"
//         >
//           ×
//         </button>

//         <Eyebrow>{booking.eyebrow}</Eyebrow>
//         <h2 id="booking-title" className="mt-3 font-display text-4xl font-medium text-plum-800">{booking.title}</h2>
//         <p className="mt-1 text-sm text-plum-700/75">{booking.subtitle}</p>

//         <form onSubmit={handleSubmit} className="mt-6 grid gap-6 md:grid-cols-[1.2fr_1fr]">
//           <div className="space-y-3">
//             <Field label="Full name" id="name" required placeholder="Your first and last name" value={form.name} onChange={update('name')} />
//             <Field label="Phone number" id="phone" type="tel" required placeholder="+254 700 000 000" value={form.phone} onChange={update('phone')} />
//             <Field label="Event date" id="date" type="date" required value={form.date} onChange={update('date')} />
//             <Field label="Event location" id="location" required placeholder="Venue or neighbourhood" value={form.location} onChange={update('location')} />
//           </div>

//           <div className="flex flex-col rounded-xl border border-gold-500/40 bg-blush-100/70 p-4">
//             <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-600">Your glam edit</p>
//             <ul className="mt-3 flex-1 space-y-1.5 text-sm">
//               {selected.length === 0 && <li className="text-plum-700/60">No services selected yet.</li>}
//               {selected.map((s) => (
//                 <li key={s.id} className="flex justify-between gap-3">
//                   <span>{quantities[s.id]} × {s.name}</span>
//                   <span className="tabular-nums">{formatKES(s.price * quantities[s.id])}</span>
//                 </li>
//               ))}
//             </ul>
//             <div className="mt-4 flex items-baseline justify-between border-t border-plum-700/15 pt-3">
//               <span className="text-[10px] uppercase tracking-[0.2em]">Estimated total</span>
//               <span className="font-display text-2xl text-plum-800">{formatKES(total)}</span>
//             </div>
//             <p className="mt-2 text-[11px] leading-snug text-plum-700/60">
//               Final pricing is confirmed after we discuss your event.
//             </p>
//           </div>

//           <div className="md:col-span-2">
//             <button
//               type="submit"
//               className="w-full rounded-sm bg-gradient-to-b from-gold-400 to-gold-500 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-plum-900 transition hover:brightness-110"
//             >
//               {booking.button}
//             </button>
//             <p className="mt-2 text-center text-[11px] text-plum-700/60">{booking.note}</p>
//           </div>
//         </form>
//       </GlassCard>
//     </div>
//   )
// }


import { useEffect, useState } from 'react'
import { booking, brand, services } from '../data/siteData'
import { formatKES } from '../utils/format'
import GlassCard from './GlassCard'
import Eyebrow from './Eyebrow'

const emptyForm = { name: '', phone: '', date: '', time: '', location: booking.defaultLocation ?? 'Walk In' }

function Field({ label, id, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-plum-700">
        {label}
      </label>
      <input
        id={id}
        className="w-full rounded-md border border-plum-700/20 bg-white/70 px-3 py-2.5 text-sm text-plum-800 placeholder:text-plum-700/40 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
        {...props}
      />
    </div>
  )
}

export default function BookingModal({ open, onClose, quantities, total }) {
  const [form, setForm] = useState(emptyForm)
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const selected = services.filter((s) => (quantities[s.id] || 0) > 0)

  const handleSubmit = (e) => {
    e.preventDefault()
    const lines = selected.map((s) => `• ${quantities[s.id]} × ${s.name} (${formatKES(s.price * quantities[s.id])})`)
    const message = [
      `Hello ${brand.name}, I'd like to book a glam session.`,
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Event date: ${form.date}`,
      `Event time: ${form.time}`,
      `Event location: ${form.location}`,
      '',
      lines.length ? 'Services:' : 'Services: not selected yet',
      ...lines,
      '',
      `Estimated total: ${formatKES(total)}`,
    ].join('\n')
    window.open(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-plum-900/70 p-4 backdrop-blur-md"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="pointer-events-none fixed left-1/4 top-1/4 h-80 w-80 rounded-full bg-[#a3304f]/50 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none fixed bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-gold-500/30 blur-3xl" aria-hidden="true" />

      <GlassCard
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="relative my-auto w-full max-w-3xl bg-white/70 p-6 md:p-8"
      >
        <button
          onClick={onClose}
          aria-label="Close booking form"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-xl text-plum-700 transition hover:bg-white/70"
        >
          ×
        </button>

        <Eyebrow>{booking.eyebrow}</Eyebrow>
        <h2 id="booking-title" className="mt-3 font-display text-4xl font-medium text-plum-800">{booking.title}</h2>
        <p className="mt-1 text-sm text-plum-700/75">{booking.subtitle}</p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-6 md:grid-cols-[1.2fr_1fr]">
          <div className="space-y-3">
            <Field label="Full name" id="name" required placeholder="Your first and last name" value={form.name} onChange={update('name')} />
            <Field label="Phone number" id="phone" type="tel" required placeholder="+254 700 000 000" value={form.phone} onChange={update('phone')} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Event date" id="date" type="date" required value={form.date} onChange={update('date')} />
              <Field label="Event time" id="time" type="time" required value={form.time} onChange={update('time')} />
            </div>
            <Field label="Event location" id="location" required placeholder="Venue or neighbourhood" value={form.location} onChange={update('location')} />
          </div>

          <div className="flex flex-col rounded-xl border border-gold-500/40 bg-blush-100/70 p-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-600">Your glam edit</p>
            <ul className="mt-3 flex-1 space-y-1.5 text-sm">
              {selected.length === 0 && <li className="text-plum-700/60">No services selected yet.</li>}
              {selected.map((s) => (
                <li key={s.id} className="flex justify-between gap-3">
                  <span>{quantities[s.id]} × {s.name}</span>
                  <span className="tabular-nums">{formatKES(s.price * quantities[s.id])}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-baseline justify-between border-t border-plum-700/15 pt-3">
              <span className="text-[10px] uppercase tracking-[0.2em]">Estimated total</span>
              <span className="font-display text-2xl text-plum-800">{formatKES(total)}</span>
            </div>
            <p className="mt-2 text-[11px] leading-snug text-plum-700/60">
              Final pricing is confirmed after we discuss your event.
            </p>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full rounded-sm bg-gradient-to-b from-gold-400 to-gold-500 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-plum-900 transition hover:brightness-110"
            >
              {booking.button}
            </button>
            <p className="mt-2 text-center text-[11px] text-plum-700/60">{booking.note}</p>
          </div>
        </form>
      </GlassCard>
    </div>
  )
}