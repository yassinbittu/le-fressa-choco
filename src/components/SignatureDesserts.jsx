import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useFrame } from '@react-three/fiber'
import { OrbitControls, Sparkles } from '@react-three/drei'
import { useRef } from 'react'
import { MathUtils } from 'three'
import Scene3D from '../three/Scene3D'
import DessertBowl from '../three/DessertBowl'
import { Drip, Lines, Logo, useIsMobile } from './ui'
import { desserts } from '../data/content'

function Lift({ hover, children }) {
  const g = useRef()
  useFrame((_, dt) => { g.current.position.y = MathUtils.damp(g.current.position.y, hover ? 0.3 : 0, 5, dt) })
  return <group ref={g}>{children}</group>
}

export default function SignatureDesserts() {
  const [i, setI] = useState(0), [open, setOpen] = useState(false), [hover, setHover] = useState(false)
  const lite = useIsMobile(), d = desserts[i]
  return (
    <section id="menu" className="relative px-5 pb-28 pt-24 transition-colors duration-700 md:px-8 md:pb-36" style={{ background: d.bg }}>
      <div className="mx-auto max-w-7xl">
        <Lines className="font-display text-[clamp(2.4rem,6vw,5rem)] font-black leading-[.95]" lines={['Our signature', 'desserts.']} />
        <p className="mt-3 max-w-md text-sm text-choc-2">Demo selection. Names, descriptions and prices are placeholders until the real menu is added.</p>
        <div className="mt-10 grid items-center gap-6 md:grid-cols-[1fr_1.1fr]">
          <ul className="order-2 md:order-1">
            {desserts.map((x, k) => (
              <li key={x.id} className="border-b border-choc/20">
                <button onMouseEnter={() => { setI(k); setOpen(false) }} onClick={() => { setI(k); setOpen(false) }} onFocus={() => setI(k)} aria-pressed={k === i}
                  className={`group flex w-full items-baseline justify-between gap-4 py-4 text-left transition-all duration-500 ${k === i ? 'pl-4 text-choc' : 'text-choc/45 hover:text-choc/80'}`}>
                  <span className="font-display text-2xl font-black md:text-4xl">{x.name}</span>
                  <span className="text-xs font-bold tracking-widest">{x.price}</span>
                </button>
                <AnimatePresence initial={false}>
                  {k === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-4">
                      <p className="max-w-sm pb-3 text-choc-2">{x.desc}</p>
                      <button onClick={() => setOpen(!open)} className="mb-4 text-sm font-bold underline underline-offset-4">{open ? 'Hide details' : 'View details'}</button>
                      {open && <p className="mb-4 rounded-2xl bg-white/60 p-4 text-sm">Ingredients, size and allergen details will be added once the owner shares the final menu.</p>}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
          <div className="order-1 md:order-2" onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
            <Scene3D className="h-[46svh] md:h-[70svh]" camera={{ position: [0, 2, 7], fov: 33 }} fallback={<Logo className="text-5xl" />}>
              <Lift hover={hover}><DessertBowl scoop={d.scoop} lite={lite} around scale={1.1} /></Lift>
              <Sparkles count={lite ? 25 : 60} scale={[7, 5, 4]} size={4} speed={hover ? 2.5 : 0.5} color="#F58BC1" />
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2.2} minPolarAngle={1.1} maxPolarAngle={1.7} />
            </Scene3D>
          </div>
        </div>
      </div>
      <Drip color={d.bg} className="!absolute bottom-0 translate-y-full" />
    </section>
  )
}
