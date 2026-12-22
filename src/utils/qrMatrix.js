// Lightweight ISO/IEC 18004 QR Code matrix generator (Byte mode, ECC-M, Versions 1..6)
// Produces a clean square boolean matrix (true = dark module) with zero external dependencies.

const VERSION_SPECS = [
  // [version, size, totalDataCodewords_M, eccCodewordsPerBlock_M, blocks_M, alignCenters]
  [1, 21, 16, 10, 1, []],
  [2, 25, 28, 16, 1, [6, 18]],
  [3, 29, 44, 26, 1, [6, 22]],
  [4, 33, 64, 18, 2, [6, 26]],
  [5, 37, 86, 24, 2, [6, 30]],
  [6, 41, 108, 16, 4, [6, 34]],
]

const GF_EXP = new Uint8Array(512)
const GF_LOG = new Uint8Array(256)

function initGfTables() {
  let x = 1
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x
    GF_LOG[x] = i
    x <<= 1
    if (x & 0x100) x ^= 0x11d
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255]
}

initGfTables()

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0
  return GF_EXP[GF_LOG[a] + GF_LOG[b]]
}

function rsGeneratorPoly(degree) {
  let poly = [1]
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0)
    const root = GF_EXP[i]
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j]
      next[j + 1] ^= gfMul(poly[j], root)
    }
    poly = next
  }
  return poly
}

function rsRemainder(data, eccCount) {
  const gen = rsGeneratorPoly(eccCount)
  const buf = new Array(data.length + eccCount).fill(0)
  for (let i = 0; i < data.length; i++) buf[i] = data[i]
  for (let i = 0; i < data.length; i++) {
    const factor = buf[i]
    if (factor === 0) continue
    for (let j = 0; j < gen.length; j++) {
      buf[i + j] ^= gfMul(gen[j], factor)
    }
  }
  return buf.slice(data.length)
}

function utf8Bytes(str) {
  if (typeof TextEncoder !== 'undefined') return Array.from(new TextEncoder().encode(str))
  const out = []
  for (let i = 0; i < str.length; i++) out.push(str.charCodeAt(i) & 0xff)
  return out
}

function chooseSpec(byteLen) {
  // Byte mode needs 4 (mode) + 8 (count) = 12 header bits (+ 4 terminator bits) = max data capacity
  for (const spec of VERSION_SPECS) {
    if (byteLen + 2 <= spec[2]) return spec
  }
  throw new Error('QR payload exceeds supported Version 1-6 ECC-M length')
}

function buildCodewords(bytes, totalDataCw, eccPerBlock, numBlocks) {
  const bits = []
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1)
  }

  pushBits(0b0100, 4) // Byte mode
  pushBits(bytes.length, 8)
  for (const b of bytes) pushBits(b, 8)

  const capBits = totalDataCw * 8
  pushBits(0, Math.min(4, capBits - bits.length))
  while (bits.length % 8 !== 0) bits.push(0)

  const padBytes = [0xec, 0x11]
  let padIdx = 0
  while (bits.length < capBits) {
    pushBits(padBytes[padIdx & 1], 8)
    padIdx++
  }

  const dataCw = []
  for (let i = 0; i < totalDataCw; i++) {
    let val = 0
    for (let b = 0; b < 8; b++) val = (val << 1) | bits[i * 8 + b]
    dataCw.push(val)
  }

  // Split into numBlocks equal blocks (all Version 1..6 ECC-M blocks divide evenly!)
  const blockLen = Math.floor(totalDataCw / numBlocks)
  const dataBlocks = []
  const eccBlocks = []
  for (let i = 0; i < numBlocks; i++) {
    const blk = dataCw.slice(i * blockLen, (i + 1) * blockLen)
    dataBlocks.push(blk)
    eccBlocks.push(rsRemainder(blk, eccPerBlock))
  }

  const interleaved = []
  for (let c = 0; c < blockLen; c++) {
    for (let b = 0; b < numBlocks; b++) interleaved.push(dataBlocks[b][c])
  }
  for (let c = 0; c < eccPerBlock; c++) {
    for (let b = 0; b < numBlocks; b++) interleaved.push(eccBlocks[b][c])
  }
  return interleaved
}

function createEmptyGrid(size) {
  return {
    size,
    modules: Array.from({ length: size }, () => new Array(size).fill(false)),
    isFunc: Array.from({ length: size }, () => new Array(size).fill(false)),
  }
}

function setFunc(grid, r, c, val) {
  grid.modules[r][c] = val
  grid.isFunc[r][c] = true
}

function drawFinder(grid, r0, c0) {
  for (let dr = -1; dr <= 7; dr++) {
    for (let dc = -1; dc <= 7; dc++) {
      const r = r0 + dr
      const c = c0 + dc
      if (r < 0 || c < 0 || r >= grid.size || c >= grid.size) continue
      const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6
      const onOuter = dr === 0 || dr === 6 || dc === 0 || dc === 6
      const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4
      setFunc(grid, r, c, inBox && (onOuter || inCore))
    }
  }
}

function drawAlignment(grid, cr, cc) {
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const dist = Math.max(Math.abs(dr), Math.abs(dc))
      setFunc(grid, cr + dr, cc + dc, dist !== 1)
    }
  }
}

