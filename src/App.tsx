import { OurLittleWorld } from './components/map/OurLittleWorld'
import { useState } from 'react'
import { PasswordScreen } from './components/password/PasswordScreen'
import { BirthdayIntro } from './components/intro/BirthdayIntro'
import { BirthdayLetter } from './components/letter/BirthdayLetter'
import { MemoryGallery } from './components/memories/MemoryGallery'
import OurSong from './components/song/OurSong'
import FinalSurprise from './components/final/FinalSurprise'

type AppStage =
  | 'password'
  | 'intro'
  | 'letter'
  | 'memories'
  | 'map'
  | 'song'
  | 'final'

function App() {
  const [stage, setStage] = useState<AppStage>('password')

  if (stage === 'password') {
    return <PasswordScreen onSuccess={() => setStage('intro')} />
  }

  if (stage === 'intro') {
    return <BirthdayIntro onContinue={() => setStage('letter')} />
  }

  if (stage === 'letter') {
    return <BirthdayLetter onContinue={() => setStage('memories')} />
  }

  if (stage === 'memories') {
    return <MemoryGallery onContinue={() => setStage('map')} />
  }
  if (stage === 'map') {
    return <OurLittleWorld onContinue={() => setStage('song')} />
  }
  if (stage === 'song') {
    return <OurSong onNext={() => setStage('final')} />
  }
  if (stage === 'final') {
    return <FinalSurprise />
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-blush px-6">
      <div className="text-center">
        <p className="mb-3 font-script text-4xl text-rose">
          More to come ♡
        </p>
        <h1 className="font-display text-4xl text-text">
          Our next chapter
        </h1>
        <p className="mt-4 font-body text-sm text-text/60">
          There is still so much of our story to tell...
        </p>
      </div>
    </main>
  )
}

export default App
