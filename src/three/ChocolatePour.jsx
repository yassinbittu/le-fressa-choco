import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { chocolate } from './materials'
import { seg } from './materials'

// A falling chocolate stream. Active while progress is within [from,to].
export default function ChocolatePour({ progress, from, to, target, top = 4.8, r = 0.09 }) {
  const g = useRef(), s = useRef(), tip = useRef()
  useFrame(({ clock }) => {
    const p = progress.current, w = to - from
    const a = seg(p, from, from + w * 0.25), b = seg(p, to - w * 0.25, to)
    const front = top - a * (top - target), tail = top - b * (top - target)
    const len = Math.max(0, tail - front)
    g.current.visible = len > 0.01
    s.current.position.y = (tail + front) / 2
    const wob = 1 + Math.sin(clock.elapsedTime * 18) * 0.06
    s.current.scale.set(wob, len, wob)
    tip.current.position.y = front
    tip.current.scale.setScalar(a < 1 ? 1.3 : 1.1 + Math.sin(clock.elapsedTime * 14) * 0.12)
  })
  return (
    <group ref={g} visible={false}>
      <mesh ref={s} material={chocolate}><cylinderGeometry args={[r, r * 0.85, 1, 14]} /></mesh>
      <mesh ref={tip} material={chocolate}><sphereGeometry args={[r * 1.05, 14, 10]} /></mesh>
    </group>
  )
}
