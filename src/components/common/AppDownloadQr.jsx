import { useId, useMemo } from 'react'
import { UNIVERSAL_DOWNLOAD_URL } from '../../config/appLinks.js'
import { generateQrMatrix } from '../../utils/qrMatrix.js'

export default function AppDownloadQr({
  url = UNIVERSAL_DOWNLOAD_URL,
  size = 148,
  className = '',
  showLogo = true,
  label = 'Scan QR code to download the Brainhunter App',
}) {
  const clipId = useId()
  const { viewBoxSize, pathData, center, clearHalf } = useMemo(() => {
    const matrix = generateQrMatrix(url)
    const n = matrix.length
    const quiet = 4
    const total = n + quiet * 2
    const mid = Math.floor(n / 2)
    const clearRadius = showLogo ? Math.min(5, Math.max(3, Math.floor(n / 7))) : -1
    const cmds = []

    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (
          clearRadius >= 0 &&
          Math.abs(r - mid) <= clearRadius &&
          Math.abs(c - mid) <= clearRadius
        ) {
          continue
        }
        if (matrix[r][c]) {
          cmds.push(`M${c + quiet},${r + quiet}h1v1h-1z`)
        }
      }
    }

    return {
      viewBoxSize: total,
      pathData: cmds.join(''),
      center: quiet + n / 2,
      clearHalf: clearRadius + 0.5,
    }
  }, [url, showLogo])

  // public/favicon.png is 750x500 with centered 299x299 "B" emblem (39.87% x 59.8% of canvas)
  const cutoutSize = clearHalf * 2
  const iconBoxSize = cutoutSize * 0.84
  const imgW = iconBoxSize / 0.3987
  const imgH = iconBoxSize / 0.598
  const clipHalf = iconBoxSize * 0.56

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      role="img"
      aria-label={label}
      className={className}
    >
      <rect width={viewBoxSize} height={viewBoxSize} fill="#FFFFFF" shapeRendering="crispEdges" />
      <path d={pathData} fill="#0B1F45" shapeRendering="crispEdges" />
      {showLogo && (
        <>
          <defs>
            <clipPath id={clipId}>
              <rect
                x={center - clipHalf}
                y={center - clipHalf}
                width={clipHalf * 2}
                height={clipHalf * 2}
                rx={1.5}
              />
            </clipPath>
          </defs>
          <rect
            x={center - clearHalf}
            y={center - clearHalf}
            width={cutoutSize}
            height={cutoutSize}
            rx={1.7}
            fill="#FFFFFF"
          />
          <image
            href="/favicon.png"
            x={center - imgW / 2}
            y={center - imgH / 2}
            width={imgW}
            height={imgH}
            clipPath={`url(#${clipId})`}
            preserveAspectRatio="xMidYMid meet"
          />
        </>
      )}
    </svg>
  )
}
