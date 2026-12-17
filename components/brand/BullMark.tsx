interface Props {
  className?: string
  /** Adds thin internal facet lines, for large/decorative use. Keep off at icon sizes. */
  faceted?: boolean
}

// Hand-drawn, low-poly bull head — symmetric, built from a left half mirrored across x=12.
// Draft v1: meant to be iterated on, not final.
const BULL_HEAD_PATH =
  'M12,5 L9,2 L6.5,3.2 L8.3,6 L6.8,7.6 L8,9 L6.3,12 L7.5,15.5 L9.3,17.5 L12,18.5 ' +
  'L14.7,17.5 L16.5,15.5 L17.7,12 L16,9 L17.2,7.6 L15.7,6 L17.5,3.2 L15,2 Z'

export function BullMark({ className, faceted = false }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d={BULL_HEAD_PATH} fill="currentColor" />
      {faceted && (
        <g stroke="currentColor" strokeWidth={0.3} opacity={0.4} strokeLinejoin="round">
          <path d="M12,5 L12,18.5" />
          <path d="M12,5 L8,9" />
          <path d="M12,5 L16,9" />
        </g>
      )}
    </svg>
  )
}
