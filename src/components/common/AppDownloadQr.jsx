import { useMemo } from 'react'
import { UNIVERSAL_DOWNLOAD_URL } from '../../config/appLinks.js'
import { generateQrMatrix } from '../../utils/qrMatrix.js'

export default function AppDownloadQr({
  url = UNIVERSAL_DOWNLOAD_URL,
  size = 148,
  className = '',
  label = 'Scan QR code to download the Brainhunter App',
}) {
  const { viewBoxSize, pathData } = useMemo(() => {
    const matrix = generateQrMatrix(url)
    const quiet = 4
    const total = matrix.length + quiet * 2
    const cmds = []

    for (let r = 0; r < matrix.length; r++) {
      for (let c = 0; c < matrix.length; c++) {
        if (matrix[r][c]) {
          cmds.push(`M${c + quiet},${r + quiet}h1v1h-1z`)
        }
      }
    }

    return { viewBoxSize: total, pathData: cmds.join('') }
  }, [url])

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
      className={className}
    >
      <rect width={viewBoxSize} height={viewBoxSize} fill="#FFFFFF" />
      <path d={pathData} fill="#0B1F45" />
    </svg>
  )
}
