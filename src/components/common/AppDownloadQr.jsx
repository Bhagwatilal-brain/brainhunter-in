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
  const { viewBoxSize, pathData, center } = useMemo(() => {
    const matrix = generateQrMatrix(url)
    const n = matrix.length
    const quiet = 4
    const total = n + quiet * 2
    const mid = Math.floor(n / 2)
    const clearRadius = showLogo ? 3 : -1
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
    }
  }, [url, showLogo])

  // public/favicon.png is 750x500 with centered 299x299 "B" emblem (39.87% x 59.8% of canvas)
  const iconBoxSize = 5.4
  const imgW = iconBoxSize / 0.3987
  const imgH = iconBoxSize / 0.598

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
                x={center - 3.2}
                y={center - 3.2}
                width={6.4}
                height={6.4}
                rx={1.2}
              />
            </clipPath>
          </defs>
          <rect
            x={center - 3.5}
            y={center - 3.5}
            width={7}
            height={7}
            rx={1.3}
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
