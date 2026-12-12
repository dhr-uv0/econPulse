'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

// Tracks which of `count` registered sections is furthest down the page
// among those currently visible, for a lightweight reading-progress indicator.
export function useSectionProgress(count: number) {
  const refs = useRef<Array<HTMLElement | null>>([])
  const [activeIndex, setActiveIndex] = useState(0)

  const registerSection = useCallback(
    (index: number) => (el: HTMLElement | null) => {
      refs.current[index] = el
    },
    []
  )

  useEffect(() => {
    if (count <= 1) return
    const visible = new Set<number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idx = refs.current.findIndex((el) => el === entry.target)
          if (idx === -1) continue
          if (entry.isIntersecting) visible.add(idx)
          else visible.delete(idx)
        }
        if (visible.size > 0) setActiveIndex(Math.max(...visible))
      },
      { rootMargin: '0px 0px -55% 0px', threshold: 0 }
    )
    refs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [count])

  return { registerSection, activeIndex }
}
