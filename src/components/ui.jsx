import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Heart } from 'lucide-react'

export const useIsMobile = () => {
  const [m, setM] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(max-width:768px)').matches)
  useEffect(() => { const q = matchMedia('(max-width:768px)'), f = () => setM(q.matches); q.addEventListener('change', f); return () => q.removeEventListener('change', f) }, [])
  return m
}

export const Logo = ({ className = '', tone = '#35120F' }) => (
  <span className={`font-display font-black leading-[.88] inline-block ${className}`} style={{ color: tone }}>
    <span className="block text-[.32em] ml-[.15em]">le</span>fressa<br />&amp;choco
  </span>
)

export function Lines({ lines, className = '', delay = 0, as: Tag = 'h2' }) {
  return (
    <Tag className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[.1em] -mb-[.1em]">
          <motion.span className="block" initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.9, delay: delay + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}>{l}</motion.span>
        </span>
      ))}
    </Tag>
  )
}

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}>{children}</motion.div>
)

export function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(), x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16 }), sy = useSpring(y, { stiffness: 220, damping: 16 })
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy, display: 'inline-block' }}
      onMouseMove={(e) => { const r = ref.current.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength) }}
      onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.div>
  )
}

export const Btn = ({ href, variant = 'choc', className = '', children, ...p }) => (
  <Magnetic><a href={href} className={`btn btn-${variant} ${className}`} {...p}>{children}</a></Magnetic>
)

export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 260, damping: 28 }), sy = useSpring(y, { stiffness: 260, damping: 28 })
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches) return
    setOn(true)
    const m = (e) => { x.set(e.clientX); y.set(e.clientY) }
    addEventListener('mousemove', m); return () => removeEventListener('mousemove', m)
  }, [x, y])
  if (!on) return null
  return <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] -ml-5 -mt-5 h-10 w-10 rounded-full bg-pink/40 mix-blend-multiply" style={{ x: sx, y: sy }} />
}

const H = [[6, 0, 9], [18, 3, 14], [31, 6, 11], [47, 1, 16], [60, 5, 10], [73, 2, 13], [86, 7, 15], [94, 4, 9]]
export const Hearts = ({ color = '#FFF0F6' }) => (
  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
    {H.map(([l, d, s], i) => <Heart key={i} className="heart" style={{ left: `${l}%`, animationDuration: `${12 + s / 2}s`, animationDelay: `${d}s` }} size={s + 8} fill={color} color={color} strokeWidth={0} />)}
  </div>
)

const D = [[3, 38], [11, 70], [19, 46], [27, 92], [36, 52], [44, 74], [53, 42], [61, 86], [70, 50], [78, 66], [87, 40], [95, 78]]
// Chocolate-drip divider. Place at the top of a section: the previous colour drips into it.
export const Drip = ({ color = '#35120F', className = '' }) => (
  <div aria-hidden className={`pointer-events-none relative z-10 h-0 w-full ${className}`}>
    <svg viewBox="0 0 1000 110" preserveAspectRatio="none" className="absolute left-0 top-[-1px] block h-14 w-full md:h-24">
      <rect width="1000" height="30" fill={color} />
      {D.map(([x, l], i) => <rect key={i} x={x * 10 - 12} y="20" width="24" height={l} rx="12" fill={color} />)}
      <path d="M0 28 Q125 55 250 28 T500 28 T750 28 T1000 28 V0 H0Z" fill={color} />
    </svg>
  </div>
)

export const Instagram = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
  </svg>
)
