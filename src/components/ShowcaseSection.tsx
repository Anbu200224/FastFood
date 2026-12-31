import React, { useState } from 'react'
import { Check } from 'lucide-react'
import { SHOWCASE_CATEGORIES, formatINR } from '../data/menu'

interface ShowcaseSectionProps {
  onAddItem: (item: { id: string; name: string; price: number }) => void
}

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({ onAddItem }) => {
  const [activeIdx, setActiveIdx] = useState(0)
  const [addedId, setAddedId] = useState<string | null>(null)
  const current = SHOWCASE_CATEGORIES[activeIdx]

  const handleAdd = () => {
    onAddItem({
      id: `showcase-${current.id}`,
      name: current.dishTitle,
      price: current.price,
    })
    setAddedId(current.id)
    window.setTimeout(() => setAddedId(null), 1000)
  }

  return (
    <section
      id="showcase"
      className="ref-showcase"
      style={{ backgroundColor: current.bg, color: current.textColor }}
    >
      <div className="ref-doodle-overlay" aria-hidden="true" />

      {/* Giant Background Word: FRIED / GRILLED / STEAMED */}
      <div key={current.id} className="ref-showcase__giant" aria-hidden="true">
        {current.word}
      </div>

      {/* Centered Dish Cutout */}
      <div className="ref-showcase__stage">
        <img
          key={`img-${current.id}`}
          src={current.imageSrc}
          alt={current.dishTitle}
          className="ref-showcase__img"
        />
      </div>

      {/* Bottom Meta + Tabs + Starburst Price */}
      <div className="ref-showcase__bottom">
        <div className="ref-showcase__info">
          <div className="ref-showcase__label">{current.dishTitle}</div>
          <p className="ref-showcase__desc">{current.desc}</p>
        </div>

        <div className="ref-showcase__tabs" role="tablist" aria-label="Cooking styles">
          {SHOWCASE_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={`ref-showcase__tab ${idx === activeIdx ? 'is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              {cat.word}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="ref-showcase__price-btn"
          onClick={handleAdd}
        >
          <span className="ref-starburst ref-starburst--sm">
            {addedId === current.id ? <Check size={18} strokeWidth={3} /> : formatINR(current.price)}
          </span>
        </button>
      </div>
    </section>
  )
}
