export default function Eyebrow({ children, light = false, className = '' }) {
  return (
    <p
      className={`text-[11px] font-medium uppercase tracking-[0.25em] ${
        light ? 'text-gold-400' : 'text-gold-600'
      } ${className}`}
    >
      {children}
    </p>
  )
}
