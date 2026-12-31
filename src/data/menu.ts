export interface HeroSlide {
  id: string
  index: number
  title: string
  line1: string
  line2: string
  price: number
  bgColor: string
  accentColor: string
  textColor: string
  cutoutSrc: string
  tagline: string
  spiceLevel: string
  serves: string
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'crispy-chicken',
    index: 0,
    title: 'CRISPY CHICKEN',
    line1: 'CRISPY',
    line2: 'CHICKEN',
    price: 299,
    bgColor: '#8E1610',
    accentColor: '#F2B705',
    textColor: '#FBF5E8',
    cutoutSrc: '/images/hero-cutout-1.png',
    tagline: 'Double-fried golden crunch with house masala dust.',
    spiceLevel: 'MEDIUM',
    serves: '4 PCS',
  },
  {
    id: 'chicken-lollipop',
    index: 1,
    title: 'CHICKEN LOLLIPOP',
    line1: 'CHICKEN',
    line2: 'LOLLIPOP',
    price: 249,
    bgColor: '#E5A910',
    accentColor: '#8E1610',
    textColor: '#1E110B',
    cutoutSrc: '/images/hero-cutout-2.png',
    tagline: 'Glossy red Schezwan glaze, sesame finish, foil-wrapped bone.',
    spiceLevel: 'HOT',
    serves: '6 PCS',
  },
  {
    id: 'hot-wings',
    index: 2,
    title: 'HOT WINGS',
    line1: 'HOT',
    line2: 'WINGS',
    price: 229,
    bgColor: '#1B4D3E',
    accentColor: '#F2B705',
    textColor: '#FBF5E8',
    cutoutSrc: '/images/hero-cutout-3.png',
    tagline: 'Sticky fire-honey tossed wings with toasted sesame & scallion.',
    spiceLevel: 'FIERY',
    serves: '6 PCS',
  },
  {
    id: 'chicken-shawarma',
    index: 3,
    title: 'CHICKEN SHAWARMA',
    line1: 'CHICKEN',
    line2: 'SHAWARMA',
    price: 149,
    bgColor: '#C94A1E',
    accentColor: '#FBF5E8',
    textColor: '#FBF5E8',
    cutoutSrc: '/images/hero-cutout-4.png',
    tagline: 'Charred pita stuffed with roasted chicken, garlic toum & crunch.',
    spiceLevel: 'MILD',
    serves: '1 ROLL',
  },
]

export interface ThaliItem {
  id: string
  name: string
  shortName: string
  price: number
  imageSrc: string
  fallbackSrc: string
  isTransparentCutout?: boolean
  x: number
  y: number
  size: number
  rotate: number
  zIndex: number
  subtitle: string
}

export const THALI_ITEMS: ThaliItem[] = [
  {
    id: 'chicken-shawarma',
    name: 'Chicken Shawarma',
    shortName: 'SHAWARMA',
    price: 149,
    imageSrc: '/images/cutout-shawarma.png',
    fallbackSrc: '/images/hero-4-dish.png',
    x: 27,
    y: 28,
    size: 27,
    rotate: -8,
    zIndex: 4,
    subtitle: 'Sliced pita & garlic toum',
  },
  {
    id: 'momos',
    name: 'Steamed Momos + Chutney',
    shortName: 'MOMOS',
    price: 129,
    imageSrc: '/images/cutout-momos.png',
    fallbackSrc: '/images/hero-1-dish.png',
    isTransparentCutout: true,
    x: 68,
    y: 26,
    size: 38,
    rotate: 2,
    zIndex: 5,
    subtitle: '4 pcs + green mint chutney',
  },
  {
    id: 'crispy-chicken',
    name: 'Crispy Chicken',
    shortName: 'CRISPY',
    price: 299,
    imageSrc: '/images/cutout-crispy.png',
    fallbackSrc: '/images/hero-1-dish.png',
    isTransparentCutout: true,
    x: 25,
    y: 55,
    size: 34,
    rotate: -10,
    zIndex: 5,
    subtitle: 'Golden buttermilk tenders',
  },
  {
    id: 'chicken-lollipop',
    name: 'Chicken Lollipop',
    shortName: 'LOLLIPOP',
    price: 249,
    imageSrc: '/images/cutout-lollipop.png',
    fallbackSrc: '/images/hero-2-dish.png',
    x: 75,
    y: 52,
    size: 27,
    rotate: 8,
    zIndex: 4,
    subtitle: 'Schezwan glaze, foil tips',
  },
  {
    id: 'hot-wings',
    name: 'Hot Wings',
    shortName: 'WINGS',
    price: 229,
    imageSrc: '/images/cutout-wings.png',
    fallbackSrc: '/images/hero-3-dish.png',
    x: 37,
    y: 77,
    size: 26,
    rotate: -5,
    zIndex: 6,
    subtitle: 'Sesame fire-honey tossed',
  },
  {
    id: 'tandoori-leg',
    name: 'Tandoori Leg',
    shortName: 'TANDOORI',
    price: 216,
    imageSrc: '/images/cutout-tandoori.png',
    fallbackSrc: '/images/hero-2-dish.png',
    isTransparentCutout: true,
    x: 67,
    y: 75,
    size: 36,
    rotate: 6,
    zIndex: 6,
    subtitle: 'Charred leg + lemon wedge',
  },
]

