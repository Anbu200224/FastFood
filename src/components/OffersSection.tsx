import React, { useState } from 'react'
import { Check } from 'lucide-react'
import { OFFER_CARDS, OfferCard, formatINR } from '../data/menu'

interface OffersSectionProps {
  onTakeOffer: (offer: OfferCard) => void
}

export const OffersSection: React.FC<OffersSectionProps> = ({ onTakeOffer }) => {
  const [claimedId, setClaimedId] = useState<string | null>(null)

  const handleClaim = (offer: OfferCard) => {
    onTakeOffer(offer)
    setClaimedId(offer.id)
    window.setTimeout(() => setClaimedId(null), 1100)
  }

  return (
    <section id="offers" className="ref-offers">
      {OFFER_CARDS.map((offer) => (
        <article
          key={offer.id}
          className="ref-offer-card"
          style={{ backgroundColor: offer.bg, color: offer.textColor }}
        >
          <div className="ref-offer-card__copy">
            <div className="ref-offer-card__kicker">{offer.kicker}</div>
            <h3 className="ref-offer-card__title">{offer.title}</h3>
            <p className="ref-offer-card__desc">{offer.desc}</p>
            <button
              type="button"
              className="ref-offer-card__btn"
              style={{ backgroundColor: offer.ctaBg, color: offer.ctaColor }}
              onClick={() => handleClaim(offer)}
            >
              {claimedId === offer.id ? (
                <>
                  <Check size={14} strokeWidth={3} /> ADDED ({formatINR(offer.price)})
                </>
              ) : (
                'TAKE THIS OFFER'
              )}
            </button>
          </div>

          <div className="ref-offer-card__media">
            <img src={offer.imageSrc} alt={offer.title} />
          </div>
        </article>
      ))}
    </section>
  )
}
