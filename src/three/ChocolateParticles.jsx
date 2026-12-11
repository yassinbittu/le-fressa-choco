import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import { darkChunk, rand } from './materials'

function Chunk({ base, s, depth, rot }) {
  const g = useRef()
  useFrame(({ pointer }) => {
    g.current.position.x += (base[0] + pointer.x * depth - g.current.position.x) * 0.05
    g.current.position.y += (base[1] + pointer.y * depth * 0.6 - g.current.position.y) * 0.05
  })
  return (
    <group ref={g} position={base}>
      <Float speed={1.5 + depth} rotationIntensity={1.5} floatIntensity={1.2}>
        <mesh rotation={rot} scale={s} material={darkChunk}><dodecahedronGeometry args={[0.5, 0]} /></mesh>
      </Float>
    </group>
  )
}

export default function ChocolateParticles({ lite = false, speed = 0.6 }) {
  const items = useMemo(() => { const r = rand(21); return Array.from({ length: lite ? 7 : 14 }, () => ({ base: [(r() - 0.5) * 8, (r() - 0.4) * 5, (r() - 0.3) * 3.5 - 1], s: 0.12 + r() * 0.28, depth: 0.2 + r() * 1.2, rot: [r() * 3, r() * 3, r() * 3] })) }, [lite])
  return (
    <>
      {items.map((it, i) => <Chunk key={i} {...it} />)}
      <Sparkles count={lite ? 30 : 70} scale={[9, 6, 5]} size={4} speed={speed} color="#FFD6E9" opacity={0.9} />
    </>
  )
}
