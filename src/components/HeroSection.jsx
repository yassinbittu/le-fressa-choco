import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { Btn, Hearts, useIsMobile } from './ui'
const ChocolateScene = lazy(() => import('./ChocolateScene'))

const up = (d) => ({ initial: { y: '110%' }, animate: { y: 0 }, transition: { duration: 1, delay: d, ease: [0.2, 0.8, 0.2, 1] } })

export default function HeroSection() {
  const lite = useIsMobile()
  return (
    <section id="home" className="relative overflow-hidden bg-[radial-gradient(circle_at_70%_50%,#FFB3D9_0%,#F58BC1_65%)]">
      <Hearts color="#FFF0F6" />
      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-0 px-5 pt-24 md:grid-cols-[1.05fr_1fr] md:px-8 md:pt-16">
        <div className="relative z-10 pb-4 md:pb-0">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[.22em]"><span className="h-px w-10 bg-choc" />FRESHLY CRAFTED WITH LOVE</motion.p>
          <h1 className="font-cond text-[clamp(3.4rem,10.5vw,9rem)] uppercase leading-[.92]">
            <span className="block overflow-hidden"><motion.span className="block text-choc" {...up(0.4)}>Less noise.</motion.span></span>
            <span className="block overflow-hidden"><motion.span className="block text-white" {...up(0.55)}>More chocolate.</motion.span></span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }} className="mt-5 max-w-md font-script text-3xl leading-tight text-choc md:text-4xl">Every bowl has a story, and we are ready to share ours.</motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8 }} className="mt-7 flex flex-wrap gap-3">
            <Btn href="#menu" variant="choc">EXPLORE OUR MENU</Btn>
            <Btn href="#story" variant="white">DISCOVER OUR STORY</Btn>
          </motion.div>
        </div>
        <div className="relative h-[58svh] md:h-[92svh]">
          <Suspense fallback={null}><ChocolateScene lite={lite} /></Suspense>
        </div>
      </div>
      <div className="relative z-20 overflow-hidden bg-choc py-4 text-cream" aria-hidden>
        <div className="marquee flex w-max gap-12 whitespace-nowrap text-sm font-bold tracking-[.2em]">
          {Array.from({ length: 12 }).map((_, i) => <span key={i}>CAKE BOWLS &nbsp;♥&nbsp; DESSERTS &nbsp;♥&nbsp; &amp; MORE &nbsp;♥&nbsp; FOLLOW FOR SWEET UPDATES!</span>)}
        </div>
      </div>
    </section>
  )
}
