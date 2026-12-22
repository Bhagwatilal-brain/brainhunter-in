import { HERO_BENTO_CARDS } from './bhAppData.js'

const CARD_MAP = Object.fromEntries(HERO_BENTO_CARDS.map((c) => [c.id, c]))

function BentoCardContent({ card }) {
  if (card.id === 'dream-job') {
    return (
      <article className="bento-card bh-card-dream">
        {/* Subtle concentric arcs + 4-point warm gold spark */}
        <svg className="bh-card-arcs is-br" viewBox="0 0 220 220" fill="none" aria-hidden="true">
          <circle cx="170" cy="185" r="78" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" />
          <circle cx="170" cy="185" r="112" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
          <circle cx="170" cy="185" r="146" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
        </svg>
        <svg className="bh-card-spark" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M18 2L21.8 14.2L34 18L21.8 21.8L18 34L14.2 21.8L2 18L14.2 14.2L18 2Z"
            fill="#FFAB40"
          />
        </svg>

        <div className="bh-dream-copy">
          <span className="bh-dream-pill">{card.pill}</span>
          <h3 className="bh-dream-h3">
            <span>Find Your</span>
            <em>Dream</em>
            <span>
              Job<b>.</b>
            </span>
          </h3>
          <svg className="bh-dream-swoosh" viewBox="0 0 180 14" fill="none" aria-hidden="true">
            <path d="M3 10C48 3 118 2 176 8" stroke="#F5820B" strokeWidth="4.2" strokeLinecap="round" />
          </svg>
        </div>

        <div className="bh-dream-art">
          <img
            src={card.icon}
            alt={card.iconAlt}
            width={680}
            height={621}
            loading="eager"
            decoding="async"
          />
        </div>
      </article>
    )
  }

  if (card.id === 'verified-jobs') {
    return (
      <article className="bento-card bh-card-vjobs">
        <div className="bh-vjobs-art">
          <img
            src={card.icon}
            alt={card.iconAlt}
            width={680}
            height={546}
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="bh-vjobs-copy">
          <h3 className="bh-vjobs-h3">
            {card.titleLead} <em>{card.titleAccent}</em>
          </h3>
          <p className="bh-vjobs-p">{card.desc}</p>
        </div>
      </article>
    )
  }

  if (card.id === 'ai-matching') {
    return (
      <article className="bento-card bh-card-ai">
        <div className="bh-ai-art">
          <img
            src={card.icon}
            alt={card.iconAlt}
            width={680}
            height={648}
            loading="eager"
            decoding="async"
          />
        </div>
        <h3 className="bh-ai-title">
          <span>{card.titleLine1}</span>
          <span>{card.titleLine2}</span>
        </h3>
      </article>
    )
  }

  if (card.id === 'verified-talent') {
    return (
      <article className="bento-card bh-card-vtalent">
        <div className="bh-vtalent-left">
          <span className="bh-vtalent-pill">{card.pill}</span>
          <h3 className="bh-vtalent-h3">
            <span>{card.titleLine1}</span>
            <em>{card.titleLine2}</em>
          </h3>
        </div>
        <div className="bh-vtalent-art">
          <img
            src={card.icon}
            alt={card.iconAlt}
            width={650}
            height={680}
            loading="eager"
            decoding="async"
          />
        </div>
      </article>
    )
  }

  return (
    <article className="bento-card bh-card-career">
      <svg className="bh-card-arcs is-tr" viewBox="0 0 180 180" fill="none" aria-hidden="true">
        <circle cx="155" cy="25" r="56" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" />
        <circle cx="155" cy="25" r="88" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
        <circle cx="155" cy="25" r="120" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />
      </svg>
      <svg className="bh-card-arcs is-bl" viewBox="0 0 160 160" fill="none" aria-hidden="true">
        <circle cx="20" cy="145" r="52" stroke="rgba(255,255,255,0.09)" strokeWidth="1.5" />
        <circle cx="20" cy="145" r="82" stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" />
        <circle cx="20" cy="145" r="112" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />
      </svg>
      <span className="bh-career-orb" aria-hidden="true" />

      <h3 className="bh-career-title">
        <span>Build Your</span>
        <em>Career,</em>
        <span>Your Way.</span>
      </h3>

      <div className="bh-career-art">
        <img
          src={card.icon}
          alt={card.iconAlt}
          width={680}
          height={624}
          loading="eager"
          decoding="async"
        />
      </div>
    </article>
  )
}

export function HeroBentoDesktop({
  registerSlotRef,
  registerMotionRef,
  phoneSlotRef,
  phoneMotionRef,
  children,
}) {
  const renderCard = (id) => {
    const card = CARD_MAP[id]
    return (
      <div
        key={id}
        ref={(el) => registerSlotRef?.(id, el)}
        className={`bento-slot bh-slot-${card.slot}`}
      >
        <div
          ref={(el) => registerMotionRef(id, el)}
          className="bento-card-motion"
        >
          <BentoCardContent card={card} />
        </div>
      </div>
    )
  }

  return (
    <div className="bento-grid" aria-label="Brainhunter App Key Highlights">
      <div className="bento-left">
        {renderCard('dream-job')}
        <div className="bento-left-bottom">
          {renderCard('verified-jobs')}
          {renderCard('ai-matching')}
        </div>
      </div>

      <div ref={phoneSlotRef} className="bento-phone">
        <div ref={phoneMotionRef} className="bento-phone-motion">
          {children}
        </div>
      </div>

      <div className="bento-right">
        {renderCard('verified-talent')}
        {renderCard('build-career')}
      </div>
    </div>
  )
}

export function HeroBentoFlow({ registerFlowRef }) {
  return (
    <section className="bh-bento-flow-sec" aria-label="Brainhunter App Key Highlights">
      <div className="container">
        <div className="bh-bento-flow-grid">
          {HERO_BENTO_CARDS.map((card, idx) => (
            <div
              key={card.id}
              ref={(el) => registerFlowRef(card.id, el, idx)}
              className={`bh-bento-flow-item is-flow-${card.id}`}
            >
              <BentoCardContent card={card} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
