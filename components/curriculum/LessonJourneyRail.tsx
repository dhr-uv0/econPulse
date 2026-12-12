'use client'

import { cn } from '@/lib/utils'
import type { LessonJourney } from '@/lib/curriculum/lesson-journeys'

interface Props {
  journey: LessonJourney | null
  activeWaypoint: 0 | 1 | 2
}

const DEFAULT_WAYPOINTS: [string, string, string] = ['Start', 'Midway', 'Final stretch']

export function LessonJourneyRail({ journey, activeWaypoint }: Props) {
  const waypoints = journey?.waypoints ?? DEFAULT_WAYPOINTS

  return (
    <div className="px-1 pt-1 pb-4" aria-hidden="true">
      <div className="relative h-1 rounded-full bg-[var(--border)]">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-[var(--accent)] transition-[width] duration-500 ease-out"
          style={{ width: `${(activeWaypoint / 2) * 100}%` }}
        />
        {waypoints.map((label, i) => (
          <div key={label + i} className="absolute top-1/2 -translate-y-1/2" style={{ left: `${(i / 2) * 100}%` }}>
            <div
              className={cn(
                'h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 transition-colors duration-300',
                i <= activeWaypoint ? 'border-[var(--accent)] bg-[var(--accent)]' : 'border-[var(--border)] bg-[var(--bg)]'
              )}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
        {waypoints.map((label, i) => (
          <span key={label + i} className={cn('transition-colors duration-300', i === activeWaypoint && 'text-[var(--accent)]')}>
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