function drawFunctionPatterns(grid, alignCenters) {
  const n = grid.size
  drawFinder(grid, 0, 0)
  drawFinder(grid, 0, n - 7)
  drawFinder(grid, n - 7, 0)

  for (let i = 8; i < n - 8; i++) {
    setFunc(grid, 6, i, i % 2 === 0)
    setFunc(grid, i, 6, i % 2 === 0)
  }

  for (const r of alignCenters) {
    for (const c of alignCenters) {
      if ((r === 6 && c === 6) || (r === 6 && c === n - 7) || (r === n - 7 && c === 6)) continue
      drawAlignment(grid, r, c)
    }
  }

  setFunc(grid, n - 8, 8, true) // Dark module
  // Reserve format info strips
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      setFunc(grid, 8, i, false)
      setFunc(grid, i, 8, false)
    }
  }
  for (let i = 0; i < 8; i++) {
    setFunc(grid, 8, n - 1 - i, false)
    if (i < 7) setFunc(grid, n - 1 - i, 8, false)
  }
}

function placeDataBits(grid, codewords) {
  const n = grid.size
  let bitIdx = 0
  const totalBits = codewords.length * 8
  let up = true

  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    for (let step = 0; step < n; step++) {
      const r = up ? n - 1 - step : step
      for (let lr = 0; lr < 2; lr++) {
        const c = right - lr
        if (grid.isFunc[r][c]) continue
        let dark = false
        if (bitIdx < totalBits) {
          dark = ((codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1) === 1
          bitIdx++
        }
        grid.modules[r][c] = dark
      }
    }
    up = !up
  }
}

function writeFormatInfo(grid, mask) {
  // ECC level M = 00 -> data = (0b00 << 3) | mask
  const data = mask & 7
  let rem = data << 10
  for (let i = 14; i >= 10; i--) {
    if ((rem >> i) & 1) rem ^= 0x537 << (i - 10)
  }
  const bits = ((data << 10) | rem) ^ 0x5412
  const n = grid.size

  for (let i = 0; i <= 5; i++) setFunc(grid, 8, i, ((bits >> (14 - i)) & 1) === 1)
  setFunc(grid, 8, 7, ((bits >> 8) & 1) === 1)
  setFunc(grid, 8, 8, ((bits >> 7) & 1) === 1)
  setFunc(grid, 7, 8, ((bits >> 6) & 1) === 1)
  for (let i = 0; i < 6; i++) setFunc(grid, 5 - i, 8, ((bits >> (5 - i)) & 1) === 1)

  for (let i = 0; i < 7; i++) setFunc(grid, n - 1 - i, 8, ((bits >> (14 - i)) & 1) === 1)
  for (let i = 0; i < 8; i++) setFunc(grid, 8, n - 8 + i, ((bits >> (7 - i)) & 1) === 1)
}

function maskCondition(mask, r, c) {
  switch (mask) {
    case 0: return (r + c) % 2 === 0
    case 1: return r % 2 === 0
    case 2: return c % 3 === 0
    case 3: return (r + c) % 3 === 0
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0
    case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
    default: return false
  }
}

function applyMask(grid, mask) {
  const n = grid.size
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!grid.isFunc[r][c] && maskCondition(mask, r, c)) {
        grid.modules[r][c] = !grid.modules[r][c]
      }
    }
  }
}

function scorePenalty(modules) {
  const n = modules.length
  let penalty = 0

  // Rule 1: horizontal & vertical runs >= 5
  for (let r = 0; r < n; r++) {
    let runColor = modules[r][0]
    let runLen = 1
    for (let c = 1; c < n; c++) {
      if (modules[r][c] === runColor) {
        runLen++
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5)
        runColor = modules[r][c]
        runLen = 1
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5)
  }
  for (let c = 0; c < n; c++) {
    let runColor = modules[0][c]
    let runLen = 1
    for (let r = 1; r < n; r++) {
      if (modules[r][c] === runColor) {
        runLen++
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5)
        runColor = modules[r][c]
        runLen = 1
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5)
  }

  // Rule 2: 2x2 blocks
  for (let r = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const m = modules[r][c]
      if (m === modules[r][c + 1] && m === modules[r + 1][c] && m === modules[r + 1][c + 1]) {
        penalty += 3
      }
    }
  }

  // Rule 4: dark ratio deviation from 50%
  let darkCount = 0
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) if (modules[r][c]) darkCount++
  }
  const pct = (darkCount * 100) / (n * n)
  penalty += Math.min(Math.floor(Math.abs(pct - 50) / 5), 10) * 10

  return penalty
}

export function generateQrMatrix(text) {
  const bytes = utf8Bytes(text)
  const [, size, totalDataCw, eccPerBlock, numBlocks, alignCenters] = chooseSpec(bytes.length)
  const codewords = buildCodewords(bytes, totalDataCw, eccPerBlock, numBlocks)

  let bestPenalty = Infinity
  let bestModules = null

  for (let mask = 0; mask < 8; mask++) {
    const grid = createEmptyGrid(size)
    drawFunctionPatterns(grid, alignCenters)
    placeDataBits(grid, codewords)
    applyMask(grid, mask)
    writeFormatInfo(grid, mask)
    const p = scorePenalty(grid.modules)
    if (p < bestPenalty) {
      bestPenalty = p
      bestModules = grid.modules
    }
  }

  return bestModules
}
