import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What EconPulse collects, why, and how you can control it.',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="mx-auto max-w-2xl px-5 py-12 sm:py-16">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-[var(--muted-fg)] hover:text-[var(--fg)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to home
        </Link>

        <h1 className="mb-1 text-3xl font-bold text-[var(--fg)]">Privacy Policy</h1>
        <p className="mb-10 text-sm text-[var(--muted-fg)]">Effective December 11, 2026</p>

        <div className="prose-econ text-sm">
          <p>
            EconPulse is free and doesn&apos;t run ads or sell data. This page explains, plainly, what
            information is collected, why, and how to control or remove it.
          </p>

          <h2>1. What EconPulse collects</h2>
          <p>When you create an account, depending on how you sign up:</p>
          <ul>
            <li><strong>Google sign-in:</strong> your name, email address, and profile photo, as shared by Google.</li>
            <li><strong>Email sign-up:</strong> the email address and password you provide (passwords are stored hashed by the authentication provider, never in plain text).</li>
          </ul>
          <p>As you use the site, EconPulse also stores:</p>
          <ul>
            <li>Your learning activity — lessons completed, quiz and mock-exam scores, flashcard review history, study streaks, and XP</li>
            <li>Content you submit — assignment answers, free-response answers, and messages you send to the AI tutor</li>
            <li>Preferences — difficulty settings, bookmarks, and class membership if you join a teacher&apos;s class</li>
            <li>A public leaderboard display name, <strong>only if you opt in</strong> to appear on the leaderboard</li>
          </ul>

          <h2>2. Who else sees your data</h2>
          <ul>
            <li>
              <strong>Supabase</strong> (our database and authentication provider) stores your account and
              activity data on our behalf, in a project isolated from any other app.
            </li>
            <li>
              <strong>Google</strong> processes your sign-in if you choose that option, per Google&apos;s own
              privacy policy.
            </li>
            <li>
              <strong>Groq</strong> (our AI provider) receives the text you send to the AI tutor, and the
              text of assignments or answers you submit for AI feedback, solely to generate a response or
              feedback for you. It is not used to show you ads.
            </li>
            <li>
              If you&apos;re enrolled in a teacher&apos;s class, that teacher can see your progress and
              submitted work for their class, the same way they would with any classroom assignment.
            </li>
          </ul>
          <p>EconPulse does not sell your data, and does not share it with advertisers.</p>

          <h2>3. Why this data is collected</h2>
          <p>
            To run your account, track your progress and streaks, generate spaced-repetition review
            schedules, grade and give feedback on your work, show you on the leaderboard if you&apos;ve
            opted in, and let your teacher review your work if you&apos;re in a class. Nothing is collected
            for advertising or resale.
          </p>

          <h2>4. Your controls</h2>
          <ul>
            <li>You can opt in or out of the public leaderboard at any time in account settings.</li>
            <li>You can export a copy of your data from account settings.</li>
            <li>You can archive (deactivate) your account from account settings, which removes it from active use.</li>
            <li>You can ask for your account and associated data to be permanently deleted by contacting the site through the details provided on it.</li>
          </ul>

          <h2>5. Children&apos;s privacy</h2>
          <p>
            EconPulse is intended for students aged 13 and older. If you believe a child under 13 has
            created an account without appropriate consent, please get in touch so it can be removed.
          </p>

          <h2>6. Data security</h2>
          <p>
            Data is stored with Supabase, with access controls so that, in most cases, a user can only
            read their own data (or, for teachers, their own class&apos;s data) — enforced at the database
            level, not just in the app. No method of storing or transmitting data online is 100% secure,
            but reasonable, standard precautions are taken.
          </p>

          <h2>7. Cookies and local storage</h2>
          <p>
            EconPulse uses your browser&apos;s local storage to keep you signed in and remember basic
            preferences (like light/dark mode). It does not use third-party advertising or tracking
            cookies.
          </p>

          <h2>8. Changes to this policy</h2>
          <p>
            If this policy changes meaningfully, the effective date above will be updated. Significant
            changes affecting how your data is used will be communicated in the app where practical.
          </p>

          <h2>9. Contact</h2>
          <p>
            Questions, data export requests, or deletion requests can be sent through the contact details
            provided on the site.
          </p>
        </div>
      </div>
    </div>
  )
}
