import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Btn, Logo } from './ui'
import { waLink } from '../data/content'

const links = [['Home', 'home'], ['Our Story', 'story'], ['Menu', 'menu'], ['Gallery', 'gallery'], ['Contact', 'contact']]

export default function Navbar() {
  const [s, setS] = useState(false), [o, setO] = useState(false)
  useEffect(() => { const f = () => setS(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${s ? 'bg-pink-light/60 shadow-[0_10px_30px_-14px_#35120f55] backdrop-blur-xl' : ''}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8" aria-label="Main">
          <a href="#home" aria-label="Le Fressa & Choco home"><Logo className="text-2xl" /></a>
          <ul className="hidden gap-9 md:flex">{links.map(([l, id]) => <li key={id}><a className="ulink" href={`#${id}`}>{l}</a></li>)}</ul>
          <div className="flex items-center gap-3">
            <span className="hidden sm:block"><Btn href={waLink} variant="choc" className="!py-3">ORDER NOW</Btn></span>
            <button className="relative z-[60] grid h-11 w-11 place-items-center md:hidden" onClick={() => setO(!o)} aria-label="Toggle menu" aria-expanded={o}>{o ? <X /> : <Menu />}</button>
          </div>
        </nav>
      </header>
      <AnimatePresence>
        {o && (
          <motion.div className="fixed inset-0 z-[55] flex flex-col justify-center gap-5 bg-pink px-8 md:hidden" initial={{ clipPath: 'circle(0% at 90% 5%)' }} animate={{ clipPath: 'circle(150% at 90% 5%)' }} exit={{ clipPath: 'circle(0% at 90% 5%)' }} transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}>
            {links.map(([l, id], i) => (
              <motion.a key={id} href={`#${id}`} onClick={() => setO(false)} className="font-display text-5xl font-black" initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.07 }}>{l}</motion.a>
            ))}
            <Btn href={waLink} variant="choc" onClick={() => setO(false)}>ORDER NOW</Btn>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
