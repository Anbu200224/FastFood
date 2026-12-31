import React from 'react'
import { SilverClocheSvg } from './SilverClocheSvg'

export const StillHungrySection: React.FC = () => {
  return (
    <>
      {/* STILL HUNGRY — Giant Yellow Text Behind Closed Silver Cloche */}
      <section id="still-hungry" className="ref-still">
        <div className="ref-doodle-overlay" aria-hidden="true" />

        <div className="ref-still__giant" aria-hidden="true">
          STILL
          <br />
          HUNGRY
        </div>

        <a href="#hero" className="ref-still__cutout-wrap" aria-label="Back to top menu">
          <img
            src="/images/cloche-cutout.png"
            alt="Hand holding white plate with silver cloche closed"
            className="ref-still__cutout"
          />
        </a>
      </section>

      {/* COME HUNGRY — Yellow Footer with 3 Silver Cloches in a Row */}
      <footer id="come-hungry" className="ref-footer">
        <div className="ref-footer__inner">
          <h2 className="ref-footer__title">
            COME
            <br />
            HUNGRY
          </h2>

          <div className="ref-footer__cloches">
            <div className="ref-footer__cloche-item">
              <div className="mini-cloche-stage" aria-hidden="true">
                <SilverClocheSvg className="mini-cloche-dome" idPrefix="footer-hours" />
                <div className="mini-cloche-plate" />
              </div>
              <div className="ref-footer__label">12 NOON TO 1 AT NIGHT</div>
            </div>

            <div className="ref-footer__cloche-item">
              <div className="mini-cloche-stage" aria-hidden="true">
                <SilverClocheSvg className="mini-cloche-dome" idPrefix="footer-phone" />
                <div className="mini-cloche-plate" />
              </div>
              <div className="ref-footer__label">+91 00000 00000</div>
            </div>

            <div className="ref-footer__cloche-item">
              <div className="mini-cloche-stage" aria-hidden="true">
                <SilverClocheSvg className="mini-cloche-dome" idPrefix="footer-address" />
                <div className="mini-cloche-plate" />
              </div>
              <div className="ref-footer__label">YOUR STREET 1</div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
