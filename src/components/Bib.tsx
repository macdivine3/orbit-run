import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

function PinHole({ className, delay = 0, pin = false }: { className: string; delay?: number; pin?: boolean }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`absolute z-20 ${className}`}
      initial={{ scale: 1.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 600, damping: 22, delay }}
    >
      {pin ? (
        <svg width="44" height="18" viewBox="0 0 44 18" className="-ml-[6px] -mt-[5px] drop-shadow-[0_2px_2px_rgba(0,0,0,.25)]">
          <defs>
            <linearGradient id="pinm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f2f3f1" />
              <stop offset=".5" stopColor="#a9aba6" />
              <stop offset="1" stopColor="#e1e2df" />
            </linearGradient>
          </defs>
          <path d="M6 9h30a5 5 0 1 0 0-.01M6 9a3 3 0 1 1 0 .01" fill="none" stroke="url(#pinm)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M8 6.5 34 6" stroke="url(#pinm)" strokeWidth="2" strokeLinecap="round" />
          <rect x="1" y="5" width="9" height="8" rx="2" fill="url(#pinm)" />
        </svg>
      ) : (
        <span className="block h-[11px] w-[11px] rounded-full bg-[#d4d5d0] shadow-[inset_0_1.5px_2px_rgba(0,0,0,.45)]" />
      )}
    </motion.span>
  )
}

/** A Tyvek race bib: four pin holes, optional safety pins, content inside. */
export function Bib({ children, className = '', pins = false, delay = 0 }: { children: ReactNode; className?: string; pins?: boolean; delay?: number }) {
  return (
    <div className={`tyvek relative overflow-hidden rounded-[6px] ${className}`}>
      <PinHole className="left-[10px] top-[10px]" delay={delay} pin={pins} />
      <PinHole className="right-[10px] top-[10px]" delay={delay + 0.08} pin={pins} />
      <PinHole className="bottom-[10px] left-[10px]" delay={delay + 0.16} />
      <PinHole className="bottom-[10px] right-[10px]" delay={delay + 0.24} />
      {children}
    </div>
  )
}

export function Band({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`bg-race px-5 py-3 font-bib text-[19px] font-extrabold uppercase tracking-[0.12em] text-white sm:text-[22px] ${className}`}>{children}</div>
}
