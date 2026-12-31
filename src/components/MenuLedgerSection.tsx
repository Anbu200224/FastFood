import React, { useState } from 'react'
import { Plus, Check } from 'lucide-react'
import { MENU_LEDGER, formatINR } from '../data/menu'

interface MenuLedgerSectionProps {
  onAddItem: (item: { id: string; name: string; price: number }) => void
}

export const MenuLedgerSection: React.FC<MenuLedgerSectionProps> = ({ onAddItem }) => {
  const [recentId, setRecentId] = useState<string | null>(null)

  const handleAdd = (id: string, name: string, price: number) => {
    onAddItem({ id, name, price })
    setRecentId(id)
    window.setTimeout(() => setRecentId(null), 900)
  }

  return (
    <section id="menu-ledger" className="ref-ledger">
      <div className="ref-ledger__inner">
        {MENU_LEDGER.map((group) => (
          <div key={group.id} className="ref-ledger__group">
            <div className="ref-ledger__header">
              <h2 className="ref-ledger__heading">{group.heading}</h2>
              <p className="ref-ledger__sub">{group.subtitle}</p>
            </div>

            <div className="ref-ledger__grid">
              {group.items.map((item) => (
                <div key={item.id} className="ref-ledger__card">
                  {item.imageSrc && (
                    <div className="ref-ledger__thumb">
                      <img src={item.imageSrc} alt={item.name} />
                    </div>
                  )}
                  <div className="ref-ledger__body">
                    <div className="ref-ledger__row">
                      <span className="ref-ledger__name">{item.name}</span>
                      <span className="ref-ledger__price">{formatINR(item.price)}</span>
                    </div>
                    <p className="ref-ledger__desc">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    className="ref-ledger__add"
                    onClick={() => handleAdd(item.id, item.name, item.price)}
                    aria-label={`Add ${item.name}`}
                  >
                    {recentId === item.id ? <Check size={14} strokeWidth={3} /> : <Plus size={14} strokeWidth={3} />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
