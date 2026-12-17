'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import {
  Brain, Zap, BookOpen,
  BarChart3, ArrowRight, Check,
  ChevronRight, GraduationCap, Trophy, Layers,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { RotatingWord } from '@/components/landing/RotatingWord'
import { HeroPattern } from '@/components/landing/HeroPattern'
import { PopInWords } from '@/components/landing/PopInWords'
import { DemandCurveShifter } from '@/components/curriculum/InteractiveDiagram'
import { LessonJourneyRail } from '@/components/curriculum/LessonJourneyRail'
import { PPFDiagram } from '@/components/curriculum/diagrams/PPFDiagram'
import { BullMark } from '@/components/brand/BullMark'

interface LessonPreview {
  title: string
  hook: string
  waypoints: [string, string, string]
}

interface Props {
  stats: { moduleCount: number; lessonCount: number; trackCount: number }
  lessonPreview: LessonPreview | null
}

const TRACKS = [
  {
    icon: GraduationCap,
    title: 'IB Economics SL / HL',
    desc: 'All four units of the 2022+ syllabus. Paper 1, 2, and 3 practice with AI feedback.',
  },
  {
    icon: Trophy,
    title: 'AEO & IEO',
    desc: 'Advanced micro, game theory, consumer theory, and olympiad-level problem sets.',
  },
  {
    icon: BookOpen,
    title: 'Principles of Economics',
    desc: 'First-year university-level economics for students who want to go beyond the exam.',
  },
]

const FEATURES = [
  {
    icon: Brain,
    title: 'AI Tutor (Eco-Clippy)',
    desc: 'Ask anything, get it explained from first principles. Eco-Clippy grades your essays against real IB criteria and tells you exactly what to improve.',
  },
  {
    icon: BarChart3,
    title: 'Interactive Diagrams',
    desc: 'Move sliders to shift supply and demand curves, shock the AD-AS model, and see how equilibrium changes in real time.',
  },
  {
    icon: Zap,
    title: 'Spaced Repetition Flashcards',
    desc: "The SM-2 algorithm shows you each card right before you'd forget it. 10–15 minutes a day adds up fast.",
  },
  {
    icon: Layers,
    title: 'Structured Curriculum',
    desc: 'Every lesson has a clear explanation, a real-world example, a diagram, vocab cards, and a mini-quiz before you move on.',
  },
]

const CURRICULUM_PREVIEW = [
  { unit: 'Unit 1', title: 'Foundations', topics: ['Scarcity & Choice', 'Opportunity Cost', 'PPC', 'Economic Systems'] },
  { unit: 'Unit 2', title: 'Microeconomics', topics: ['Supply & Demand', 'Elasticities', 'Market Failure', 'Government Intervention'] },
  { unit: 'Unit 3', title: 'Macroeconomics', topics: ['GDP & Growth', 'AD-AS Model', 'Fiscal Policy', 'Inflation & Unemployment'] },
  { unit: 'Unit 4', title: 'International', topics: ['Comparative Advantage', 'Exchange Rates', 'Trade Policy', 'Development'] },
  { unit: 'Advanced', title: 'AEO / IEO Topics', topics: ['Consumer Theory', 'Game Theory', 'General Equilibrium', 'Mechanism Design'] },
]

const LESSON_STEPS = [
  { n: '1', title: 'Clear explanation',      desc: 'Written from first principles — no assumed knowledge.' },
  { n: '2', title: 'Real-world example',      desc: 'A recent event or case study connecting theory to the world.' },
  { n: '3', title: 'Interactive diagram',     desc: 'Sliders and controls so you can see the model respond in real time.' },
  { n: '4', title: 'Vocabulary flashcards',   desc: 'Key terms queued for spaced repetition review.' },
  { n: '5', title: 'Common mistakes',         desc: 'The errors students make most — flagged and corrected.' },
  { n: '6', title: 'Exam tip',               desc: 'How this topic shows up on IB or olympiad exams specifically.' },
  { n: '7', title: 'Deeper dive (optional)', desc: 'Mathematical extensions for those who want to go further.' },
  { n: '8', title: 'Mini-quiz',              desc: '3–5 questions before you move on, with instant feedback.' },
]

const GoogleIcon = () => (
  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden>
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
)

