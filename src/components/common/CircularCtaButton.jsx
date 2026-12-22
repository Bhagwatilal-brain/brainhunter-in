import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const SIZE_ICON_MAP = {
  nav: 15,
  md: 16,
  lg: 17,
}

export default function CircularCtaButton({
  to,
  href,
  children,
  className = '',
  size = 'md',
  onClick,
  target = '_blank',
  rel = 'noopener noreferrer',
  ...rest
}) {
  const iconSize = SIZE_ICON_MAP[size] ?? 16
  const cls = ['bh-cta-expand', size !== 'md' ? `bh-cta-${size}` : '', className]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span className="bh-cta-layer bh-cta-base">
        <span className="bh-cta-text">{children}</span>
        <span className="bh-cta-circle-spacer" aria-hidden="true" />
      </span>

      <span className="bh-cta-layer bh-cta-fill" aria-hidden="true">
        <span className="bh-cta-text">{children}</span>
        <span className="bh-cta-circle-spacer" />
      </span>

      <span className="bh-cta-arrow" aria-hidden="true">
        <ArrowUpRight size={iconSize} strokeWidth={2.25} />
      </span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={cls} onClick={onClick} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={cls} onClick={onClick} {...rest}>
      {content}
    </button>
  )
}
