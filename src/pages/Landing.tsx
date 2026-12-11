import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Bib, Band } from '@/components/Bib'
import { TearTab } from '@/components/TearTab'
import { Barcode } from '@/components/Barcode'
import { Photo } from '@/components/Photo'
import { BibCard } from '@/components/BibCard'
import { Footer } from '@/components/Footer'
import { SizePicker } from '@/components/SizePicker'
import { useCart, still } from '@/lib/cart'
import { byId, money, products, runs } from '@/data/products'

const ease = [0.16, 1, 0.3, 1] as const
const hero = byId('loop-set-women')!

function Hero() {
  const { add } = useCart()
  const [size, setSize] = useState('S')
  return (
    <section className="mx-auto max-w-[1320px] px-3 pb-10 pt-3 sm:px-8 sm:pt-8">
      <motion.div
        initial={still ? false : { y: 40, opacity: 0, rotate: -1.5 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.9, ease }}
      >
        <Bib pins delay={0.5} className="grid lg:h-[min(780px,calc(100svh-96px))] lg:grid-cols-[1fr_1.05fr] lg:grid-rows-[minmax(0,1fr)_auto]">
          <div className="flex min-w-0 flex-col">
            <Band className="pl-12 lg:pl-14">Orbit Run · Spring 10K Kit</Band>
            <div className="px-5 pt-3 lg:px-9 lg:pt-6">
              <motion.h1
                initial={still ? false : { opacity: 0, y: 30, scale: 1.04 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.25, ease }}
                className="bib-type text-[clamp(110px,36vw,150px)] leading-[0.8] lg:text-[clamp(150px,15vw,230px)]"
                aria-label="Loop Set, bib 0427"
              >
                {hero.bib}
              </motion.h1>
              <p className="mt-2 flex items-baseline gap-2 lg:hidden">
                <span className="font-bib text-[26px] font-extrabold uppercase leading-none">{hero.name}</span>
                <span className="text-[14px] text-ink-3">{hero.gender} · {hero.colour}</span>
              </p>
            </div>
            <div className="hidden px-9 pt-4 lg:block">
              <p className="font-bib text-[clamp(40px,3.6vw,56px)] font-black uppercase leading-[0.9]">Run with us.<br />Wear it after.</p>
              <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-ink-2">{hero.blurb}</p>
            </div>
            <div className="mt-auto flex items-end justify-between gap-4 px-5 pb-4 pt-4 lg:px-9 lg:pb-7">
              <SizePicker sizes={hero.sizes} soldOut={hero.soldOut} value={size} onChange={setSize} />
              <Barcode seed={hero.bib} className="hidden h-10 w-40 sm:block" />
            </div>
          </div>
          <div className="relative min-w-0 px-5 lg:p-0">
            <Photo src={hero.image} alt={hero.alt} priority label="Loop Set photo" className="aspect-[4/3.6] lg:aspect-auto lg:h-full" />
            <span className="label absolute bottom-3 right-8 bg-tyvek px-2 py-1 text-ink-2 lg:right-4">Loop Set · Women · {hero.colour}</span>
          </div>
          <TearTab id="hero-cta" onTear={() => add(hero.id, size)} className="mt-4 lg:col-span-2 lg:mt-0">
            <span className="font-bib text-[21px] font-extrabold uppercase tracking-[0.03em] sm:text-[28px]">Tear to add · Size {size}</span>
            <span className="flex shrink-0 items-baseline gap-2"><span className="label hidden text-[10.5px] text-white/75 sm:inline">Sample price</span><span className="label text-[10px] text-white/75 sm:hidden">Sample</span><span className="num font-bib text-[26px] font-black sm:text-[34px]">{money(hero.price)}</span></span>
          </TearTab>
        </Bib>
      </motion.div>
    </section>
  )
}

