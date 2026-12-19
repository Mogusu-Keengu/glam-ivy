import { useState } from 'react'

// Image with a graceful gradient fallback while you add your own photos
// to /public/images.
export default function Img({ src, alt, fallback = 'from-[#8c1b3b] via-[#5a1027] to-[#2a0a1b]', className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br ${fallback} ${className}`}
      />
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
