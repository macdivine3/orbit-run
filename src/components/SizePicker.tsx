export function SizePicker({ sizes, soldOut = [], value, onChange }: { sizes: string[]; soldOut?: string[]; value: string; onChange: (s: string) => void }) {
  return (
    <fieldset>
      <legend className="label text-ink-3">Size</legend>
      <div className="mt-1.5 flex gap-1.5">
        {sizes.map((s) => {
          const out = soldOut.includes(s)
          const on = s === value
          return (
            <button
              key={s}
              type="button"
              disabled={out}
              onClick={() => onChange(s)}
              aria-pressed={on}
              aria-label={out ? `${s}, sold out` : s}
              className={`relative grid h-10 min-w-10 place-items-center px-2 font-bib text-[18px] font-extrabold transition-colors ${
                on ? 'bg-ink text-tyvek' : out ? 'text-ink-4 ring-1 ring-inset ring-ink/15' : 'ring-2 ring-inset ring-ink hover:bg-ink/5'
              }`}
            >
              {s}
              {out && <span aria-hidden="true" className="absolute inset-x-1 top-1/2 h-[1.5px] -rotate-[30deg] bg-ink-4" />}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
