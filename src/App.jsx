import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LoadingExperience from './components/LoadingExperience'
import Home from './pages/Home'
import { Cursor } from './components/ui'

export default function App() {
  const [revealed, setRevealed] = useState(false), [done, setDone] = useState(false)
  useEffect(() => { document.body.style.overflow = done ? '' : 'hidden'; if (done) setTimeout(() => ScrollTrigger.refresh(), 150) }, [done])
  return (
    <>
      <Cursor />
      {revealed && <Home />}
      {!done && <LoadingExperience onReveal={() => setRevealed(true)} onDone={() => setDone(true)} />}
    </>
  )
}
