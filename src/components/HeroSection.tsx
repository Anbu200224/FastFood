import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { HERO_SLIDES, HeroSlide, formatINR } from '../data/menu'

interface HeroSectionProps {
  introDone: boolean
  onAddDish: (slide: HeroSlide) => void
  onActiveSlideChange: (slide: HeroSlide) => void
}

type ClocheState = 'closed' | 'open' | 'closing'

export const HeroSection: React.FC<HeroSectionProps> = ({
  introDone,
  onAddDish,
  onActiveSlideChange,
}) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [clocheState, setClocheState] = useState<ClocheState>('closed')
  const [addedFeedback, setAddedFeedback] = useState(false)
  const timersRef = useRef<number[]>([])
  const busyRef = useRef(false)

  const currentSlide = HERO_SLIDES[activeIndex]

  useEffect(() => {
    onActiveSlideChange(currentSlide)
  }, [currentSlide, onActiveSlideChange])

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  // Initial load: short pause with cloche closed, then crisp smooth lift
  useEffect(() => {
    if (!introDone) return
    clearAllTimers()
    const tOpen = window.setTimeout(() => {
      setClocheState('open')
    }, 350)
    timersRef.current.push(tOpen)
    return clearAllTimers
  }, [introDone])

  // Balanced cloche choreography: close (0.48s) -> brief beat (0.18s) -> swap -> lift (0.58s)
  const transitionToSlide = useCallback((targetIndex: number) => {
    if (busyRef.current) return
    busyRef.current = true
    setClocheState('closing')

    const tSwap = window.setTimeout(() => {
      setActiveIndex(targetIndex)
    }, 500)

    const tLift = window.setTimeout(() => {
      setClocheState('open')
    }, 680)

    const tUnlock = window.setTimeout(() => {
      busyRef.current = false
    }, 1300)

    timersRef.current.push(tSwap, tLift, tUnlock)
  }, [])

  // 2.5s hold per dish as requested
  useEffect(() => {
    if (!introDone) return
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => {
        const nextIdx = (prev + 1) % HERO_SLIDES.length
        transitionToSlide(nextIdx)
        return prev
      })
    }, 2500)
    return () => window.clearInterval(interval)
  }, [introDone, transitionToSlide])

  const handleAddClick = () => {
    onAddDish(currentSlide)
    setAddedFeedback(true)
    window.setTimeout(() => setAddedFeedback(false), 1100)
  }

  const isLightSlide = currentSlide.id === 'chicken-lollipop'
  const posterTextColor =
    currentSlide.id === 'crispy-chicken'
      ? '#F2B705'
      : currentSlide.id === 'chicken-lollipop'
      ? '#1E110B'
      : '#FBF5E8'

  const domeClass =
    clocheState === 'open'
      ? 'ref-cloche-lid is-open'
      : 'ref-cloche-lid is-closed'

  return (
    <section
      id="hero"
      className="ref-hero"
      style={{
        backgroundColor: currentSlide.bgColor,
        color: currentSlide.textColor,
      }}
    >
      <div className="ref-doodle-overlay" aria-hidden="true" />

      {/* GIANT 2-LINE POSTER TEXT — crisp, exciting entrance synced to cloche lift */}
      <div
        key={`text-${currentSlide.id}`}
        className={`ref-hero__giant ${clocheState === 'open' ? 'is-revealed' : ''}`}
        style={{ color: posterTextColor }}
        aria-hidden="true"
      >
        <span>{currentSlide.line1}</span>
        <span>{currentSlide.line2}</span>
      </div>

      {/* ROCK-STEADY PLATE + REAL VERTICAL HAND + MOVING CHROME CLOCHE LID */}
      <div className="ref-hero__stage">
        <div className="ref-hero__plate-stack">
          <img
            key={currentSlide.id}
            src={`${currentSlide.cutoutSrc}?v=3`}
            alt={currentSlide.title}
            className="ref-hero__cutout"
          />

          {/* Real photographic hand holding the plate from underneath (fades softly at wrist) */}
          <img
            src="/images/vertical-hand.png"
            alt=""
            aria-hidden="true"
            className="ref-hero__hand"
          />

          {/* Real metallic silver cloche lid drops DOWN to close & lifts straight UP to open */}
          <img
            src="/images/cloche-dome-only.png?v=3"
            alt=""
            aria-hidden="true"
            className={domeClass}
          />
        </div>
      </div>

      {/* BOTTOM BAR — NO prev/next buttons! Clean meta + starburst price on left, ADD TO ORDER on right */}
      <div className="ref-hero__bottom">
        <div className="ref-hero__meta">
          <div className="ref-hero__meta-text">
            <h1 className="ref-hero__name">{currentSlide.title}</h1>
            <p className="ref-hero__tagline">{currentSlide.tagline}</p>
          </div>
          <div
            className="ref-starburst"
            style={{
              backgroundColor:
                currentSlide.id === 'chicken-lollipop' ? '#FBF5E8' : '#F2B705',
              color: '#1E110B',
            }}
          >
            {formatINR(currentSlide.price)}
          </div>
        </div>

        <button
          type="button"
          className="ref-add-btn"
          onClick={handleAddClick}
          style={{
            borderColor: isLightSlide ? '#1E110B' : '#FBF5E8',
            color: isLightSlide ? '#1E110B' : '#FBF5E8',
            backgroundColor: currentSlide.bgColor,
          }}
        >
          {addedFeedback ? (
            <>
              <Check size={14} strokeWidth={3} /> ADDED
            </>
          ) : (
            'ADD TO ORDER'
          )}
        </button>
      </div>
    </section>
  )
}
