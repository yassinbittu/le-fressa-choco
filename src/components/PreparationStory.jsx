import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useFrame } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Scene3D from '../three/Scene3D'
import DessertBowl from '../three/DessertBowl'
import { Logo, useIsMobile } from './ui'
import { prepSteps } from '../data/content'
gsap.registerPlugin(ScrollTrigger)

function Spin({ prog }) {
  const g = useRef()
  useFrame(({ camera }) => {
    g.current.rotation.y = prog.current * Math.PI * 1.6 + 0.3
    camera.position.y = 2.6 - prog.current * 0.6; camera.lookAt(0, 0.2, 0)
  })
  return <group ref={g}><DessertBowl progress={prog} scale={1.15} /></group>
}

export default function PreparationStory() {
  const sec = useRef(), bar = useRef(), prog = useRef({ current: 0 }).current
  const [step, setStep] = useState(0), lite = useIsMobile()
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sec.current, start: 'top top', end: '+=320%', pin: true, scrub: true,
        onUpdate: (s) => {
          prog.current = s.progress
          bar.current.style.transform = `scaleX(${s.progress})`
          const k = prepSteps.reduce((a, st, idx) => (s.progress >= st[2] ? idx : a), 0)
          setStep((p) => (p === k ? p : k))
        },
      })
    }, sec)
    return () => ctx.revert()
  }, [prog])
  const [title, text] = prepSteps[step]
  return (
    <section ref={sec} id="process" className="relative h-[100svh] overflow-hidden bg-choc text-pink-bg">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,#F58BC155_0%,transparent_60%)]" />
      <Scene3D className="absolute inset-0" camera={{ position: [0, 2.6, 8], fov: 34 }} fallback={<Logo className="text-5xl" tone="#F58BC1" />}>
        <Spin prog={prog} />
      </Scene3D>
      <div className="pointer-events-none absolute inset-x-0 top-0 px-5 pt-24 md:px-12 md:pt-28">
        <h2 className="font-cond text-[clamp(2.2rem,6vw,5.5rem)] uppercase leading-[.95]">Made with love.<br /><span className="text-pink">Served with chocolate.</span></h2>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-10 md:px-12 md:pb-14">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }} aria-live="polite">
            <p className="font-script text-3xl text-pink md:text-4xl">{title}</p>
            <p className="mt-1 max-w-sm text-sm text-pink-light/80 md:text-base">{text}</p>
          </motion.div>
        </AnimatePresence>
        <div className="mt-5 h-1 w-full max-w-sm overflow-hidden rounded-full bg-pink-bg/15"><div ref={bar} className="h-full origin-left scale-x-0 bg-pink" /></div>
      </div>
    </section>
  )
}
