import React, { useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { SKEWER_PIECES, SkewerPiece, formatINR } from '../data/menu'

interface SkewerBuilderSectionProps {
  onAddItem: (item: { id: string; name: string; price: number }) => void
}

const DEFAULT_SKEWER: SkewerPiece[] = [
  SKEWER_PIECES[0],
  SKEWER_PIECES[2],
  SKEWER_PIECES[1],
  SKEWER_PIECES[3],
]

export const SkewerBuilderSection: React.FC<SkewerBuilderSectionProps> = ({
  onAddItem,
}) => {
  const [skewer, setSkewer] = useState<SkewerPiece[]>(DEFAULT_SKEWER)
  const [added, setAdded] = useState(false)

  const addPiece = (piece: SkewerPiece) => {
    if (skewer.length >= 7) return
    setSkewer((prev) => [...prev, piece])
  }

  const removePiece = (idx: number) => {
    setSkewer((prev) => prev.filter((_, i) => i !== idx))
  }

  const totalPrice = Math.max(99, skewer.reduce((sum, p) => sum + p.price, 0))

  const handleOrderSkewer = () => {
    if (skewer.length === 0) return
    onAddItem({
      id: `custom-skewer-${skewer.length}`,
      name: `Custom Skewer (${skewer.length} bites)`,
      price: totalPrice,
    })
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1200)
  }

  return (
    <section id="thread-your-own" className="ref-skewer">
      <div className="ref-skewer__embers" aria-hidden="true" />

      <div className="ref-skewer__inner">
        <div className="ref-skewer__head">
          <h2 className="ref-skewer__title">
            THREAD
            <br />
            <span>YOUR OWN</span>
          </h2>
          <p className="ref-skewer__hint">
            Tap a bite below to slide it onto the hot iron skewer. Tap any bite on the skewer to pull it off.
          </p>
        </div>

        {/* Steel Horizontal Skewer Bar */}
        <div className="ref-skewer__rod-wrap">
          <div className="ref-skewer__rod" aria-hidden="true" />
          <div className="ref-skewer__handle" aria-hidden="true" />
          <div className="ref-skewer__pieces">
            {skewer.length === 0 && (
              <span className="ref-skewer__empty">TAP BELOW TO LOAD THE SKEWER</span>
            )}
            {skewer.map((piece, idx) => (
              <button
                key={`${piece.id}-${idx}`}
                type="button"
                className={`ref-skewer__piece is-${piece.shape}`}
                style={{ backgroundColor: piece.color }}
                onClick={() => removePiece(idx)}
                title={`Remove ${piece.label}`}
              >
                <span>{piece.label.slice(0, 3)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Tray + Price Starburst + Add Button */}
        <div className="ref-skewer__controls">
          <div className="ref-skewer__tray">
            {SKEWER_PIECES.map((piece) => (
              <button
                key={piece.id}
                type="button"
                className="ref-skewer__chip"
                onClick={() => addPiece(piece)}
                disabled={skewer.length >= 7}
              >
                <span
                  className="ref-skewer__dot"
                  style={{ backgroundColor: piece.color }}
                />
                <span className="ref-skewer__chip-name">{piece.label}</span>
                <span className="ref-skewer__chip-price">+{formatINR(piece.price)}</span>
              </button>
            ))}
          </div>

          <div className="ref-skewer__actions">
            <button
              type="button"
              className="ref-skewer__reset"
              onClick={() => setSkewer([])}
              aria-label="Clear skewer"
            >
              <RotateCcw size={15} />
            </button>
            <div className="ref-starburst ref-starburst--sm">{formatINR(totalPrice)}</div>
            <button
              type="button"
              className="ref-skewer__add"
              onClick={handleOrderSkewer}
              disabled={skewer.length === 0}
            >
              {added ? (
                <>
                  <Check size={14} strokeWidth={3} /> ADDED
                </>
              ) : (
                'TAKE THIS SKEWER'
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
