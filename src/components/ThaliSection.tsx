import React, { useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { THALI_ITEMS, ThaliItem, calculateComboTotals, formatINR } from '../data/menu'
import { useViewportVideo } from '../hooks/useViewportVideo'

interface ThaliSectionProps {
  onAddPlateToOrder: (items: ThaliItem[]) => void
}

export const ThaliSection: React.FC<ThaliSectionProps> = ({ onAddPlateToOrder }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'momos',
    'crispy-chicken',
    'tandoori-leg',
  ])
  const [previewMode, setPreviewMode] = useState<'interactive' | 'video'>('interactive')
  const [imgFallbacks, setImgFallbacks] = useState<Record<string, boolean>>({})
  const thaliVideoRef = useRef<HTMLVideoElement | null>(null)

  useViewportVideo(thaliVideoRef, previewMode === 'video', 0.3)

  const toggleItem = (id: string) => {
    setPreviewMode('interactive')
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    )
  }

  const selectedItems = THALI_ITEMS.filter((item) => selectedIds.includes(item.id))
  const { subtotal, hasComboDiscount, total, totalCount } = calculateComboTotals(
    selectedItems.map((item) => ({ price: item.price, qty: 1 }))
  )

  const handleAddPlate = () => {
    if (selectedItems.length === 0) return
    onAddPlateToOrder(selectedItems)
    const target = document.getElementById('your-order')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="fill-your-plate" className="ref-thali">
      {/* 3-Column Reference Layout: FILL YOUR PLATE | Round Thali | Minimal Live Total */}
      <div className="ref-thali__grid">
        {/* Left: Bold Stacked Heading */}
        <div className="ref-thali__left">
          <h2 className="ref-thali__title">
            FILL YOUR
            <br />
            <span>PLATE</span>
          </h2>
          <p className="ref-thali__hint">
            Tap items below to drop them on the banana leaf. 3+ items unlock 10% combo off.
          </p>
          <div className="ref-thali__modes">
            <button
              type="button"
              className={`thali-mode-btn ${previewMode === 'interactive' ? 'is-active' : ''}`}
              onClick={() => setPreviewMode('interactive')}
            >
              BUILD
            </button>
            <button
              type="button"
              className={`thali-mode-btn ${previewMode === 'video' ? 'is-active' : ''}`}
              onClick={() => setPreviewMode('video')}
            >
              PLAY CLIP
            </button>
          </div>
        </div>

        {/* Center: Round Stainless Steel Thali + Fresh Banana Leaf */}
        <div className="ref-thali__center">
          <div className="thali-plate">
            <div className="thali-leaf-surface">
              {previewMode === 'video' ? (
                <video
                  ref={thaliVideoRef}
                  src="/videos/banana-leaf.mp4"
                  poster="/images/thali-leaf-clean.png"
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="thali-video"
                />
              ) : (
                <>
                  <img
                    src="/images/thali-leaf-clean.png"
                    alt="Round stainless steel thali with fresh green banana leaf"
                    className="thali-leaf-img"
                  />

                  {selectedItems.length === 0 && (
                    <div className="thali-empty-hint">
                      TAP ITEMS BELOW
                      <br />
                      TO FILL YOUR LEAF
                    </div>
                  )}

                  {selectedItems.map((item) => {
                    const useFallback = Boolean(imgFallbacks[item.id])
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className="thali-placed-item"
                        onClick={() => toggleItem(item.id)}
                        title={`Remove ${item.name}`}
                        style={{
                          left: `${item.x}%`,
                          top: `${item.y}%`,
                          width: `${item.size}%`,
                          zIndex: item.zIndex,
                        }}
                      >
                        {item.isTransparentCutout && !useFallback ? (
                          <img
                            src={item.imageSrc}
                            alt={item.name}
                            className="thali-transparent-cutout"
                            style={{ transform: `rotate(${item.rotate}deg)` }}
                            onError={() =>
                              setImgFallbacks((prev) => ({
                                ...prev,
                                [item.id]: true,
                              }))
                            }
                          />
                        ) : (
                          <div
                            className="thali-cutout-badge"
                            style={{ transform: `rotate(${item.rotate}deg)` }}
                          >
                            <img
                              src={useFallback ? item.fallbackSrc : item.imageSrc}
                              alt={item.name}
                              onError={() =>
                                setImgFallbacks((prev) => ({
                                  ...prev,
                                  [item.id]: true,
                                }))
                              }
                            />
                          </div>
                        )}
                      </button>
                    )
                  })}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right: Clean Reference Live Total (no heavy dark card!) */}
        <aside className="ref-thali__right" aria-live="polite">
          <div className="ref-thali__count">
            {totalCount === 0 ? 'Nothing on the leaf yet.' : `${totalCount} items · 10% combo`}
          </div>
          <div className="ref-thali__price-row">
            <span className="ref-thali__price">{formatINR(total)}</span>
            {hasComboDiscount && (
              <span className="ref-thali__strike">{formatINR(subtotal)}</span>
            )}
          </div>
          <button
            type="button"
            className="ref-thali__order-btn"
            onClick={handleAddPlate}
            disabled={selectedItems.length === 0}
          >
            ORDER THIS PLATE
          </button>
        </aside>
      </div>

      {/* Bottom Food Tray Strip — Clean 6-item horizontal row */}
      <div className="ref-tray" role="group" aria-label="Choose dishes for your thali">
        {THALI_ITEMS.map((item) => {
          const isSelected = selectedIds.includes(item.id)
          const useFallback = Boolean(imgFallbacks[item.id])
          return (
            <button
              key={item.id}
              type="button"
              className={`ref-tray-item ${isSelected ? 'is-selected' : ''}`}
              onClick={() => toggleItem(item.id)}
            >
              {isSelected && (
                <span className="ref-tray-check" aria-hidden="true">
                  <Check size={11} strokeWidth={3} />
                </span>
              )}
              <div className="ref-tray-thumb">
                <img
                  src={useFallback ? item.fallbackSrc : item.imageSrc}
                  alt={item.name}
                  className={item.isTransparentCutout && !useFallback ? '' : 'is-cover'}
                  onError={() =>
                    setImgFallbacks((prev) => ({
                      ...prev,
                      [item.id]: true,
                    }))
                  }
                />
              </div>
              <span className="ref-tray-label">{item.shortName}</span>
              <span className="ref-tray-price">{formatINR(item.price)}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
