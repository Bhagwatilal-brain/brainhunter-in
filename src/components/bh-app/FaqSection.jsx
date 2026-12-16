import { useState } from 'react'
import { Plus } from 'lucide-react'
import { FAQ_ITEMS } from './bhAppData.js'

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(-1)

  return (
    <section className="bh-sec bh-faq-sec" aria-labelledby="bh-faq-heading">
      <div className="container bh-faq-grid">
        <div className="bh-faq-left">
          <h2 id="bh-faq-heading" className="bh-h2">
            Frequently Asked
            <br />
            <em>Questions</em>
          </h2>
        </div>

        <div className="bh-faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx
            const panelId = `bh-faq-panel-${idx}`
            return (
              <div key={item.num} className={`bh-faq-card${isOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="bh-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                >
                  <span className="bh-faq-num">{item.num}</span>
                  <span className="bh-faq-q">{item.q}</span>
                  <span className="bh-faq-plus" aria-hidden="true"><Plus size={18} /></span>
                </button>
                <div id={panelId} className="bh-faq-body" aria-hidden={!isOpen}>
                  <div className="bh-faq-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
