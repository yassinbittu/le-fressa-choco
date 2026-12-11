import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'

export const hasWebGL = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false } }

export function Studio() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} />
      <pointLight position={[-4, 2, 3]} intensity={25} color="#ff9fd0" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -4]} scale={[10, 4, 1]} />
        <Lightformer intensity={2} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} color="#ffd6e9" />
        <Lightformer intensity={2.5} position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} />
      </Environment>
    </>
  )
}

// WebGL-safe canvas wrapper with graceful fallback.
export default function Scene3D({ children, className = '', camera, shadow = true, fallback, ...rest }) {
  const [ok] = useState(hasWebGL)
  if (!ok) return <div className={`${className} grid place-items-center`}>{fallback}</div>
  return (
    <div className={className}>
      <Canvas dpr={[1, 1.6]} camera={camera} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} {...rest}>
        <Studio />
        {children}
        {shadow && <ContactShadows position={[0, -0.92, 0]} opacity={0.4} scale={14} blur={3.2} far={3} resolution={256} color="#35120F" />}
      </Canvas>
    </div>
  )
}
