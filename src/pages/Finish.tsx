import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { money } from '@/data/products'
import { Footer } from '@/components/Footer'

type Summary = { order: string; total: number; count: number; name: string; items: { name: string; bib: string; size: string; qty: number }[] }
const ease = [0.16, 1, 0.3, 1] as const

export default function Finish() {
  const s = useLocation().state as Summary | null
  if (!s) {
    return (
      <main className="mx-auto max-w-[640px] px-4 py-24 text-center">
        <p className="bib-type text-[120px] text-ink/15">DNS</p>
        <h1 className="mt-2 font-bib text-[40px] font-black uppercase">No race run yet</h1>
        <p className="mt-2 text-ink-2">Place an order and you'll cross the finish line here.</p>
        <Link to="/shop" className="btn-ink mt-6">See the start list</Link>
      </main>
    )
  }
  return (
    <main>
      <section className="relative mx-auto max-w-[1100px] overflow-hidden px-4 pb-20 pt-14 text-center sm:px-8 sm:pt-20">
        {/* finish tape breaking */}
        <div aria-hidden="true" className="relative mx-auto h-10 max-w-[720px]">
          <motion.div className="absolute left-0 top-1/2 h-4 w-1/2 origin-left bg-race" initial={{ rotate: 0, x: 0 }} animate={{ rotate: 14, x: -40, opacity: 0.85 }} transition={{ duration: 0.9, delay: 0.3, ease }} />
          <motion.div className="absolute right-0 top-1/2 h-4 w-1/2 origin-right bg-race" initial={{ rotate: 0, x: 0 }} animate={{ rotate: -14, x: 40, opacity: 0.85 }} transition={{ duration: 0.9, delay: 0.3, ease }} />
        </div>
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease }} className="mt-8 font-bib text-[clamp(64px,16vw,180px)] font-black uppercase leading-[0.8]">
          Finished.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          <p className="mt-6 text-[18px] text-ink-2">Nice run, {s.name}. Your order is in.</p>
          <div className="tyvek mx-auto mt-10 max-w-[460px] rounded-[5px] text-left">
            <div className="bg-race px-5 py-3 font-bib text-[20px] font-extrabold uppercase tracking-[0.1em] text-white">Order · Demo</div>
            <div className="flex items-end justify-between px-5 pt-3">
              <p className="bib-type text-[110px]">{s.order}</p>
              <p className="num pb-4 font-bib text-[30px] font-black">{money(s.total)}</p>
            </div>
            <ul className="border-t-2 border-dashed border-ink/20 px-5 py-3 text-[15px]">
              {s.items.map((i) => (
                <li key={i.bib + i.size} className="flex justify-between py-1">
                  <span>{i.name} <span className="text-ink-3">· {i.size}{i.qty > 1 ? ` ×${i.qty}` : ''}</span></span>
                  <span className="num font-semibold text-race">{i.bib}</span>
                </li>
              ))}
            </ul>
            <p className="px-5 pb-5 text-[13px] text-ink-3">Demo order: nothing was charged and nothing will ship.</p>
          </div>
          <Link to="/shop" className="btn-ink mt-8">Back to the start list</Link>
        </motion.div>
      </section>
      <Footer />
    </main>
  )
}
