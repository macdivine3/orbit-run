import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, X } from 'lucide-react'
import { useCart } from '@/lib/cart'
import { FREE_SHIP, money } from '@/data/products'
import { Photo } from './Photo'

export function CartDrawer() {
  const { open, setOpen, lines, subtotal, setQty, count } = useCart()
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', k)
      document.body.style.overflow = ''
    }
  }, [open, setOpen])
  const toFree = Math.max(0, FREE_SHIP - subtotal)
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your bag">
          <motion.button type="button" aria-label="Close bag" onClick={() => setOpen(false)} className="absolute inset-0 bg-ink/45" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 40 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-tyvek shadow-[-20px_0_60px_-20px_rgba(0,0,0,.35)]"
          >
            <div className="flex items-center justify-between border-b-2 border-ink px-5 py-4">
              <h2 className="font-bib text-[30px] font-black uppercase leading-none">Your bag <span className="num text-race">{count}</span></h2>
              <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center" aria-label="Close"><X size={22} /></button>
            </div>
            <div className="border-b border-ink/10 px-5 py-3">
              <p className="text-[14px] text-ink-2">{toFree === 0 ? 'Free shipping unlocked.' : <>Add <b className="num">{money(toFree)}</b> for free shipping.</>}</p>
              <div className="mt-2 h-1.5 bg-ink/10"><motion.div className="h-full bg-race" animate={{ width: `${Math.min(100, (subtotal / FREE_SHIP) * 100)}%` }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} /></div>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="bib-type text-[64px] text-ink/15">0000</p>
                  <p className="mt-3 text-[16px] font-medium">Your bag is empty.</p>
                  <p className="mt-1 text-[14px] text-ink-3">Tear a tab off any bib to add it here.</p>
                  <Link to="/shop" onClick={() => setOpen(false)} className="btn-ink mt-6">See the start list</Link>
                </div>
              ) : (
                <ul className="flex flex-col gap-3">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li key={l.id + l.size} layout initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 40 }} className="tyvek flex gap-3 rounded-[4px] p-2.5">
                        <Photo src={l.product.image} alt={l.product.alt} className="h-[104px] w-[84px] shrink-0" />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-bib text-[20px] font-extrabold uppercase leading-none">{l.product.name}</p>
                              <p className="mt-1 text-[13px] text-ink-3">{l.product.gender} · {l.product.colour} · Size {l.size}</p>
                            </div>
                            <span className="bib-type text-[22px] text-race">{l.product.bib}</span>
                          </div>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center ring-1 ring-ink/20">
                              <button type="button" onClick={() => setQty(l.id, l.size, l.qty - 1)} className="grid h-9 w-9 place-items-center hover:bg-ink/5" aria-label={l.qty === 1 ? 'Remove' : 'One less'}><Minus size={15} /></button>
                              <span className="num w-7 text-center text-[15px] font-semibold">{l.qty}</span>
                              <button type="button" onClick={() => setQty(l.id, l.size, Math.min(9, l.qty + 1))} className="grid h-9 w-9 place-items-center hover:bg-ink/5" aria-label="One more"><Plus size={15} /></button>
                            </div>
                            <span className="num text-[16px] font-semibold">{money(l.qty * l.product.price)}</span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>
            {lines.length > 0 && (
              <div className="border-t-2 border-ink px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[15px] text-ink-2">Subtotal</span>
                  <span className="num font-bib text-[30px] font-black">{money(subtotal)}</span>
                </div>
                <Link to="/checkout" onClick={() => setOpen(false)} className="btn-race mt-3 w-full">Checkout</Link>
                <p className="mt-2 text-center text-[12px] text-ink-3">Demo shop · no payment is taken</p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
