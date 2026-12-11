import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BibCard } from '@/components/BibCard'
import { Footer } from '@/components/Footer'
import { products, type Category } from '@/data/products'

const genders = ['All', 'Women', 'Men'] as const
const cats: ('All' | Category)[] = ['All', 'Sets', 'Tops', 'Bottoms', 'Layers', 'Jackets']
const sorts = { featured: 'Featured', low: 'Price: low to high', high: 'Price: high to low', bib: 'Bib number' } as const

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const g = (params.get('g') as (typeof genders)[number]) || 'All'
  const c = (params.get('c') as (typeof cats)[number]) || 'All'
  const sort = (params.get('sort') as keyof typeof sorts) || 'featured'
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(params)
    if (v === 'All' || v === 'featured') n.delete(k)
    else n.set(k, v)
    setParams(n, { replace: true })
  }

  const list = useMemo(() => {
    const l = products.filter((p) => (g === 'All' || p.gender === g || p.gender === 'Unisex') && (c === 'All' || p.category === c))
    if (sort === 'low') return [...l].sort((a, b) => a.price - b.price)
    if (sort === 'high') return [...l].sort((a, b) => b.price - a.price)
    if (sort === 'bib') return [...l].sort((a, b) => a.bib.localeCompare(b.bib))
    return l
  }, [g, c, sort])

  return (
    <main>
      <section className="mx-auto max-w-[1320px] px-4 pb-20 pt-8 sm:px-8 sm:pt-12">
        <div className="border-b-2 border-ink pb-4">
          <h1 className="font-bib text-[clamp(56px,13vw,140px)] font-black uppercase leading-[0.82]">
            {g === 'All' ? 'Start list' : `${g}’s start list`}
          </h1>
          <p className="num mt-3 text-[15px] text-ink-3">{list.length} entrant{list.length === 1 ? '' : 's'} · Spring kit</p>
        </div>

        <div className="sticky top-[60px] z-30 -mx-4 mt-4 flex flex-col gap-3 bg-tyvek/95 px-4 py-3 backdrop-blur sm:mx-0 sm:flex-row sm:items-center sm:justify-between sm:px-0">
          <div className="flex gap-1.5" role="group" aria-label="Gender">
            {genders.map((x) => (
              <button key={x} type="button" aria-pressed={x === g} onClick={() => set('g', x)} className={`h-10 px-4 font-bib text-[18px] font-extrabold uppercase transition-colors ${x === g ? 'bg-ink text-tyvek' : 'ring-2 ring-inset ring-ink hover:bg-ink/5'}`}>
                {x}
              </button>
            ))}
          </div>
          <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center">
            <div className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto px-1 [scrollbar-width:none]" role="group" aria-label="Category">
              {cats.map((x) => (
                <button key={x} type="button" aria-pressed={x === c} onClick={() => set('c', x)} className={`label h-9 shrink-0 px-3 transition-colors ${x === c ? 'bg-race text-white' : 'text-ink-2 hover:text-race'}`}>
                  {x}
                </button>
              ))}
            </div>
            <label className="sr-only" htmlFor="sort">Sort</label>
            <select id="sort" value={sort} onChange={(e) => set('sort', e.target.value)} className="h-9 shrink-0 self-start bg-transparent px-2 sm:self-auto text-[14px] font-semibold ring-1 ring-ink/25 focus:ring-2 focus:ring-race">
              {Object.entries(sorts).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="mt-10 border-2 border-dashed border-ink/20 px-6 py-16 text-center">
            <p className="bib-type text-[80px] text-ink/15">DNS</p>
            <p className="mt-2 text-[17px] font-medium">No entrants in this heat.</p>
            <p className="mt-1 text-[15px] text-ink-3">Nothing matches {g} · {c}. Try another category.</p>
            <Link to="/shop" className="btn-ink mt-6">Clear filters</Link>
          </div>
        ) : (
          <motion.div layout className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((p, i) => (
                <motion.div key={p.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                  <BibCard p={p} priority={i < 4} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
      <Footer />
    </main>
  )
}