export interface ShowcaseCategory {
  id: 'fried' | 'grilled' | 'steamed'
  word: string
  bg: string
  textColor: string
  dishTitle: string
  desc: string
  price: number
  imageSrc: string
}

export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  {
    id: 'fried',
    word: 'FRIED',
    bg: '#C87D12',
    textColor: '#FBF5E8',
    dishTitle: 'CRISPY LEG',
    desc: 'Buttermilk-brined, double-dredged, fried until it sings.',
    price: 159,
    imageSrc: '/images/cutout-crispy.png',
  },
  {
    id: 'grilled',
    word: 'GRILLED',
    bg: '#7A140F',
    textColor: '#F2B705',
    dishTitle: 'SMOKE TANDOORI',
    desc: 'Char-kissed over glowing coals with Kashmiri chilli & ghee.',
    price: 279,
    imageSrc: '/images/cutout-tandoori.png',
  },
  {
    id: 'steamed',
    word: 'STEAMED',
    bg: '#133C31',
    textColor: '#FBF5E8',
    dishTitle: 'CHICKEN MOMOS',
    desc: 'Hand-pleated parcels served hot with fresh mint-chilli chutney.',
    price: 159,
    imageSrc: '/images/cutout-momos.png',
  },
]

export interface LedgerItem {
  id: string
  name: string
  price: number
  desc: string
  imageSrc?: string
}

export interface LedgerSection {
  id: string
  heading: string
  subtitle: string
  items: LedgerItem[]
}

export const MENU_LEDGER: LedgerSection[] = [
  {
    id: 'fried',
    heading: 'FRIED',
    subtitle: 'Crisp, golden, and loud enough to hear across the table.',
    items: [
      { id: 'chicken-lollipop', name: 'CHICKEN LOLLIPOP', price: 249, desc: 'Schezwan-glazed drums, sesame & foil tips.', imageSrc: '/images/cutout-lollipop.png' },
      { id: 'crispy-chicken', name: 'CRISPY CHICKEN', price: 299, desc: 'Buttermilk-fried golden crunch tenders.', imageSrc: '/images/cutout-crispy.png' },
      { id: 'hot-wings', name: 'HOT WINGS', price: 229, desc: 'Sticky fire-honey tossed wings.', imageSrc: '/images/cutout-wings.png' },
      { id: 'chicken-popcorn', name: 'CHICKEN POPCORN', price: 199, desc: 'Bite-sized masala dusted crunchers.' },
      { id: 'chicken-strips', name: 'CHICKEN STRIPS', price: 189, desc: 'Hand-breaded boneless tenders with dip.' },
      { id: 'crispy-leg', name: 'CRISPY LEG', price: 159, desc: 'Single monster leg, extra crackle.' },
    ],
  },
  {
    id: 'tandoor',
    heading: 'TANDOOR',
    subtitle: 'Straight off the charcoal iron with smoke in every bite.',
    items: [
      { id: 'tandoori-leg', name: 'TANDOORI LEG', price: 216, desc: 'Charred red quarter with lemon wedge.', imageSrc: '/images/cutout-tandoori.png' },
      { id: 'malai-tikka', name: 'MALAI TIKKA', price: 289, desc: 'Creamy cardamom-marinated skewered morsels.' },
      { id: 'chicken-shawarma', name: 'CHICKEN SHAWARMA', price: 149, desc: 'Roasted chicken, garlic toum & pita.', imageSrc: '/images/cutout-shawarma.png' },
      { id: 'seekh-kebab', name: 'SEEKH KEBAB', price: 259, desc: 'Spiced minced skewers off live embers.' },
    ],
  },
  {
    id: 'sea',
    heading: 'FROM THE SEA',
    subtitle: 'Coastal spice meets crisp kitchen heat.',
    items: [
      { id: 'masala-prawns', name: 'MASALA PRAWNS', price: 329, desc: 'Char-grilled prawns in coastal red paste.' },
      { id: 'golden-prawns', name: 'GOLDEN PRAWNS', price: 299, desc: 'Crunchy crumb-fried tiger prawns.' },
      { id: 'fish-fingers', name: 'FISH FINGERS', price: 259, desc: 'Flaky white fish fillets with tartare.' },
    ],
  },
]

