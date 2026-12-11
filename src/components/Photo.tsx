import { useState } from 'react'
import { still } from '@/lib/cart'

/** Product or campaign photo. Until the file exists, a studio-grey stand-in with a runner silhouette. */
export function Photo({ src, alt, className = '', label, priority = false }: { src: string; alt: string; className?: string; label?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-studio ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority || still ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div role="img" aria-label={alt} className="flex h-full w-full flex-col items-center justify-end">
          <svg viewBox="0 0 100 160" className="h-[82%] w-auto text-[#d9d9d4]" aria-hidden="true">
            <circle cx="50" cy="18" r="12" fill="currentColor" />
            <path d="M30 40h40l6 60H62l-2 58H40l-2-58H24z" fill="currentColor" />
          </svg>
          {label && <span className="label absolute left-3 top-3 text-ink-4">{label}</span>}
        </div>
      )}
    </div>
  )
}
