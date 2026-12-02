import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getCurrentProfile } from '@/lib/auth/session'

async function AuthActionButtons() {
  let profile = null
  try {
    profile = await getCurrentProfile()
  } catch {
    profile = null
  }

  if (profile) {
    return (
      <Link
        href="/dashboard"
        className="btn-accent w-full sm:w-auto px-8 py-3.5 text-base font-bold shadow-md hover:shadow-xl"
      >
        <span>Go to My Courses</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    )
  }

  return (
    <>
      <Link
        href="/login"
        className="btn-accent w-full sm:w-auto px-8 py-3.5 text-base font-bold shadow-md hover:shadow-xl"
      >
        <span>Sign In</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
      <Link
        href="/signup"
        className="btn-glass w-full sm:w-auto px-6 py-3.5 text-base font-semibold"
      >
        Create Account
      </Link>
    </>
  )
}

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col justify-center">
      <section className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
            Learn Software <br />
            <span className="text-[#d97706] relative inline-block">
              Engineering
              <span className="absolute -bottom-1.5 left-0 w-full h-1 bg-[#ffc107] rounded-full" />
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-lg">
            Courses on test automation, backend systems, and engineering.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto min-h-[50px]">
            <Suspense fallback={
              <div className="w-48 h-12 bg-slate-200/60 rounded-xl animate-pulse" />
            }>
              <AuthActionButtons />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  )
}
