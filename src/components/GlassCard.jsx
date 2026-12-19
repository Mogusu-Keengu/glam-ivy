// Reusable glassmorphism surface. Used by service cards, reviews and the booking modal.
// Tweak the opacity / blur here and every card updates.
export default function GlassCard({ dark = false, className = '', children, ...props }) {
  const tone = dark
    ? 'bg-plum-700/55 border-gold-500/30 text-blush-100 shadow-glassDark'
    : 'bg-white/45 border-white/70 text-plum-700 shadow-glass'

  return (
    <div
      className={`rounded-2xl border backdrop-blur-xl backdrop-saturate-150 ${tone} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
