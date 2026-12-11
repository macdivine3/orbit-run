import { Link } from 'react-router-dom'
import type { Product } from '@/data/products'
import { money } from '@/data/products'
import { Photo } from './Photo'

/** A product in the start list: a small bib with its number, photo and price. */
export function BibCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  return (
    <Link to={`/product/${p.id}`} className="group block focus-visible:outline-offset-4">
      <article className="tyvek relative overflow-hidden rounded-[5px] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-[-0.6deg]">
        <span aria-hidden="true" className="absolute left-2 top-2 z-10 h-2 w-2 rounded-full bg-[#d4d5d0] shadow-[inset_0_1px_1.5px_rgba(0,0,0,.45)]" />
        <span aria-hidden="true" className="absolute right-2 top-2 z-10 h-2 w-2 rounded-full bg-[#d4d5d0] shadow-[inset_0_1px_1.5px_rgba(0,0,0,.45)]" />
        <div className="flex items-center justify-between bg-race px-5 py-1.5 text-white">
          <span className="label text-[10.5px]">{p.gender} · {p.category}</span>
          {p.isNew && <span className="label text-[10.5px]">New</span>}
        </div>
        <div className="flex items-end justify-between px-3 pt-2">
          <span className="bib-type text-[54px] sm:text-[64px]">{p.bib}</span>
        </div>
        <Photo src={p.image} alt={p.alt} priority={priority} className="mx-3 mb-3 aspect-[4/5]" />
        <div className="flex items-baseline justify-between border-t-2 border-dashed border-ink/15 px-3 py-3">
          <h3 className="font-bib text-[22px] font-extrabold uppercase leading-none">{p.name}</h3>
          <span className="num text-[15px] font-semibold">{money(p.price)}</span>
        </div>
      </article>
    </Link>
  )
}
