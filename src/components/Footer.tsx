import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Wordmark } from './Nav'
import { DemoBadge } from './DemoBadge'

export function Footer() {
  const [sent, setSent] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }
  return (
    <footer className="bg-ink text-tyvek">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-bib text-[clamp(44px,8vw,80px)] font-black uppercase leading-[0.85]">Get the next drop<br />before the gun.</p>
            <form onSubmit={submit} className="mt-6 flex max-w-[480px] flex-col gap-2 sm:flex-row">
              <label className="sr-only" htmlFor="email">Email</label>
              <input id="email" type="email" required placeholder="you@example.com" className="h-[52px] flex-1 bg-white/10 px-4 text-[16px] text-tyvek outline-none ring-1 ring-white/20 placeholder:text-white/40 focus:ring-2 focus:ring-race" />
              <button type="submit" className="btn-race">{sent ? 'You’re on the list' : 'Sign up'}</button>
            </form>
            {sent && <p className="mt-2 text-[13px] text-white/60">Demo only: no email was stored or sent.</p>}
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-6 text-[15px]">
            <div className="flex flex-col gap-2.5">
              <Link to="/shop" className="text-white/75 hover:text-white">Shop all</Link>
              <Link to="/shop?g=Women" className="text-white/75 hover:text-white">Women</Link>
              <Link to="/shop?g=Men" className="text-white/75 hover:text-white">Men</Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <Link to="/#club" className="text-white/75 hover:text-white">Run club</Link>
              <Link to="/shop?c=Jackets" className="text-white/75 hover:text-white">Jackets</Link>
              <Link to="/shop?c=Sets" className="text-white/75 hover:text-white">Sets</Link>
            </div>
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Wordmark className="text-tyvek" />
          <DemoBadge className="!text-white/55" />
        </div>
      </div>
    </footer>
  )
}
