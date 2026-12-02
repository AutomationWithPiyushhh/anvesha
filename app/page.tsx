import { Suspense } from 'react'
import { getCurrentProfile } from '@/lib/auth/session'
import { NoiseTextureOverlay } from '@/components/landing/MotionPrimitives'
import { HeroSection } from '@/components/landing/HeroSection'
import { TechMarquee } from '@/components/landing/TechMarquee'
import { HowItWorksTimeline } from '@/components/landing/HowItWorksTimeline'
import { SecurityBento } from '@/components/landing/SecurityBento'
import { CurriculumTracks } from '@/components/landing/CurriculumTracks'
import { InsideLectureSplit } from '@/components/landing/InsideLectureSplit'
import { InstructorNote } from '@/components/landing/InstructorNote'
import { FinalCta } from '@/components/landing/FinalCta'

async function LandingContent() {
  let isLoggedIn = false
  try {
    const profile = await getCurrentProfile()
    isLoggedIn = Boolean(profile)
  } catch {
    isLoggedIn = false
  }

  return (
    <>
      <HeroSection isLoggedIn={isLoggedIn} />
      <TechMarquee />
      <HowItWorksTimeline />
      <SecurityBento />
      <CurriculumTracks />
      <InsideLectureSplit />
      <InstructorNote />
      <FinalCta isLoggedIn={isLoggedIn} />
    </>
  )
}

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col relative">
      <NoiseTextureOverlay />
      <Suspense
        fallback={
          <>
            <HeroSection isLoggedIn={false} />
            <TechMarquee />
            <HowItWorksTimeline />
            <SecurityBento />
            <CurriculumTracks />
            <InsideLectureSplit />
            <InstructorNote />
            <FinalCta isLoggedIn={false} />
          </>
        }
      >
        <LandingContent />
      </Suspense>
    </div>
  )
}
