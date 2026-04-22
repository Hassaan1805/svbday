import { useEffect, useState } from 'react'
import { ClosingSection } from './components/ClosingSection'
import { BackgroundAudioPlayer } from './components/BackgroundAudioPlayer'
import { HeroSection } from './components/HeroSection'
import { HighlightSection } from './components/HighlightSection'
import { MessagesSection } from './components/MessagesSection'
import { PicsMenuSection } from './components/PicsMenuSection'
import ProfileCardDemo from '@/components/ui/animated-profile-card-demo'
import DemoOne from '@/components/ui/orbiting-skills-demo'
import { GooeyLoader } from '@/components/ui/loader-10'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 2600)
    return () => window.clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-background px-6 text-foreground">
        <GooeyLoader
          className="scale-95 md:scale-100"
          primaryColor="#4F46E5"
          secondaryColor="#6366F1"
          borderColor="#1C1C1F"
        />
        <p className="text-center text-base tracking-[0.16em] text-[#A1A1AA] md:text-lg">
          LOADING YOUR PRESENT
        </p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <BackgroundAudioPlayer />
      <HeroSection />
      <section className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 pb-8 pt-4 md:gap-12 lg:grid-cols-2 md:pb-12">
        <div className="order-2 lg:order-1">
          <DemoOne />
        </div>
        <div className="order-1 flex justify-center lg:order-2">
          <ProfileCardDemo />
        </div>
      </section>
      <PicsMenuSection />
      <MessagesSection />
      <HighlightSection />
      <ClosingSection />
    </main>
  )
}

export default App
