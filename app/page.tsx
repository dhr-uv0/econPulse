import type { Metadata } from 'next'
import { LandingPage } from '@/components/landing/LandingPage'
import { CURRICULUM, getLessonById } from '@/lib/curriculum/data'
import { getLessonJourney } from '@/lib/curriculum/lesson-journeys'

export const metadata: Metadata = {
  title: 'EconPulse — Master Economics from IB to Olympiad',
  description:
    'The definitive economics mastery platform. AI-powered lessons, spaced repetition, interactive diagrams, and real-world case studies for IB, AEO, and IEO students.',
}

export default function Home() {
  const moduleCount = CURRICULUM.length
  const lessonCount = CURRICULUM.reduce((sum, m) => sum + m.lessons.length, 0)
  const trackCount = new Set(CURRICULUM.map((m) => m.tier)).size

  const previewLesson = getLessonById('f1-l3')
  const journey = getLessonJourney('f1-l3')

  return (
    <LandingPage
      stats={{ moduleCount, lessonCount, trackCount }}
      lessonPreview={
        previewLesson
          ? {
              title: previewLesson.title,
              hook: previewLesson.content.realWorldHook ?? '',
              waypoints: journey?.waypoints ?? ['Start', 'Midway', 'Final stretch'],
            }
          : null
      }
    />
  )
}
