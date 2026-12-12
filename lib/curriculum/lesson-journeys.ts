// Cosmetic per-lesson "journey" labels for the progress rail in LessonViewer.
// Scoped to the f1-thinking module only for now — every other lesson falls
// back to a plain, theme-free rail (see getLessonJourney below).
export interface LessonJourney {
  waypoints: [string, string, string]
}

const F1_JOURNEYS: Record<string, LessonJourney> = {
  'f1-l1': { waypoints: ['Trailhead', 'Ridgeline', 'Summit'] },
  'f1-l2': { waypoints: ['Cave mouth', 'Deeper in', 'Daylight'] },
  'f1-l3': { waypoints: ['Near bank', 'Midstream', 'Far shore'] },
  'f1-l4': { waypoints: ['Oasis', 'Open dune', 'Oasis'] },
  'f1-l5': { waypoints: ['Treeline', 'Switchback', 'Clearing'] },
}

export function getLessonJourney(lessonId: string): LessonJourney | null {
  return F1_JOURNEYS[lessonId] ?? null
}
