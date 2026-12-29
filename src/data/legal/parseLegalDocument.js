function slugify(text, seen) {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section'
  const count = seen.get(base) || 0
  seen.set(base, count + 1)
  return count === 0 ? base : `${base}-${count + 1}`
}

/**
 * Parses our structured Markdown legal documents into SSR-safe blocks and a
 * Table of Contents list without any raw HTML injection.
 *
 * Supported syntax:
 * - Headings: `## Title`, `### Title`, `#### Title`
 * - Unordered lists: `- item` (with two-space indented continuation lines rendered as sub-lines)
 * - Numbered / sub-clause items:
 *     `1. ...`, `6.a ...`, `2A. ...` (top-level ordered clause)
 *     `  i. ...`, `  a. ...`, `  1. ...` (2-space indented nested sub-clause)
 *     `    a. ...` (4-space indented level-2 sub-clause)
 *     Plus top-level lettered clauses (`a. ...` .. `x. ...`) when written with `^a\. ` / `^[a-z]\. ?`
 * - Paragraphs (consecutive non-blank lines)
 * - Notes (`> ...`)
 */
export function parseLegalDocument(markdown, { tocLevels = [2], defaultTocTitle = 'Overview' } = {}) {
  const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  const toc = []
  const seenIds = new Map()

  let i = 0

  const isHeading = (line) => /^#{2,4}\s+/.test(line)
  const isSeparator = (line) => /^---+$/.test(line)
  const isBullet = (line) => /^-\s+/.test(line)
  const isQuote = (line) => /^>\s+/.test(line)
  const matchClause = (line) => {
    // Capture leading spaces (0, 2, 4) + marker such as `1.`, `6.a`, `2A.`, `i.`, `ii.`, `a.`
    const m = line.match(/^( {0,6})((?:\d+\.[a-zA-Z]|\d+[a-zA-Z]?\.|[ivx]+\.|[a-z]\.))\s+(.*)$/)
    if (!m) return null
    const indent = Math.floor(m[1].length / 2)
    return { indent, marker: m[2], text: m[3] }
  }

  let hasIntroSection = false

  while (i < lines.length) {
    const raw = lines[i]
    const trimmed = raw.trim()

    if (!trimmed) {
      i++
      continue
    }

    if (isSeparator(trimmed)) {
      blocks.push({ type: 'separator' })
      i++
      continue
    }

    // Heading
    const hm = trimmed.match(/^(#{2,4})\s+(.*)$/)
    if (hm) {
      const level = hm[1].length
      const text = hm[2].trim()
      const tocLabelMatch = text.match(/^(.*?)\s*\{toc:\s*([^}]+)\}\s*$/)
      const cleanText = tocLabelMatch ? tocLabelMatch[1].trim() : text
      const tocLabel = tocLabelMatch ? tocLabelMatch[2].trim() : cleanText
      const id = slugify(cleanText, seenIds)
      blocks.push({ type: 'heading', level, id, text: cleanText })
      if (tocLevels.includes(level)) {
        toc.push({ id, title: tocLabel, level })
      }
      i++
      continue
    }

    // Ensure leading intro copy before first heading is reachable via Overview anchor if desired
    if (!hasIntroSection && blocks.length === 0 && defaultTocTitle) {
      hasIntroSection = true
      const id = slugify(defaultTocTitle, seenIds)
      blocks.push({ type: 'anchor', id })
      toc.push({ id, title: defaultTocTitle, level: 2 })
    }

    // Blockquote / Note
    if (isQuote(trimmed)) {
      const quoteLines = []
      while (i < lines.length && isQuote(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s+/, ''))
        i++
      }
      blocks.push({ type: 'note', text: quoteLines.join(' ') })
      continue
    }

    // Bullet list
    if (isBullet(trimmed)) {
      const items = []
      while (i < lines.length) {
        const cur = lines[i]
        if (isBullet(cur.trim())) {
          const itemLines = [cur.trim().replace(/^-\s+/, '')]
          i++
          while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !isBullet(lines[i].trim()) && !matchClause(lines[i])) {
            itemLines.push(lines[i].trim())
            i++
          }
          items.push(itemLines)
        } else {
          break
        }
      }
      blocks.push({ type: 'bullets', items })
      continue
    }

    // Numbered / lettered / roman clause list
    const firstClause = matchClause(raw)
    if (firstClause && (firstClause.indent > 0 || /^\d+[a-zA-Z]?\./.test(firstClause.marker) || /^[a-z]\.$/.test(firstClause.marker))) {
      const items = []
      while (i < lines.length) {
        const line = lines[i]
        if (!line.trim()) {
          // Allow single blank line inside a clause list only if the next non-blank line continues the same list
          let j = i + 1
          while (j < lines.length && !lines[j].trim()) j++
          if (j < lines.length && matchClause(lines[j])) {
            i = j
            continue
          }
          break
        }
        const cm = matchClause(line)
        if (!cm) break
        const extraParagraphs = []
        i++
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !matchClause(lines[i]) && !isBullet(lines[i].trim())) {
          extraParagraphs.push(lines[i].trim())
          i++
        }
        items.push({
          indent: cm.indent,
          marker: cm.marker,
          text: cm.text,
          extra: extraParagraphs,
        })
      }
      blocks.push({ type: 'clauses', items })
      continue
    }

    // Paragraph (join wrapped continuation lines until blank line, heading, list, or quote)
    const paraLines = []
    while (i < lines.length) {
      const cur = lines[i]
      const t = cur.trim()
      if (!t || isHeading(t) || isSeparator(t) || isBullet(t) || isQuote(t)) break
      const cm = matchClause(cur)
      if (cm && (cm.indent > 0 || /^\d+[a-zA-Z]?\./.test(cm.marker) || /^[a-z]\.$/.test(cm.marker))) break
      paraLines.push(t)
      i++
    }
    if (paraLines.length) {
      blocks.push({ type: 'paragraph', text: paraLines.join(' ') })
    }
  }

  return { blocks, toc }
}
