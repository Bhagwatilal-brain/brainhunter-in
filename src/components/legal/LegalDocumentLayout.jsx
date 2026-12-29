import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, ChevronDown, FileText } from 'lucide-react'
import { parseLegalDocument } from '../../data/legal/parseLegalDocument.js'
import '../../pages/legalPages.css'

const INLINE_TOKEN_RE = /(\*\*[^*]+\*\*|https?:\/\/[^\s)>,;]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g

function renderInline(text) {
  if (!text) return null
  const parts = String(text).split(INLINE_TOKEN_RE)
  return parts.map((part, idx) => {
    if (!part) return null
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>
    }
    if (/^https?:\/\//i.test(part)) {
      const cleaned = part.replace(/[.,;)]+$/, '')
      const trailing = part.slice(cleaned.length)
      return (
        <span key={idx}>
          <a
            href={cleaned}
            target="_blank"
            rel="noopener noreferrer"
            className="bh-legal-link"
          >
            {cleaned}
          </a>
          {trailing}
        </span>
      )
    }
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return (
        <a key={idx} href={`mailto:${part}`} className="bh-legal-link">
          {part}
        </a>
      )
    }
    return part
  })
}

export default function LegalDocumentLayout({
  title,
  breadcrumbLabel,
  markdown,
  tocLevels = [2],
  defaultTocTitle = 'Overview',
  siblingLink,
}) {
  const { blocks, toc } = useMemo(
    () => parseLegalDocument(markdown, { tocLevels, defaultTocTitle }),
    [markdown, tocLevels, defaultTocTitle]
  )

  const [activeId, setActiveId] = useState(() => (toc[0] ? toc[0].id : ''))
  const [mobileTocOpen, setMobileTocOpen] = useState(false)
  const [showBackTop, setShowBackTop] = useState(false)
  const articleRef = useRef(null)
  const tocNavRef = useRef(null)

  const scrollToOffset = (targetTop) => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (typeof window !== 'undefined' && window.__bhLenis && !reduced) {
      window.__bhLenis.scrollTo(targetTop)
    } else if (typeof window !== 'undefined') {
      window.scrollTo({
        top: targetTop,
        behavior: reduced ? 'auto' : 'smooth',
      })
    }
  }

  const handleBackToTop = () => {
    scrollToOffset(0)
  }

  const handleTocClick = (e, id) => {
    e.preventDefault()
    setActiveId(id)
    setMobileTocOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    const navEl = document.querySelector('header.nav')
    const navHeight = navEl ? navEl.getBoundingClientRect().height : 64
    const top = Math.max(0, window.scrollY + el.getBoundingClientRect().top - navHeight - 24)
    scrollToOffset(top)
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', `#${id}`)
    }
  }

  useEffect(() => {
    if (!toc.length || typeof window === 'undefined') return

    let raf = 0
    const updateActiveFromScroll = () => {
      raf = 0
      const scrollY = window.scrollY
      const footerEl = document.querySelector('footer.footer')
      const nearFooter = footerEl
        ? footerEl.getBoundingClientRect().top < window.innerHeight - 12
        : false
      setShowBackTop(scrollY > 360 && !nearFooter)

      const navEl = document.querySelector('header.nav')
      const offset = (navEl ? navEl.getBoundingClientRect().height : 64) + 56

      let current = toc[0].id
      for (const item of toc) {
        const el = document.getElementById(item.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= offset) {
          current = item.id
        } else {
          break
        }
      }
      setActiveId(current)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateActiveFromScroll)
    }

    updateActiveFromScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [toc])

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return
    const hashId = window.location.hash.slice(1)
    const target = document.getElementById(hashId)
    if (!target) return
    const id = requestAnimationFrame(() => {
      const navEl = document.querySelector('header.nav')
      const navHeight = navEl ? navEl.getBoundingClientRect().height : 64
      const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - navHeight - 24)
      window.scrollTo({ top, behavior: 'auto' })
      setActiveId(hashId)
    })
    return () => cancelAnimationFrame(id)
  }, [toc])

  useEffect(() => {
    const navEl = tocNavRef.current
    if (!navEl || !activeId) return
    const activeLink = navEl.querySelector('.is-active')
    if (!activeLink) return
    const top = activeLink.offsetTop - navEl.offsetTop
    const bottom = top + activeLink.offsetHeight
    if (top < navEl.scrollTop + 12) {
      navEl.scrollTop = Math.max(0, top - 12)
    } else if (bottom > navEl.scrollTop + navEl.clientHeight - 12) {
      navEl.scrollTop = bottom - navEl.clientHeight + 12
    }
  }, [activeId])

  const activeTocItem = toc.find((item) => item.id === activeId) || toc[0]

  return (
    <div className="bh-legal-page">
      <section className="bh-legal-hero">
        <div className="container">
          <nav className="bh-legal-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="bh-legal-crumb-sep" aria-hidden="true">/</span>
            <span aria-current="page">{breadcrumbLabel || title}</span>
          </nav>
          <h1 className="bh-legal-h1">{title}</h1>
        </div>
      </section>

      <section className="bh-legal-sec">
        <div className="container">
          {toc.length > 0 && (
            <div className="bh-legal-mobile-toc">
              <button
                type="button"
                className="bh-legal-mobile-toggle"
                aria-expanded={mobileTocOpen}
                aria-controls="bh-legal-mobile-toc-nav"
                onClick={() => setMobileTocOpen((v) => !v)}
              >
                <span className="bh-legal-mobile-label">
                  <FileText size={16} aria-hidden="true" />
                  <span>
                    <strong>Contents</strong>
                    {activeTocItem ? ` — ${activeTocItem.title}` : ''}
                  </span>
                </span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className={mobileTocOpen ? 'is-open' : ''}
                />
              </button>
              {mobileTocOpen && (
                <nav
                  id="bh-legal-mobile-toc-nav"
                  className="bh-legal-mobile-list"
                  aria-label="Table of contents"
                >
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleTocClick(e, item.id)}
                      className={`bh-legal-toc-link level-${item.level}${activeId === item.id ? ' is-active' : ''}`}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              )}
            </div>
          )}

          <div className="bh-legal-shell">
            {toc.length > 0 && (
              <aside className="bh-legal-aside" aria-label="Table of contents">
                <div className="bh-legal-toc-card">
                  <div className="bh-legal-toc-head">
                    <span>On this page</span>
                    <small>{toc.length} sections</small>
                  </div>
                  <nav ref={tocNavRef} className="bh-legal-toc-nav">
                    {toc.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => handleTocClick(e, item.id)}
                        className={`bh-legal-toc-link level-${item.level}${activeId === item.id ? ' is-active' : ''}`}
                      >
                        {item.title}
                      </a>
                    ))}
                  </nav>
                </div>
              </aside>
            )}

            <article ref={articleRef} className="bh-legal-article">
              {blocks.map((block, idx) => {
                if (block.type === 'anchor') {
                  return <span key={idx} id={block.id} className="bh-legal-anchor" aria-hidden="true" />
                }

                if (block.type === 'separator') {
                  return <hr key={idx} className="bh-legal-sep" />
                }

                if (block.type === 'heading') {
                  const Tag = block.level === 2 ? 'h2' : block.level === 3 ? 'h3' : 'h4'
                  return (
                    <Tag key={idx} id={block.id} className={`bh-legal-h${block.level}`}>
                      {block.text}
                    </Tag>
                  )
                }

                if (block.type === 'paragraph') {
                  return (
                    <p key={idx} className="bh-legal-p">
                      {renderInline(block.text)}
                    </p>
                  )
                }

                if (block.type === 'note') {
                  return (
                    <aside key={idx} className="bh-legal-note">
                      <p className="bh-legal-p">{renderInline(block.text)}</p>
                    </aside>
                  )
                }

                if (block.type === 'bullets') {
                  return (
                    <ul key={idx} className="bh-legal-bullets">
                      {block.items.map((itemLines, liIdx) => (
                        <li key={liIdx}>
                          {itemLines.map((line, lineIdx) => (
                            <span
                              key={lineIdx}
                              className={lineIdx > 0 ? 'bh-legal-subline' : undefined}
                            >
                              {renderInline(line)}
                            </span>
                          ))}
                        </li>
                      ))}
                    </ul>
                  )
                }

                if (block.type === 'clauses') {
                  return (
                    <div key={idx} role="list" className="bh-legal-clauses">
                      {block.items.map((item, cIdx) => (
                        <div
                          key={cIdx}
                          role="listitem"
                          className={`bh-clause-item indent-${Math.min(item.indent, 2)}`}
                        >
                          <span className="bh-clause-marker">{item.marker} </span>
                          <div className="bh-clause-body">
                            <span>{renderInline(item.text)}</span>
                            {item.extra.map((line, eIdx) => (
                              <p key={eIdx} className="bh-clause-extra">
                                {renderInline(line)}
                              </p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                }

                return null
              })}

              <div className="bh-legal-doc-foot">
                <button
                  type="button"
                  className="bh-legal-inline-top"
                  onClick={handleBackToTop}
                >
                  <ArrowUp size={16} aria-hidden="true" />
                  <span>Back to Top</span>
                </button>
                <div className="bh-legal-doc-links">
                  {siblingLink && (
                    <Link to={siblingLink.to} className="bh-legal-link">
                      {siblingLink.label}
                    </Link>
                  )}
                  <Link to="/contact" className="bh-legal-link">
                    Contact Us
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <button
        type="button"
        className={`bh-legal-btt${showBackTop ? ' is-visible' : ''}`}
        onClick={handleBackToTop}
        aria-label="Back to top"
      >
        <ArrowUp size={18} aria-hidden="true" />
        <span>Back to Top</span>
      </button>
    </div>
  )
}
