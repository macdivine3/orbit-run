import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Ruler, X, ArrowLeft } from 'lucide-react'
import { Bib, Band } from '@/components/Bib'
import { TearTab } from '@/components/TearTab'
import { Barcode } from '@/components/Barcode'
import { Photo } from '@/components/Photo'
import { BibCard } from '@/components/BibCard'
import { SizePicker } from '@/components/SizePicker'
import { Footer } from '@/components/Footer'
import { useCart } from '@/lib/cart'
import { byId, money, products } from '@/data/products'

const guide = [
  ['XS', '76–81', '60–65', '84–89'],
  ['S', '82–87', '66–71', '90–95'],
  ['M', '88–95', '72–79', '96–103'],
  ['L', '96–103', '80–87', '104–111'],
  ['XL', '104–111', '88–95', '112–119'],
]

function Fold({ title, children, open: start = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  const [open, setOpen] = useState(start)
  return (
    <div className="border-b border-ink/15">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between py-4 text-left">
        <span className="font-bib text-[22px] font-extrabold uppercase">{title}</span>
        <ChevronDown size={20} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
            <div className="pb-5 text-[15.5px] leading-relaxed text-ink-2">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Product() {
  const { id = '' } = useParams()
  const p = byId(id)
  const { add } = useCart()
  const firstFree = p?.sizes.find((s) => !p.soldOut?.includes(s)) ?? 'M'
  const [size, setSize] = useState<string | null>(null)
  const [shot, setShot] = useState(0)
  const [guideOpen, setGuideOpen] = useState(false)
  useEffect(() => {
    setSize(null)
    setShot(0)
    window.scrollTo(0, 0)
  }, [id])

  if (!p) {
    return (
      <main className="mx-auto max-w-[800px] px-4 py-24 text-center">
        <p className="bib-type text-[120px] text-ink/15">DNF</p>
        <h1 className="mt-2 text-[22px] font-semibold">This entrant isn’t on the start list.</h1>
        <Link to="/shop" className="btn-ink mt-6">Back to the shop</Link>
      </main>
    )
  }

  const shots = [
    { src: p.image, alt: p.alt, label: `${p.name} photo` },
    { src: '/images/detail-fabric.jpg', alt: 'Close-up of the technical fabric', label: 'Fabric detail' },
    { src: '/images/detail-pin.jpg', alt: 'A safety pin on a race bib', label: 'Pin detail' },
  ]
  const pairs = products.filter((x) => x.id !== p.id && (x.gender === p.gender || x.gender === 'Unisex' || p.gender === 'Unisex')).slice(0, 4)

  return (
    <main>
      <div className="mx-auto max-w-[1320px] px-4 pt-4 sm:px-8 sm:pt-8">
        <Link to="/shop" className="label inline-flex items-center gap-1.5 text-ink-3 hover:text-race"><ArrowLeft size={15} /> Start list</Link>
      </div>
      <section className="mx-auto grid max-w-[1320px] gap-6 px-4 pb-16 pt-4 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div className="lg:sticky lg:top-[84px] lg:self-start">
          <div className="relative">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={shot} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <Photo src={shots[shot].src} alt={shots[shot].alt} label={shots[shot].label} priority className="aspect-[4/5]" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2" role="tablist" aria-label="Photos">
            {shots.map((s, i) => (
              <button key={s.src} type="button" role="tab" aria-selected={i === shot} aria-label={`Show ${s.label}`} onClick={() => setShot(i)} className={`transition-opacity ${i === shot ? 'ring-2 ring-ink ring-offset-2 ring-offset-tyvek' : 'opacity-60 hover:opacity-100'}`}>
                <Photo src={s.src} alt="" className="aspect-square" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <Bib pins={false} className="pb-0">
            <Band className="flex items-center justify-between pl-9">
              <span>{p.gender} · {p.category}</span>
              {p.isNew && <span className="text-[15px]">New</span>}
            </Band>
            <div className="px-6 pt-4">
              <div className="flex items-end justify-between gap-4">
                <p className="bib-type text-[clamp(110px,30vw,190px)]" aria-hidden="true">{p.bib}</p>
                <Barcode seed={p.bib} className="mb-4 hidden h-9 w-32 sm:block" />
              </div>
              <h1 className="font-bib text-[44px] font-black uppercase leading-[0.9] sm:text-[56px]">{p.name}</h1>
              <div className="mt-2 flex items-center justify-between">
                <p className="flex items-center gap-2 text-[15px] text-ink-2">
                  <span className="h-4 w-4 rounded-full ring-1 ring-ink/20" style={{ background: p.swatch }} /> {p.colour}
                </p>
                <p className="num font-bib text-[34px] font-black">{money(p.price)}</p>
              </div>
              <p className="mt-4 text-[16px] leading-relaxed text-ink-2">{p.blurb}</p>
              <div className="mt-6 flex items-end justify-between gap-3">
                <SizePicker sizes={p.sizes} soldOut={p.soldOut} value={size ?? ''} onChange={setSize} />
                <button type="button" onClick={() => setGuideOpen(true)} className="label mb-2 inline-flex items-center gap-1.5 text-ink-2 underline decoration-2 underline-offset-4 hover:text-race">
                  <Ruler size={15} /> Size guide
                </button>
              </div>
              {p.soldOut?.length ? <p className="mt-2 text-[13px] text-ink-3">{p.soldOut.join(', ')} sold out. Back in the next drop.</p> : null}
            </div>
            <TearTab
              onTear={() => add(p.id, size!)}
              disabled={!size}
              disabledLabel={`Pick a size first · try ${firstFree}`}
              className="mt-6"
            >
              <span className="font-bib text-[21px] font-extrabold uppercase tracking-[0.03em] sm:text-[24px]">Tear to add · Size {size}</span>
              <span className="num shrink-0 font-bib text-[26px] font-black sm:text-[28px]">{money(p.price)}</span>
            </TearTab>
          </Bib>

          <div className="mt-8">
            <h2 className="font-bib text-[28px] font-black uppercase">Race results</h2>
            <dl className="mt-3 grid grid-cols-2 border-t-2 border-ink sm:grid-cols-4">
              {p.stats.map((s) => (
                <div key={s.k} className="border-b border-r border-ink/15 py-3 pr-3 last:border-r-0 [&:nth-child(2)]:max-sm:border-r-0">
                  <dt className="label text-ink-3">{s.k}</dt>
                  <dd className="num mt-1 font-bib text-[26px] font-extrabold leading-none">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6">
            <Fold title="Fabric" open>{p.fabric}</Fold>
            <Fold title="Fit">{p.fit}</Fold>
            <Fold title="Care">Machine wash cold, inside out. Hang dry. No fabric softener: it blocks the knit.</Fold>
            <Fold title="Shipping & returns">Free shipping over $150. Free returns within 30 days, even if you ran in it once. (Demo shop: nothing ships.)</Fold>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-4 pb-20 sm:px-8">
        <h2 className="border-b-2 border-ink pb-3 font-bib text-[clamp(40px,8vw,72px)] font-black uppercase leading-[0.85]">Runs well with</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {pairs.map((x) => <BibCard key={x.id} p={x} />)}
        </div>
      </section>
      <Footer />

      <AnimatePresence>
        {guideOpen && (
          <div className="fixed inset-0 z-50 grid place-items-end sm:place-items-center" role="dialog" aria-modal="true" aria-label="Size guide">
            <motion.button type="button" aria-label="Close size guide" className="absolute inset-0 bg-ink/45" onClick={() => setGuideOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 36 }} className="tyvek relative w-full max-w-[520px] p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <h2 className="font-bib text-[32px] font-black uppercase">Size guide</h2>
                <button type="button" onClick={() => setGuideOpen(false)} className="grid h-11 w-11 place-items-center" aria-label="Close"><X size={22} /></button>
              </div>
              <table className="mt-3 w-full text-left">
                <thead>
                  <tr className="border-b-2 border-ink">{['Size', 'Chest cm', 'Waist cm', 'Hips cm'].map((h) => <th key={h} scope="col" className="label py-2 text-ink-3">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {guide.map((r) => (
                    <tr key={r[0]} className={`border-b border-ink/15 ${r[0] === size ? 'text-race' : ''}`}>
                      <th scope="row" className="py-3 font-bib text-[22px] font-extrabold">{r[0]}</th>
                      {r.slice(1).map((v, i) => <td key={i} className="num py-3 text-[15px]">{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-[13.5px] text-ink-3">Between two sizes? Take the larger for training, the smaller for racing.</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  )
}