export function LandingPage({ stats, lessonPreview }: Props) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('opacity-100', 'translate-y-0')
            e.target.classList.remove('opacity-0', 'translate-y-6')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">

      {/* Nav — desktop only, hidden on mobile since mobile hero has logo */}
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)] lg:hidden">
        <nav className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[var(--accent)]">
              <BullMark className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight text-[var(--fg)]">EconPulse</span>
          </div>
          <Link href="/login">
            <Button variant="gold" size="sm" className="gap-1.5">
              Get started <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1">

        {/* Hero — two-column on lg+ */}
        <section className="flex flex-col lg:flex-row border-b border-[var(--border)]" style={{ minHeight: 'min(100vh, 800px)' }}>

          {/* Left: dark branding panel */}
          <div className="relative hidden lg:flex lg:w-[45%] xl:w-[42%] flex-col justify-between overflow-hidden p-12 xl:p-16 bg-[#0a0a0a]">
            <HeroPattern />
            <BullMark
              faceted
              className="pointer-events-none absolute -bottom-16 -right-20 h-96 w-96 text-[var(--accent)] opacity-[0.07]"
            />
            <div className="relative flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[var(--accent)]">
                <BullMark className="h-4 w-4 text-white" />
              </div>
              <span className="text-base font-bold text-white">EconPulse</span>
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl xl:text-6xl font-bold text-white leading-[1.1]">
                <PopInWords text="Economics mastery" />
                <br />
                <PopInWords text="starts here." startDelayMs={280} />
              </h1>
              <p className="text-white/60 leading-relaxed max-w-sm">
                A student-built platform covering IB Economics, AEO/IEO, and Principles of Economics.
              </p>
              <ul className="space-y-3.5">
                {[
                  'Structured path from beginner to olympiad',
                  'AI tutor that grades essays against IB criteria',
                  'Interactive diagrams and spaced repetition',
                  'Progress synced across all your devices',
                ].map((text) => (
                  <li key={text} className="flex items-start gap-3 text-white/80 text-sm">
                    <Check className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            <blockquote className="space-y-1">
              <p className="text-white/40 text-sm italic leading-relaxed">
                &ldquo;Economics is the science of thinking in terms of models, joined to the art of choosing models which are relevant to the contemporary world.&rdquo;
              </p>
              <cite className="text-white/30 text-xs not-italic">— John Maynard Keynes</cite>
            </blockquote>
          </div>

          {/* Right: CTA panel */}
          <div className="flex-1 flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-14 xl:px-18">
            <div className="max-w-md">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--muted-fg)]">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                Free to use · Built by a high schooler · Open to everyone
              </div>

              <h2 className="mb-4 text-4xl sm:text-5xl font-bold text-[var(--fg)] leading-[1.1]">
                <PopInWords text="Learn economics for" />{' '}
                <RotatingWord
                  words={['IB.', 'AEO & IEO.', 'university.', 'the real world.']}
                  className="text-[var(--accent)]"
                />
              </h2>

              <p className="mb-8 text-[var(--muted-fg)] leading-relaxed">
                A self-study platform for high school students covering IB, AEO/IEO, and Principles of Economics — with AI explanations, interactive diagrams, and spaced repetition built in.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/login">
                  <Button variant="gold" size="lg" className="w-full sm:w-auto gap-2">
                    <GoogleIcon /> Sign up with Google
                  </Button>
                </Link>
                <a href="#how-it-works">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto gap-1.5">
                    See how it works <ChevronRight className="h-4 w-4" />
                  </Button>
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-5 text-sm text-[var(--muted-fg)]">
                {['Free to start', 'No credit card', 'Works on any device'].map((item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" /> {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stat strip — real numbers, not marketing fluff */}
        <section className="border-b border-[var(--border)] px-4 py-10">
          <div data-animate className="mx-auto grid max-w-3xl grid-cols-3 gap-4 text-center opacity-0 translate-y-6 transition-all duration-500">
            {[
              { n: stats.moduleCount, label: 'modules' },
              { n: stats.lessonCount, label: 'full lessons' },
              { n: stats.trackCount, label: 'learning tracks' },
            ].map(({ n, label }) => (
              <div key={label}>
                <div className="text-3xl font-bold text-[var(--accent)] sm:text-4xl">{n}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-[var(--muted-fg)]">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Try it now — a real, working piece of the product, no login required */}
        <section className="border-b border-[var(--border)] px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <div data-animate className="mb-8 text-center opacity-0 translate-y-6 transition-all duration-500">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Try it right now</p>
              <h2 className="text-2xl font-bold text-[var(--fg)] sm:text-3xl">This isn&apos;t a mockup. Drag the sliders.</h2>
              <p className="mt-3 text-[var(--muted-fg)]">
                The exact diagram tool used inside the lessons — no account needed to play with it.
              </p>
            </div>
            <div data-animate className="shadow-soft rounded-[16px] opacity-0 translate-y-6 transition-all duration-500">
              <DemandCurveShifter />
            </div>
          </div>
        </section>

        {/* Inside a lesson — a real excerpt from the actual product, not a description of it */}
        {lessonPreview && (
          <section className="border-b border-[var(--border)] px-4 py-20 sm:py-24">
            <div className="mx-auto max-w-3xl">
              <div data-animate className="mb-8 text-center opacity-0 translate-y-6 transition-all duration-500">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Inside a lesson</p>
                <h2 className="text-2xl font-bold text-[var(--fg)] sm:text-3xl">This is a real lesson, not a screenshot.</h2>
              </div>
              <div
                data-animate
                className="shadow-soft overflow-hidden rounded-[16px] border border-[var(--border)] bg-[var(--card-bg)] opacity-0 translate-y-6 transition-all duration-500"
              >
                <div className="px-6 pt-5 sm:px-8">
                  <LessonJourneyRail journey={{ waypoints: lessonPreview.waypoints }} activeWaypoint={1} />
                </div>
                <div className="px-6 pb-6 sm:px-8">
                  <h3 className="mb-3 text-xl font-bold text-[var(--fg)]">{lessonPreview.title}</h3>
                  <div className="mb-5 border-l-[3px] border-[var(--accent)] pl-4">
                    <p className="font-serif text-base italic leading-relaxed text-[var(--fg)]">
                      {lessonPreview.hook}
                    </p>
                  </div>
                  <PPFDiagram />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* How it works */}
        <section id="how-it-works" className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <div data-animate className="mb-14 opacity-0 translate-y-6 transition-all duration-500">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">How it works</p>
              <h2 className="text-2xl font-bold text-[var(--fg)] sm:text-3xl">Built around understanding, not memorization.</h2>
              <p className="mt-3 max-w-lg text-[var(--muted-fg)]">
                Every feature is there for a reason — to help concepts actually stick.
              </p>
            </div>

            <div>
              {FEATURES.map(({ icon: Icon, title, desc }, i) => (
                <div
                  key={title}
                  data-animate
                  className={cn(
                    'flex items-start gap-5 border-t border-[var(--border)] py-6 opacity-0 translate-y-6 transition-all duration-500',
                    i === FEATURES.length - 1 && 'border-b'
                  )}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)]">
                    <Icon className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--fg)] mb-1">{title}</h3>
                    <p className="text-sm text-[var(--muted-fg)] leading-relaxed max-w-xl">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lesson structure — a connected timeline, not another card grid */}
        <section className="border-y border-[var(--border)] px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-2xl">
            <div data-animate className="mb-12 opacity-0 translate-y-6 transition-all duration-500">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Every lesson</p>
              <h2 className="text-2xl font-bold text-[var(--fg)] sm:text-3xl">What you get, in order.</h2>
            </div>
            <div data-animate className="relative opacity-0 translate-y-6 transition-all duration-500">
              <div className="absolute left-[15px] top-2 bottom-2 w-px bg-[var(--border)]" aria-hidden="true" />
              <ol className="space-y-7">
                {LESSON_STEPS.map(({ n, title, desc }) => (
                  <li key={n} className="relative flex gap-5 pl-0">
                    <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] text-xs font-bold text-[var(--accent)]">
                      {n}
                    </span>
                    <div className="pt-1">
                      <div className="text-sm font-semibold text-[var(--fg)] mb-0.5">{title}</div>
                      <div className="text-xs text-[var(--muted-fg)] leading-relaxed">{desc}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Exam Tracks */}
        <section id="tracks" className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div data-animate className="mb-12 opacity-0 translate-y-6 transition-all duration-500">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Exam tracks</p>
              <h2 className="text-2xl font-bold text-[var(--fg)] sm:text-3xl">Pick your track — or study all of them.</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TRACKS.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  data-animate
                  className="card-hover shadow-soft rounded-[16px] border border-[var(--border)] bg-[var(--card-bg)] opacity-0 translate-y-6 transition-all duration-500 p-6 text-center"
                >
                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent)]/10">
                    <Icon className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-sm font-bold text-[var(--fg)] mb-1.5">{title}</h3>
                  <p className="text-xs text-[var(--muted-fg)] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum preview */}
        <section id="curriculum" className="border-y border-[var(--border)] px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div data-animate className="mb-12 opacity-0 translate-y-6 transition-all duration-500">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Curriculum</p>
              <h2 className="text-2xl font-bold text-[var(--fg)] sm:text-3xl">What you&apos;ll learn.</h2>
              <p className="mt-3 max-w-lg text-[var(--muted-fg)]">
                More topics are added regularly. Content is written to match real exam syllabuses.
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
              {CURRICULUM_PREVIEW.map(({ unit, title, topics }) => (
                <div
                  key={unit}
                  data-animate
                  className="bg-[var(--card-bg)] opacity-0 translate-y-6 transition-all duration-500 p-5"
                >
                  <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">{unit}</div>
                  <h3 className="mb-3 font-bold text-[var(--fg)]">{title}</h3>
                  <ul className="space-y-1.5">
                    {topics.map((t) => (
                      <li key={t} className="text-sm text-[var(--muted-fg)]">{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-3 text-2xl font-bold text-[var(--fg)] sm:text-3xl">Ready to start?</h2>
            <p className="mb-7 max-w-lg text-[var(--muted-fg)]">
              Sign up with Google and you can be in your first lesson in under a minute.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/login">
                <Button variant="gold" size="lg" className="gap-2">
                  <GoogleIcon /> Get started — it&apos;s free
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-xs text-[var(--muted-fg)]">No account setup needed · Sign in with Google · Free</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] px-4 py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-[var(--accent)]">
              <BullMark className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="font-bold text-sm text-[var(--fg)]">EconPulse</span>
          </div>
          <p className="text-xs text-[var(--muted-fg)]">A student-built economics learning platform. Free and open to everyone.</p>
        </div>
      </footer>
    </div>
  )
}
