import React, { useState } from 'react'
import { CartItem, calculateComboTotals, formatINR } from '../data/menu'

interface CheckoutSectionProps {
  cart: CartItem[]
  onUpdateQty: (id: string, delta: number) => void
  onResetOrder: () => void
}

export const CheckoutSection: React.FC<CheckoutSectionProps> = ({
  cart,
  onUpdateQty,
  onResetOrder,
}) => {
  const [fulfillment, setFulfillment] = useState<'pickup' | 'deliver'>('pickup')
  const [submitted, setSubmitted] = useState(false)

  const { subtotal, hasComboDiscount, discount, total } = calculateComboTotals(cart)
  const deliveryFee = fulfillment === 'deliver' && cart.length > 0 ? 40 : 0
  const grandTotal = total + deliveryFee

  const handleSubmit = () => {
    if (cart.length === 0) return
    setSubmitted(true)
  }

  const handleNewOrder = () => {
    setSubmitted(false)
    onResetOrder()
  }

  return (
    <section id="your-order" className="ref-checkout">
      <div className="ref-doodle-overlay" aria-hidden="true" />

      <div className="ref-checkout__grid">
        {/* Left: Giant Yellow YOUR ORDER (or ON ITS WAY!) behind the hand & plate */}
        <div className="ref-checkout__left">
          <h2 className="ref-checkout__giant" aria-hidden="true">
            {submitted ? (
              <>
                ON ITS
                <br />
                WAY
              </>
            ) : (
              <>
                YOUR
                <br />
                ORDER
              </>
            )}
          </h2>

          <div className="ref-checkout__cutout-wrap">
            {submitted ? (
              <img
                src="/images/cloche-cutout.png"
                alt="Hand holding white plate with silver cloche closed"
                className="ref-checkout__cutout"
              />
            ) : (
              <img
                src="/images/platter-cutout.png"
                alt="Hand holding up white plate stacked with mixed feast platter"
                className="ref-checkout__cutout"
              />
            )}
          </div>
        </div>

        {/* Right: White Thermal Receipt with serrated edges */}
        <div className="receipt-wrapper">
          <div className="receipt">
            {!submitted ? (
              <>
                <div className="receipt__header">
                  <div className="receipt__brand">YOUR ORDER</div>
                  <div className="receipt__meta">JAMA · HOT KITCHEN RECEIPT</div>
                </div>

                <div className="receipt__items">
                  {cart.length === 0 ? (
                    <div className="receipt__empty">
                      NO ITEMS YET. ADD FROM HERO OR THALI.
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.id} className="receipt__row">
                        <span className="receipt__item-name">{item.name}</span>
                        <span className="receipt__qty">
                          <button
                            type="button"
                            className="receipt__qty-btn"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            −
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            className="receipt__qty-btn"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            +
                          </button>
                        </span>
                        <span className="receipt__line-price">
                          {formatINR(item.price * item.qty)}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                <div className="receipt__toggle" role="group" aria-label="Fulfillment mode">
                  <button
                    type="button"
                    className={`receipt__toggle-btn ${fulfillment === 'pickup' ? 'is-active' : ''}`}
                    onClick={() => setFulfillment('pickup')}
                  >
                    PICK IT UP
                  </button>
                  <button
                    type="button"
                    className={`receipt__toggle-btn ${fulfillment === 'deliver' ? 'is-active' : ''}`}
                    onClick={() => setFulfillment('deliver')}
                  >
                    DELIVER
                  </button>
                </div>

                <div className="receipt__totals">
                  <div className="receipt__total-line">
                    <span>SUBTOTAL</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  {hasComboDiscount && (
                    <div className="receipt__total-line receipt__total-line--discount">
                      <span>COMBO (10%)</span>
                      <span>−{formatINR(discount)}</span>
                    </div>
                  )}
                  <div className="receipt__total-line receipt__total-line--grand">
                    <span>TOTAL</span>
                    <span>{formatINR(grandTotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="receipt__submit"
                  onClick={handleSubmit}
                  disabled={cart.length === 0}
                >
                  SEND TO THE KITCHEN
                </button>
              </>
            ) : (
              <div className="receipt-confirmed" aria-live="polite">
                <div className="receipt-confirmed__ticket">NO. 444</div>
                <p className="receipt-confirmed__desc">
                  THANK YOU. THE LID IS ON AND YOUR PLATE IS ON ITS WAY.
                </p>
                <div className="receipt-confirmed__paid">
                  <span>{fulfillment === 'deliver' ? 'DELIVERY' : 'PICKUP'}</span>
                  <span>{formatINR(grandTotal)}</span>
                </div>
                <button
                  type="button"
                  className="receipt__submit"
                  onClick={handleNewOrder}
                >
                  ORDER SOMETHING ELSE
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
