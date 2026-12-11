import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import gsap from 'gsap'
import Scene3D from '../three/Scene3D'
import DessertBowl from '../three/DessertBowl'
import { Logo } from './ui'

function Stage({ st }) {
  const g = useRef()
  useFrame(({ camera, clock }) => {
    const i = st.intro, e = st.exit
    camera.position.set(0, 3 - i * 0.8 + st.current * 0.2, 11 - i * 3.2)
    camera.lookAt(0, 0.4, 0)
    g.current.position.set(e * 3.2, -2.2 * (1 - i) + e * 0.4, 0)
    g.current.rotation.y = clock.elapsedTime * 0.5 + (1 - i) * 2
    g.current.scale.setScalar(1 - e * 0.55)
  })
  return <group ref={g}><DessertBowl progress={st} /></group>
}

export default function LoadingExperience({ onReveal, onDone }) {
  const root = useRef(), logo = useRef(), txt = useRef(), tl = useRef()
  const st = useRef({ current: 0, intro: 0, exit: 0 }).current
  useEffect(() => {
    const quick = matchMedia('(prefers-reduced-motion:reduce)').matches
    const k = quick ? 0.35 : 1
    const ctx = gsap.context(() => {
      tl.current = gsap.timeline({ onComplete: onDone })
        .to(st, { intro: 1, duration: 1.6 * k, ease: 'power3.inOut' })
        .to(st, { current: 1, duration: 5.4 * k, ease: 'none' }, 0.9 * k)
        .fromTo(logo.current, { opacity: 0, y: 24, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.9 * k, ease: 'back.out(1.6)' }, 5.6 * k)
        .fromTo(txt.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7 * k }, 6.1 * k)
        .call(onReveal, null, 7.4 * k)
        .to(st, { exit: 1, duration: 1.2 * k, ease: 'power3.inOut' }, 7.4 * k)
        .fromTo(root.current, { clipPath: 'circle(150% at 70% 52%)' }, { clipPath: 'circle(0% at 70% 52%)', duration: 1.2 * k, ease: 'power3.inOut' }, 7.4 * k)
    })
    return () => ctx.revert()
  }, [])
  return (
    <div ref={root} className="fixed inset-0 z-[100] bg-pink" role="status" aria-label="Loading">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,#FFD6E9_0%,#F58BC1_70%)]" />
      <Scene3D className="absolute inset-0" camera={{ position: [0, 3, 11], fov: 32 }} fallback={<Logo className="text-6xl" />}>
        <Stage st={st} />
      </Scene3D>
      <div ref={logo} className="absolute inset-x-0 top-[9svh] flex justify-center opacity-0"><Logo className="text-5xl md:text-7xl" /></div>
      <p ref={txt} className="absolute inset-x-0 bottom-[9svh] text-center font-script text-3xl text-choc opacity-0 md:text-4xl">Preparing Something Sweet...</p>
      <button onClick={() => { tl.current?.timeScale(8) }} className="absolute right-5 top-5 text-xs font-bold tracking-widest text-choc/70 hover:text-choc">SKIP</button>
    </div>
  )
}
