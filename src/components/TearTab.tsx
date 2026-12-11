import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'

/**
 * The signature move: Add to bag is a perforated tab you tear off the bib.
 * Each tear drops a copy of the tab away while the tab underneath confirms.
 */
export function TearTab({ onTear, children, disabled, disabledLabel, className = '', id }: { onTear: () => void; children: ReactNode; disabled?: boolean; disabledLabel?: string; className?: string; id?: string }) {
  const [tears, setTears] = useState<number[]>([])
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => setDone(false), 1800)
    return () => clearTimeout(t)
  }, [done, tears.length])

  return (
    <div className={`relative ${className}`}>
      {/* perforation */}
      <div aria-hidden="true" className="relative h-[10px] bg-race">
        <div className="absolute inset-x-0 top-[-3px] h-[6px]" style={{ backgroundImage: 'radial-gradient(circle, #fbfbf8 2.4px, transparent 2.8px)', backgroundSize: '12px 6px', backgroundRepeat: 'repeat-x' }} />
      </div>
      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={() => {
          onTear()
          setTears((t) => [...t, Date.now()])
          setDone(true)
        }}
        className="group relative flex h-[68px] w-full items-center justify-between gap-3 bg-race px-5 text-left text-white transition-colors hover:bg-race-dark disabled:cursor-not-allowed disabled:bg-ink-3 sm:h-[76px] sm:px-7"
      >
        <AnimatePresence mode="wait" initial={false}>
          {done ? (
            <motion.span key="done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 font-bib text-[24px] font-extrabold uppercase tracking-[0.04em]">
              <Check size={22} strokeWidth={3} /> In your bag
            </motion.span>
          ) : (
            <motion.span key="idle" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex w-full items-center justify-between gap-3">
              {disabled && disabledLabel ? <span className="font-bib text-[22px] font-extrabold uppercase tracking-[0.04em]">{disabledLabel}</span> : children}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
      {/* torn copies falling away */}
      {tears.map((t, i) => (
        <motion.div
          key={t}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[68px] origin-top-left bg-race sm:h-[76px]"
          style={{ clipPath: 'polygon(0 6%, 4% 0, 9% 5%, 15% 1%, 21% 6%, 27% 0, 33% 5%, 40% 1%, 46% 6%, 52% 0, 58% 5%, 64% 1%, 70% 6%, 76% 0, 82% 5%, 88% 1%, 94% 6%, 100% 0, 100% 100%, 0 100%)' }}
          initial={{ y: 0, rotate: 0, opacity: 1 }}
          animate={{ y: 140, x: i % 2 ? -30 : 40, rotate: i % 2 ? -9 : 8, opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.4, 0, 0.6, 1] }}
          onAnimationComplete={() => setTears((ts) => ts.filter((x) => x !== t))}
        />
      ))}
    </div>
  )
}
