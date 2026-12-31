import { useCallback, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import {
  CartItem,
  HERO_SLIDES,
  HeroSlide,
  INITIAL_CART,
  OfferCard,
  ThaliItem,
} from './data/menu'
import { IntroWipe } from './components/IntroWipe'
import { HeroSection } from './components/HeroSection'
import { ThaliSection } from './components/ThaliSection'
import { ShowcaseSection } from './components/ShowcaseSection'
import { MenuLedgerSection } from './components/MenuLedgerSection'
import { SkewerBuilderSection } from './components/SkewerBuilderSection'
import { OffersSection } from './components/OffersSection'
import { CheckoutSection } from './components/CheckoutSection'
import { StillHungrySection } from './components/StillHungrySection'

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  const [activeSlide, setActiveSlide] = useState<HeroSlide>(HERO_SLIDES[0])
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART)

  const handleWipeComplete = useCallback(() => {
    setIntroDone(true)
  }, [])

  const addSimpleItem = useCallback((item: { id: string; name: string; price: number }) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { ...item, qty: 1 }]
    })
  }, [])

  const handleAddHeroDish = useCallback(
    (slide: HeroSlide) => {
      addSimpleItem({ id: slide.id, name: slide.title, price: slide.price })
    },
    [addSimpleItem]
  )

  const handleAddPlateToOrder = useCallback((items: ThaliItem[]) => {
    setCart((prev) => {
      const next = [...prev]
      items.forEach((item) => {
        const idx = next.findIndex((c) => c.id === item.id)
        if (idx >= 0) {
          next[idx] = { ...next[idx], qty: next[idx].qty + 1 }
        } else {
          next.push({ id: item.id, name: item.name, price: item.price, qty: 1 })
        }
      })
      return next
    })
  }, [])

  const handleTakeOffer = useCallback(
    (offer: OfferCard) => {
      addSimpleItem({ id: offer.id, name: offer.title, price: offer.price })
    },
    [addSimpleItem]
  )

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    )
  }, [])

  const handleResetOrder = useCallback(() => {
    setCart(INITIAL_CART)
  }, [])

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0)
  const isLightHeader = activeSlide.id === 'chicken-lollipop'

  return (
    <div className="app">
      <IntroWipe onWipeComplete={handleWipeComplete} />

      <header className="ref-nav">
        <a href="#hero" className={`ref-brand ${isLightHeader ? 'is-dark' : ''}`}>
          JAMA
        </a>

        <a href="#your-order" className="ref-cart-btn">
          <ShoppingBag size={14} strokeWidth={2.5} />
          <span>ORDER</span>
          <span className="ref-cart-badge">{totalItems}</span>
        </a>
      </header>

      <main>
        {/* 00:01 - 00:06 — Hero Section (4 Auto-Cycling Slides + Chrome Cloche) */}
        <HeroSection
          introDone={introDone}
          onAddDish={handleAddHeroDish}
          onActiveSlideChange={setActiveSlide}
        />

        {/* 00:08 - 00:13 — Banana Leaf Thali Builder */}
        <ThaliSection onAddPlateToOrder={handleAddPlateToOrder} />

        {/* 00:15 - 00:18 — FRIED / GRILLED / STEAMED Showcase */}
        <ShowcaseSection onAddItem={addSimpleItem} />

        {/* 00:20 - 00:25 — Vintage Paper Menu Ledger */}
        <MenuLedgerSection onAddItem={addSimpleItem} />

        {/* 00:26 - 00:31 — Interactive Skewer Builder */}
        <SkewerBuilderSection onAddItem={addSimpleItem} />

        {/* 00:33 - 00:36 — Special Offers Banners */}
        <OffersSection onTakeOffer={handleTakeOffer} />

        {/* 00:38 - 00:43 — Thermal Receipt Checkout (YOUR ORDER -> ON ITS WAY / NO. 444) */}
        <CheckoutSection
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onResetOrder={handleResetOrder}
        />

        {/* 00:45 - 00:46 — STILL HUNGRY & COME HUNGRY 3-Cloche Footer */}
        <StillHungrySection />
      </main>
    </div>
  )
}
