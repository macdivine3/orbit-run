import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { byId, type Product } from '@/data/products'

export type Line = { id: string; size: string; qty: number }
type Cart = {
  lines: (Line & { product: Product })[]
  count: number
  subtotal: number
  open: boolean
  setOpen: (v: boolean) => void
  add: (id: string, size: string) => void
  setQty: (id: string, size: string, qty: number) => void
  clear: () => void
  bump: number
}

const Ctx = createContext<Cart | null>(null)
const KEY = 'orbit-run-bag'

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<Line[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]')
    } catch {
      return []
    }
  })
  const [open, setOpen] = useState(false)
  const [bump, setBump] = useState(0)
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(raw)), [raw])

  const add = useCallback((id: string, size: string) => {
    setRaw((r) => {
      const i = r.findIndex((l) => l.id === id && l.size === size)
      if (i === -1) return [...r, { id, size, qty: 1 }]
      return r.map((l, j) => (j === i ? { ...l, qty: Math.min(9, l.qty + 1) } : l))
    })
    setBump((b) => b + 1)
  }, [])
  const setQty = useCallback((id: string, size: string, qty: number) => {
    setRaw((r) => (qty <= 0 ? r.filter((l) => !(l.id === id && l.size === size)) : r.map((l) => (l.id === id && l.size === size ? { ...l, qty } : l))))
  }, [])
  const clear = useCallback(() => setRaw([]), [])

  const value = useMemo(() => {
    const lines = raw.flatMap((l) => {
      const product = byId(l.id)
      return product ? [{ ...l, product }] : []
    })
    return {
      lines,
      count: lines.reduce((a, l) => a + l.qty, 0),
      subtotal: lines.reduce((a, l) => a + l.qty * l.product.price, 0),
      open,
      setOpen,
      add,
      setQty,
      clear,
      bump,
    }
  }, [raw, open, add, setQty, clear, bump])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCart() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useCart outside CartProvider')
  return c
}

export const still = typeof location !== 'undefined' && location.search.includes('still')
