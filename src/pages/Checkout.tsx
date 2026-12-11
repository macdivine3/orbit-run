import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, ArrowLeft } from 'lucide-react'
import { useCart } from '@/lib/cart'
import { FREE_SHIP, money } from '@/data/products'
import { Photo } from '@/components/Photo'
import { DemoBadge } from '@/components/DemoBadge'
import { Wordmark } from '@/components/Nav'

type Field = { id: string; label: string; type?: string; auto?: string; half?: boolean; value: string }

function Input({ f, error, onChange }: { f: Field; error?: string; onChange: (v: string) => void }) {
  return (
    <label className={`flex flex-col gap-1.5 ${f.half ? '' : 'sm:col-span-2'}`}>
      <span className="label text-ink-2">{f.label}</span>
      <input
        id={f.id}
        type={f.type ?? 'text'}
        autoComplete={f.auto}
        value={f.value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${f.id}-err` : undefined}
        className={`h-[52px] bg-white px-4 text-[16px] outline-none ring-1 transition-shadow focus:ring-2 focus:ring-ink ${error ? 'ring-2 ring-race' : 'ring-ink/20'}`}
      />
      {error && <span id={`${f.id}-err`} className="text-[13px] font-medium text-race">{error}</span>}
    </label>
  )
}

export default function Checkout() {
  const nav = useNavigate()
  const { lines, subtotal, clear, count } = useCart()
  const [v, setV] = useState({ email: 'amara@example.com', first: 'Amara', last: 'Laurent', address: '12 Harbour Road', city: 'Lisbon', post: '1100-148', country: 'Portugal' })
  const [ship, setShip] = useState<'std' | 'exp'>('std')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const shipCost = ship === 'exp' ? 14 : subtotal >= FREE_SHIP ? 0 : 8
  const total = subtotal + shipCost

  if (lines.length === 0) {
    return (
      <main className="mx-auto max-w-[640px] px-4 py-24 text-center">
        <p className="bib-type text-[120px] text-ink/15">DNS</p>
        <h1 className="mt-2 font-bib text-[40px] font-black uppercase">Nothing to check out</h1>
        <p className="mt-2 text-ink-2">Your bag is empty. Tear a tab off a bib first.</p>
        <Link to="/shop" className="btn-ink mt-6">See the start list</Link>
      </main>
    )
  }

  const fields: Field[] = [
    { id: 'email', label: 'Email', type: 'email', auto: 'email', value: v.email },
    { id: 'first', label: 'First name', auto: 'given-name', half: true, value: v.first },
    { id: 'last', label: 'Last name', auto: 'family-name', half: true, value: v.last },
    { id: 'address', label: 'Address', auto: 'street-address', value: v.address },
    { id: 'city', label: 'City', auto: 'address-level2', half: true, value: v.city },
    { id: 'post', label: 'Postcode', auto: 'postal-code', half: true, value: v.post },
  ]

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (!/^\S+@\S+\.\S+$/.test(v.email)) err.email = 'Enter an email like name@example.com.'
    for (const k of ['first', 'last', 'address', 'city', 'post'] as const) if (!v[k].trim()) err[k] = 'Needed for delivery.'
    setErrors(err)
    if (Object.keys(err).length) {
      document.getElementById(Object.keys(err)[0])?.focus()
      return
    }
    setBusy(true)
    const order = String(1000 + Math.floor(Math.random() * 8999))
    const summary = { order, total, count, name: v.first, items: lines.map((l) => ({ name: l.product.name, bib: l.product.bib, size: l.size, qty: l.qty })) }
    setTimeout(() => {
      clear()
      nav('/finish', { state: summary })
    }, 900)
  }

  return (
    <main className="min-h-[100dvh]">
      <header className="border-b-2 border-ink">
        <div className="mx-auto flex h-[60px] max-w-[1100px] items-center justify-between px-4 sm:px-8">
          <Link to="/" aria-label="Orbit Run home"><Wordmark /></Link>
          <span className="label flex items-center gap-1.5 text-ink-3"><Lock size={14} /> Demo checkout</span>
        </div>
      </header>
      <form onSubmit={submit} noValidate className="mx-auto grid max-w-[1100px] gap-10 px-4 py-8 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-10">
          <Link to="/shop" className="label inline-flex items-center gap-1.5 text-ink-3 hover:text-race"><ArrowLeft size={15} /> Keep shopping</Link>
          <section>
            <h1 className="font-bib text-[48px] font-black uppercase leading-none">Checkout</h1>
            <p className="mt-2 text-[14px] text-ink-3">The fields are pre-filled with sample details. Change anything you like.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {fields.map((f) => <Input key={f.id} f={f} error={errors[f.id]} onChange={(x) => setV((o) => ({ ...o, [f.id]: x }))} />)}
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="label text-ink-2">Country</span>
                <select value={v.country} onChange={(e) => setV((o) => ({ ...o, country: e.target.value }))} className="h-[52px] bg-white px-3 text-[16px] ring-1 ring-ink/20 focus:ring-2 focus:ring-ink">
                  {['Portugal', 'France', 'Germany', 'United Kingdom', 'United States', 'Nigeria', 'Benin', 'Ghana'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
            </div>
          </section>

          <fieldset>
            <legend className="font-bib text-[30px] font-black uppercase">Delivery</legend>
            <div className="mt-3 flex flex-col gap-2">
              {[
                { k: 'std' as const, t: 'Standard', d: '3–5 days', p: subtotal >= FREE_SHIP ? 'Free' : money(8) },
                { k: 'exp' as const, t: 'Express', d: 'Next day', p: money(14) },
              ].map((o) => (
                <label key={o.k} className={`flex cursor-pointer items-center gap-3 px-4 py-4 ring-1 transition-colors ${ship === o.k ? 'bg-white ring-2 ring-ink' : 'ring-ink/20 hover:bg-white/60'}`}>
                  <input type="radio" name="ship" checked={ship === o.k} onChange={() => setShip(o.k)} className="h-5 w-5 accent-[#E5322D]" />
                  <span className="flex-1"><span className="block text-[16px] font-semibold">{o.t}</span><span className="block text-[14px] text-ink-3">{o.d}</span></span>
                  <span className="num text-[16px] font-semibold">{o.p}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-bib text-[30px] font-black uppercase">Payment</legend>
            <div className="mt-3 flex items-center gap-3 bg-white px-4 py-4 ring-2 ring-ink">
              <input type="radio" checked readOnly className="h-5 w-5 accent-[#E5322D]" aria-label="Demo payment" />
              <span className="flex-1"><span className="block text-[16px] font-semibold">Demo payment</span><span className="block text-[14px] text-ink-3">This is a portfolio shop. No card is needed and nothing is charged.</span></span>
            </div>
          </fieldset>
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="tyvek rounded-[5px]">
            <div className="bg-race px-5 py-3 font-bib text-[20px] font-extrabold uppercase tracking-[0.1em] text-white">Your entries · {count}</div>
            <ul className="divide-y divide-ink/10 px-5">
              {lines.map((l) => (
                <li key={l.id + l.size} className="flex items-center gap-3 py-3">
                  <Photo src={l.product.image} alt={l.product.alt} className="h-[72px] w-[58px] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="font-bib text-[19px] font-extrabold uppercase leading-none">{l.product.name} <span className="text-race">{l.product.bib}</span></p>
                    <p className="mt-1 text-[13px] text-ink-3">Size {l.size} · Qty {l.qty}</p>
                  </div>
                  <span className="num text-[15px] font-semibold">{money(l.qty * l.product.price)}</span>
                </li>
              ))}
            </ul>
            <dl className="border-t-2 border-dashed border-ink/20 px-5 py-4 text-[15px]">
              <div className="flex justify-between py-1"><dt className="text-ink-2">Subtotal</dt><dd className="num">{money(subtotal)}</dd></div>
              <div className="flex justify-between py-1"><dt className="text-ink-2">Delivery</dt><dd className="num">{shipCost ? money(shipCost) : 'Free'}</dd></div>
              <div className="mt-2 flex items-baseline justify-between border-t-2 border-ink pt-3"><dt className="font-semibold">Total</dt><dd className="num font-bib text-[36px] font-black">{money(total)}</dd></div>
            </dl>
            <div className="px-5 pb-5">
              <button type="submit" disabled={busy} className="btn-race w-full disabled:opacity-70">{busy ? 'Crossing the line…' : `Place order · ${money(total)}`}</button>
            </div>
          </div>
          <DemoBadge className="mt-4 text-center" />
        </aside>
      </form>
    </main>
  )
}
