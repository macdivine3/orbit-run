import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '@/lib/cart'

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <ellipse cx="11" cy="11" rx="9.5" ry="5.5" fill="none" stroke="#E5322D" strokeWidth="2.4" />
        <circle cx="17.5" cy="7.6" r="2.4" fill="#121212" />
      </svg>
      <span className="font-bib text-[24px] font-black uppercase leading-none tracking-[0.02em]">Orbit Run</span>
    </span>
  )
}

const links = [
  { to: '/shop', label: 'Shop all' },
  { to: '/shop?g=Women', label: 'Women' },
  { to: '/shop?g=Men', label: 'Men' },
  { to: '/#club', label: 'Run club' },
]

export function Nav() {
  const { count, setOpen, bump } = useCart()
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-tyvek/90 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-[1320px] items-center justify-between px-4 sm:px-8">
        <Link to="/" aria-label="Orbit Run home"><Wordmark /></Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <NavLink key={l.label} to={l.to} className="label text-ink-2 transition-colors hover:text-race">{l.label}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Link to="/shop" className="label px-3 py-2 text-ink-2 md:hidden">Shop</Link>
          <button type="button" onClick={() => setOpen(true)} className="relative grid h-11 w-11 place-items-center transition-transform active:scale-95" aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`}>
            <ShoppingBag size={22} strokeWidth={2} />
            <motion.span
              key={bump}
              initial={bump ? { scale: 1.7 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              className={`num absolute right-0.5 top-0.5 grid h-[20px] min-w-[20px] place-items-center rounded-full px-1 text-[11px] font-bold ${count ? 'bg-race text-white' : 'bg-ink/10 text-ink-3'}`}
            >
              {count}
            </motion.span>
          </button>
        </div>
      </div>
    </header>
  )
}
