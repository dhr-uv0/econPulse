import { cn } from '@/lib/utils'

interface Props {
  text: string
  className?: string
  startDelayMs?: number
  staggerMs?: number
}

// Splits text into words, each masked in an overflow-hidden box and sliding
// up into place with a per-word delay — the headline visibly "appears"
// rather than just being there on load.
export function PopInWords({ text, className, startDelayMs = 0, staggerMs = 70 }: Props) {
  const words = text.split(' ')
  return (
    <>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.15em] align-bottom">
          <span
            className={cn('inline-block animate-pop-up-mask', className)}
            style={{ animationDelay: `${startDelayMs + i * staggerMs}ms` }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </>
  )
}