function StartList() {
  return (
    <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-8 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
        <h2 className="font-bib text-[clamp(48px,10vw,104px)] font-black uppercase leading-[0.85]">The start list</h2>
        <div className="flex gap-2">
          <Link to="/shop?g=Women" className="btn-line h-11 text-[17px]">Women</Link>
          <Link to="/shop?g=Men" className="btn-line h-11 text-[17px]">Men</Link>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {products.slice(0, 4).map((p) => (
          <BibCard key={p.id} p={p} />
        ))}
      </div>
      <Link to="/shop" className="btn-ink mt-8 w-full sm:w-auto">
        All {products.length} entrants <ArrowRight size={20} />
      </Link>
    </section>
  )
}

function Campaign() {
  return (
    <section className="relative">
      <Photo src="/images/campaign-start.jpg" alt="Runners at a city start line at sunrise, wearing Orbit Run kit" label="Campaign photo" className="h-[78svh] min-h-[460px] w-full" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(18,18,18,.85),rgba(18,18,18,.25)_45%,transparent_70%),linear-gradient(to_right,rgba(18,18,18,.55),transparent_55%)]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 px-4 pb-8 pt-40 sm:px-8 sm:pb-12">
        <div className="mx-auto max-w-[1320px]">
          <p className="font-bib text-[clamp(52px,12vw,150px)] font-black uppercase leading-[0.82] text-white">06:00.<br />Gun goes.</p>
          <p className="mt-4 max-w-[38ch] text-[17px] text-white/85">Made for the start line, and worn long after the finish.</p>
        </div>
      </div>
    </section>
  )
}

function Club() {
  return (
    <section id="club" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-8 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="font-bib text-[clamp(48px,10vw,104px)] font-black uppercase leading-[0.85] lg:text-[clamp(64px,6vw,88px)]">Run with&nbsp;us.</h2>
          <p className="mt-5 max-w-[40ch] text-[17px] leading-relaxed text-ink-2">Four free runs a week from the Orbit Run studio. Every pace, every body. Turn up, pin on a bib, go.</p>
          <Photo src="/images/campaign-track.jpg" alt="A woman runner mid-stride on a red athletics track in black and red kit" label="Track photo" className="mt-8 aspect-[16/10]" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <caption className="sr-only">Weekly club runs</caption>
            <thead>
              <tr className="border-b-2 border-ink">
                {['Day', 'Time', 'Pace', 'Distance', 'Route'].map((h) => (
                  <th key={h} scope="col" className="label py-3 pr-4 text-ink-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {runs.map((r) => {
                const live = r.day === 'Sun'
                return (
                  <tr key={r.day} className={`border-b border-ink/15 ${live ? 'text-race' : ''}`}>
                    <td className="py-4 pr-4 font-bib text-[30px] font-black uppercase leading-none">{r.day}</td>
                    <td className="num py-4 pr-4 font-bib text-[26px] font-extrabold leading-none">{r.time}</td>
                    <td className="num py-4 pr-4 text-[16px] font-semibold">{r.pace}</td>
                    <td className="py-4 pr-4 text-[16px] font-semibold">{r.dist}</td>
                    <td className="py-4 text-[16px]">{r.route}{live && <span className="label ml-2 bg-race px-1.5 py-0.5 text-white">Next</span>}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function Built() {
  return (
    <section className="mx-auto max-w-[1320px] px-4 pb-20 sm:px-8 sm:pb-28">
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <figure className="relative">
          <Photo src="/images/detail-fabric.jpg" alt="Close-up of black technical running fabric with fine ventilation holes" label="Fabric detail" className="aspect-square" />
          <figcaption className="mt-3 text-[15px] text-ink-2"><b className="font-semibold text-ink">Laser-cut vents</b> where you heat up first. Recycled fibres everywhere else.</figcaption>
        </figure>
        <figure className="relative">
          <Photo src="/images/detail-pin.jpg" alt="A silver safety pin holding a plain white race bib to a red running shirt" label="Pin detail" className="aspect-square" />
          <figcaption className="mt-3 text-[15px] text-ink-2"><b className="font-semibold text-ink">Every piece ships with a bib.</b> Pin it on for your next race.</figcaption>
        </figure>
      </div>
    </section>
  )
}

export default function Landing() {
  return (
    <main>
      <Hero />
      <StartList />
      <Campaign />
      <Club />
      <Built />
      <Footer />
    </main>
  )
}