export interface SkewerPiece {
  id: string
  label: string
  color: string
  price: number
  shape: 'chunk' | 'cube' | 'ring' | 'pepper'
}

export const SKEWER_PIECES: SkewerPiece[] = [
  { id: 'sk-chicken', label: 'CHICKEN', color: '#B85428', price: 65, shape: 'chunk' },
  { id: 'sk-paneer', label: 'PANEER', color: '#E8CFA4', price: 55, shape: 'cube' },
  { id: 'sk-onion', label: 'ONION', color: '#D4B8C4', price: 25, shape: 'ring' },
  { id: 'sk-pepper', label: 'PEPPER', color: '#3E8A3A', price: 25, shape: 'pepper' },
  { id: 'sk-tomato', label: 'TOMATO', color: '#C93026', price: 25, shape: 'ring' },
  { id: 'sk-tikka', label: 'TIKKA', color: '#9E1F16', price: 70, shape: 'chunk' },
]

export interface OfferCard {
  id: string
  kicker: string
  title: string
  desc: string
  price: number
  bg: string
  textColor: string
  ctaBg: string
  ctaColor: string
  imageSrc: string
}

export const OFFER_CARDS: OfferCard[] = [
  {
    id: 'offer-tandoor',
    kicker: '30% OFF EVERYTHING FROM THE',
    title: 'SMOKY TANDOOR',
    desc: 'Every day before sunset in the evening.',
    price: 299,
    bg: '#133C31',
    textColor: '#FBF5E8',
    ctaBg: '#F2B705',
    ctaColor: '#1E110B',
    imageSrc: '/images/cutout-tandoori.png',
  },
  {
    id: 'offer-momos',
    kicker: 'EIGHT PIECES FOR ₹99, ALL',
    title: 'MONDAY MOMOS',
    desc: 'Hot steamed parcels with fresh mint chutney.',
    price: 99,
    bg: '#F4EFE4',
    textColor: '#8E1610',
    ctaBg: '#1E110B',
    ctaColor: '#FBF5E8',
    imageSrc: '/images/cutout-momos.png',
  },
  {
    id: 'offer-wings',
    kicker: 'YOUR FIRST ORDER IS',
    title: '₹100 OFF HOT WINGS',
    desc: 'Sticky sesame heat for ₹129 on first order.',
    price: 129,
    bg: '#2A0908',
    textColor: '#F2B705',
    ctaBg: '#F2B705',
    ctaColor: '#1E110B',
    imageSrc: '/images/cutout-wings.png',
  },
]

export interface CartItem {
  id: string
  name: string
  price: number
  qty: number
}

export const INITIAL_CART: CartItem[] = [
  { id: 'crispy-chicken', name: 'Crispy Chicken', price: 299, qty: 1 },
  { id: 'chicken-lollipop', name: 'Chicken Lollipop', price: 249, qty: 1 },
  { id: 'hot-wings', name: 'Hot Wings', price: 229, qty: 1 },
  { id: 'chicken-shawarma', name: 'Chicken Shawarma', price: 149, qty: 1 },
]

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`
}

export function calculateComboTotals(items: { price: number; qty: number }[]) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0)
  const hasComboDiscount = totalCount >= 3
  const discount = hasComboDiscount ? Math.round(subtotal * 0.1) : 0
  const total = subtotal - discount
  return { subtotal, totalCount, hasComboDiscount, discount, total }
}
