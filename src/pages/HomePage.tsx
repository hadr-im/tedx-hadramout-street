import { useState } from 'react'
import { About } from '@/components/site/About'
import { Contact } from '@/components/site/Contact'
import { Countdown } from '@/components/site/Countdown'
import { Hero, WaveBand } from '@/components/site/Hero'
import { Intro } from '@/components/site/Intro'
import { shouldPlayIntro } from '@/components/site/intro-session'
import { Agenda } from '@/components/site/Agenda'
import { Partners } from '@/components/site/Partners'
import { Register } from '@/components/site/Register'
import { Speakers } from '@/components/site/Speakers'
import { Stats } from '@/components/site/Stats'
import { Topics } from '@/components/site/Topics'
import { Venue } from '@/components/site/Venue'
import { WavesOfChange } from '@/components/site/WavesOfChange'
import { SECTION_VISIBLE } from '@/data/site'

export default function HomePage() {
  const [showIntro, setShowIntro] = useState(shouldPlayIntro)
  const [heroReady, setHeroReady] = useState(() => !showIntro)

  return (
    <>
      {showIntro && <Intro onReveal={() => setHeroReady(true)} onDone={() => setShowIntro(false)} />}
      <Hero ready={heroReady} />
      <WaveBand />
      <About />
      <WavesOfChange />
      <Countdown />
      <Topics />
      {SECTION_VISIBLE.speakers && <Speakers />}
      <Venue />
      {SECTION_VISIBLE.agenda && <Agenda />}
      <Register />
      <Stats />
      <Partners />
      <Contact />
    </>
  )
}
