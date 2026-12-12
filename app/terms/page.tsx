import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that govern your use of EconPulse.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="mx-auto max-w-2xl px-5 py-12 sm:py-16">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-[var(--muted-fg)] hover:text-[var(--fg)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to home
        </Link>

        <h1 className="mb-1 text-3xl font-bold text-[var(--fg)]">Terms of Service</h1>
        <p className="mb-10 text-sm text-[var(--muted-fg)]">Effective December 11, 2026</p>

        <div className="prose-econ text-sm">
          <p>
            EconPulse is a free, independently built educational tool for students studying economics
            (IB, AEO/IEO, and introductory university-level material). It is not operated by a company —
            it&apos;s built and maintained by a student. These terms are intentionally plain, but by
            creating an account or using the site you&apos;re agreeing to them.
          </p>

          <h2>1. What EconPulse is</h2>
          <p>
            EconPulse provides lessons, flashcards, quizzes, mock exams, interactive diagrams, and an
            AI-assisted tutor and feedback tool, to help you learn economics. It is a study aid, not an
            official exam board, school, or accredited course provider. Nothing on the site is a
            substitute for your actual teacher, syllabus, or exam board&apos;s official guidance.
          </p>

          <h2>2. Who can use it</h2>
          <p>
            EconPulse is intended for students aged 13 and older. If you are under 18, you should have a
            parent or guardian&apos;s awareness before creating an account, especially since the Google
            sign-in option shares basic account information (see the{' '}
            <Link href="/privacy">Privacy Policy</Link>). If you are a teacher setting up a class, you are
            responsible for complying with your school&apos;s policies on student data and ed-tech tools.
          </p>

          <h2>3. Your account</h2>
          <p>
            You can sign up with Google or with an email and password. You&apos;re responsible for keeping
            your login credentials secure and for anything that happens under your account. You can export
            your data or archive (deactivate) your account at any time from account settings.
          </p>

          <h2>4. The AI tutor and AI-graded feedback</h2>
          <p>
            EconPulse uses a third-party AI model to power its tutor chat and to generate feedback on
            submitted answers and assignments. This feedback is generated automatically and can be
            wrong, incomplete, or miss nuance that a real teacher or examiner would catch. Do not treat AI
            feedback as an official or guaranteed predictor of your real exam grade. Don&apos;t submit
            anything to the AI tutor that you wouldn&apos;t want processed by a third-party AI service —
            see the Privacy Policy for what that involves.
          </p>

          <h2>5. Acceptable use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the site to cheat on a real exam, assignment, or academic integrity policy that prohibits outside help</li>
            <li>Attempt to disrupt, overload, scrape, or reverse-engineer the site or its AI features</li>
            <li>Share your account, or access another student&apos;s or teacher&apos;s data without permission</li>
            <li>Upload or submit content that is abusive, illegal, or infringes someone else&apos;s rights</li>
            <li>Use the leaderboard or any public display name to impersonate someone else</li>
          </ul>

          <h2>6. Content you submit</h2>
          <p>
            Anything you write into assignments, the AI tutor, or free-response answers remains yours. By
            submitting it, you&apos;re allowing EconPulse to store it, show it to your teacher if you&apos;re
            in a class, and send it to the AI provider solely to generate feedback or a response to you.
            EconPulse doesn&apos;t sell or publish your submitted work.
          </p>

          <h2>7. No warranty</h2>
          <p>
            EconPulse is provided &ldquo;as is,&rdquo; free of charge, with no guarantee that lesson content
            is error-free, that the site will always be available, or that AI-generated feedback is
            accurate. To the extent the law allows, EconPulse and its creator aren&apos;t liable for
            damages arising from your use of the site, including exam outcomes.
          </p>

          <h2>8. Changes</h2>
          <p>
            These terms may change as the site develops. Material changes will be reflected by updating
            the effective date above. Continued use after a change means you accept the updated terms.
          </p>

          <h2>9. Ending your use</h2>
          <p>
            You can stop using EconPulse and archive your account at any time. Accounts that violate
            section 5 may be suspended.
          </p>

          <h2>10. Contact</h2>
          <p>
            Questions about these terms can be sent through the contact details provided on the site.
          </p>
        </div>
      </div>
    </div>
  )
}
