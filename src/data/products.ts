// Fictional products for a portfolio demo. Orbit Run is not a real brand.

export type Gender = 'Women' | 'Men' | 'Unisex'
export type Category = 'Sets' | 'Tops' | 'Bottoms' | 'Layers' | 'Jackets'

export type Product = {
  id: string
  bib: string
  name: string
  gender: Gender
  category: Category
  price: number
  colour: string
  swatch: string
  image: string
  alt: string
  blurb: string
  fabric: string
  fit: string
  stats: { k: string; v: string }[]
  sizes: string[]
  soldOut?: string[]
  isNew?: boolean
}

const S = ['XS', 'S', 'M', 'L', 'XL']

export const products: Product[] = [
  {
    id: 'loop-set-women', bib: '0427', name: 'Loop Set', gender: 'Women', category: 'Sets', price: 88,
    colour: 'Black', swatch: '#121212', image: '/images/loop-set-women.jpg',
    alt: 'Woman in the black Loop Set: seamless sports bra and high-waist leggings',
    blurb: 'A seamless bra and high-rise legging, built to go from the 6 a.m. tempo to the rest of the day.',
    fabric: '78% recycled nylon, 22% elastane. Brushed inside, matte outside.',
    fit: 'Second-skin compression. The model is 1.72 m and wears an S.',
    stats: [{ k: 'Weight', v: '210 gsm' }, { k: 'Stretch', v: '4-way' }, { k: 'Dry time', v: '18 min' }, { k: 'Support', v: 'Medium' }],
    sizes: S, soldOut: ['XS'], isNew: true,
  },
  {
    id: 'loop-set-men', bib: '0512', name: 'Loop Set', gender: 'Men', category: 'Sets', price: 84,
    colour: 'Black', swatch: '#121212', image: '/images/loop-set-men.jpg',
    alt: 'Man in the black Loop Set: fitted running tee and 5-inch shorts',
    blurb: 'A fitted tee and 5-inch short cut from the same quick-dry knit. One decision before the run.',
    fabric: '88% recycled polyester, 12% elastane. Laser-cut vents at the back.',
    fit: 'Athletic fit. The model is 1.84 m and wears an M.',
    stats: [{ k: 'Weight', v: '140 gsm' }, { k: 'Inseam', v: '5 in' }, { k: 'Dry time', v: '14 min' }, { k: 'Pockets', v: '3' }],
    sizes: S, isNew: true,
  },
  {
    id: 'orbit-shell', bib: '0109', name: 'Orbit Shell', gender: 'Unisex', category: 'Jackets', price: 140,
    colour: 'Signal Red', swatch: '#E5322D', image: '/images/orbit-shell.jpg',
    alt: 'Runner in the bright red Orbit Shell windbreaker, zipped, with black tights',
    blurb: 'A 98-gram wind shell that packs into its own chest pocket. Visible from a block away at dawn.',
    fabric: '100% recycled ripstop nylon, DWR finish without PFCs.',
    fit: 'Regular fit, made to layer over a tee.',
    stats: [{ k: 'Weight', v: '98 g' }, { k: 'Packs to', v: 'Fist-size' }, { k: 'Wind', v: 'Proof' }, { k: 'Rain', v: 'Light' }],
    sizes: S,
  },
  {
    id: 'pace-tee', bib: '0233', name: 'Pace Tee', gender: 'Men', category: 'Tops', price: 42,
    colour: 'Chalk', swatch: '#ECEAE3', image: '/images/pace-tee.jpg',
    alt: 'Man in the off-white Pace Tee and grey shorts',
    blurb: 'An easy, loose tee in an airy mesh knit. Long runs, slow mornings.',
    fabric: '100% recycled polyester mesh knit.',
    fit: 'Relaxed. The model is 1.86 m and wears an L.',
    stats: [{ k: 'Weight', v: '120 gsm' }, { k: 'Fit', v: 'Relaxed' }, { k: 'Dry time', v: '12 min' }, { k: 'UPF', v: '30' }],
    sizes: S,
  },
  {
    id: 'stride-tights', bib: '0318', name: 'Stride Tights', gender: 'Women', category: 'Bottoms', price: 76,
    colour: 'Charcoal', swatch: '#3A3A38', image: '/images/stride-tights.jpg',
    alt: 'Woman in charcoal Stride Tights and a fitted white long-sleeve top',
    blurb: 'A full-length tight with a phone pocket that does not bounce. Made for the long run.',
    fabric: '74% recycled nylon, 26% elastane, with a brushed back.',
    fit: 'Compressive. The model is 1.66 m and wears an XS.',
    stats: [{ k: 'Weight', v: '230 gsm' }, { k: 'Rise', v: 'High' }, { k: 'Pockets', v: '2' }, { k: 'Reflective', v: 'Yes' }],
    sizes: S, soldOut: ['XL'],
  },
  {
    id: 'lap-hoodie', bib: '0611', name: 'Lap Hoodie', gender: 'Women', category: 'Layers', price: 96,
    colour: 'Heather', swatch: '#B9B9B4', image: '/images/lap-hoodie.jpg',
    alt: 'Woman in the oversized heather grey Lap Hoodie and matching joggers',
    blurb: 'The cool-down layer: heavy, soft and oversized, for the walk home and everything after.',
    fabric: '80% organic cotton, 20% recycled polyester, 400 gsm loopback.',
    fit: 'Oversized. Size down for a closer fit.',
    stats: [{ k: 'Weight', v: '400 gsm' }, { k: 'Fit', v: 'Oversized' }, { k: 'Cuffs', v: 'Ribbed' }, { k: 'Hood', v: 'Double' }],
    sizes: S,
  },
  {
    id: 'tempo-shorts', bib: '0704', name: 'Tempo Shorts', gender: 'Men', category: 'Bottoms', price: 48,
    colour: 'Signal Red', swatch: '#E5322D', image: '/images/tempo-shorts.jpg',
    alt: 'Man in red Tempo Shorts and a black tank top',
    blurb: 'A split-hem racing short with a brief liner. Built for intervals and race day.',
    fabric: '100% recycled polyester woven with a mesh liner.',
    fit: 'Race fit, 3-inch inseam.',
    stats: [{ k: 'Weight', v: '82 g' }, { k: 'Inseam', v: '3 in' }, { k: 'Liner', v: 'Brief' }, { k: 'Gel loops', v: '4' }],
    sizes: S, soldOut: ['S'], isNew: true,
  },
  {
    id: 'cadence-crew', bib: '0890', name: 'Cadence Crew', gender: 'Men', category: 'Layers', price: 92,
    colour: 'Black', swatch: '#121212', image: '/images/cadence-crew.jpg',
    alt: 'Man in the black Cadence Crew sweatshirt and joggers, hands in pockets',
    blurb: 'A clean crew in dense French terry. Warm-up, cool-down, coffee.',
    fabric: '85% organic cotton, 15% recycled polyester, 360 gsm.',
    fit: 'Regular. The model is 1.82 m and wears an M.',
    stats: [{ k: 'Weight', v: '360 gsm' }, { k: 'Fit', v: 'Regular' }, { k: 'Neck', v: 'Crew' }, { k: 'Cuffs', v: 'Ribbed' }],
    sizes: S,
  },
]

export const byId = (id: string) => products.find((p) => p.id === id)

export const runs = [
  { day: 'Tue', time: '06:15', pace: '5:00/km', dist: '8 km', route: 'Harbour loop' },
  { day: 'Thu', time: '18:30', pace: '4:30/km', dist: 'Track', route: 'Intervals, lane 4' },
  { day: 'Sat', time: '07:00', pace: '6:00/km', dist: '5 km', route: 'Park run, all paces' },
  { day: 'Sun', time: '06:00', pace: '5:30/km', dist: '16 km', route: 'River long run' },
]

export const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
export const FREE_SHIP = 150
