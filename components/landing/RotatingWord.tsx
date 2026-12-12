'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  words: string[]
  intervalMs?: number
  className?: string
}

// Cycles through `words` in place, each one sliding/fading in over the last.
export function RotatingWord({ words, intervalMs = 2600, className }: Props) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (words.length <= 1) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), reduce ? intervalMs * 1.5 : intervalMs)
    return () => clearInterval(id)
  }, [words.length, intervalMs])

  return (
    <span className={cn('relative inline-grid', className)}>
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden={i !== index}
          className={cn(
            '[grid-area:1/1] transition-all duration-500 ease-out',
            i === index ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
          )}
        >
          {word}
        </span>
      ))}
      <span className="invisible">{words.reduce((a, b) => (a.length >= b.length ? a : b))}</span>
    </span>
  )
}
