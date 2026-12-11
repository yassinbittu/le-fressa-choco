import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'
import Scene3D from '../three/Scene3D'
import DessertBowl from '../three/DessertBowl'
import ChocolateParticles from '../three/ChocolateParticles'
import { Logo } from './ui'

function Rig({ lite }) {
  const g = useRef()
  useFrame(({ pointer, clock }, dt) => {
    const t = clock.elapsedTime
    g.current.rotation.y = MathUtils.damp(g.current.rotation.y, pointer.x * 0.7 + Math.sin(t * 0.4) * 0.3, 3, dt)
    g.current.rotation.x = MathUtils.damp(g.current.rotation.x, -pointer.y * 0.18, 3, dt)
    g.current.position.y = Math.sin(t * 1.2) * 0.06
  })
  return <group ref={g}><DessertBowl around lite={lite} scale={1.15} /></group>
}

export default function ChocolateScene({ lite }) {
  return (
    <Scene3D className="h-full w-full" camera={{ position: [0, 1.8, 7.2], fov: 34 }} fallback={<Logo className="text-6xl" />}>
      <Rig lite={lite} />
      <ChocolateParticles lite={lite} />
    </Scene3D>
  )
}
