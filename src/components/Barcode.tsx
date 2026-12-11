/** Timing-chip strip: bars derived from the bib number, so every bib is unique. */
export function Barcode({ seed, className = '' }: { seed: string; className?: string }) {
  let x = 0
  const bars: { x: number; w: number }[] = []
  let n = [...seed].reduce((a, c) => a * 31 + c.charCodeAt(0), 7)
  while (x < 300) {
    n = (n * 1103515245 + 12345) % 2147483648
    const w = 1 + (n % 4)
    const gap = 1 + ((n >> 3) % 3)
    bars.push({ x, w })
    x += w + gap
  }
  return (
    <svg viewBox="0 0 300 40" preserveAspectRatio="none" className={className} aria-hidden="true">
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y="0" width={b.w} height="40" fill="#121212" />
      ))}
    </svg>
  )
}
