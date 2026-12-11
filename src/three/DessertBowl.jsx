import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import ChocolatePour from './ChocolatePour'
import { seg, ease, bounce, rand, chocolate, brownie, darkChunk } from './materials'

const FULL = { current: 1 }

function logoTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 460
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
  const draw = () => {
    const x = c.getContext('2d'); x.clearRect(0, 0, 1024, 460); x.fillStyle = '#35120F'
    x.textAlign = 'center'; x.font = '900 190px Fraunces, serif'
    x.fillText('fressa', 512, 215); x.fillText('&choco', 512, 395)
    x.textAlign = 'left'; x.font = '900 64px Fraunces, serif'; x.fillText('le', 200, 85); t.needsUpdate = true
  }
  draw(); document.fonts?.load('900 100px Fraunces').then(draw).catch(() => {})
  return t
}

/** Procedural dessert bowl. `progress` is a ref {current: 0..1} that scripts the preparation:
 *  .04-.26 sauce · .26-.5 brownie · .52-.7 scoop · .74-.94 topping. Default = finished dessert. */
export default function DessertBowl({ progress = FULL, scoop = '#9b6b53', lite = false, around = false, ...props }) {
  const sauce = useRef(), crumbs = useRef(), sc = useRef(), cap = useRef()
  const cup = useMemo(() => new THREE.LatheGeometry([[0, -0.9], [0.78, -0.9], [0.82, -0.86], [1.25, 0.2], [1.3, 0.24], [1.26, 0.26], [1.2, 0.2], [0.74, -0.82], [0, -0.82]].map(([x, y]) => new THREE.Vector2(x, y)), 56), [])
  const capGeo = useMemo(() => new THREE.SphereGeometry(0.665, 40, 24, 0, Math.PI * 2, 0, 1.4).translate(0, -0.665, 0), [])
  const tex = useMemo(logoTexture, [])
  const bits = useMemo(() => { const r = rand(7); return Array.from({ length: lite ? 26 : 46 }, () => { const a = r() * 6.283, rad = Math.sqrt(r()) * 1.05, s = 0.1 + r() * 0.12; return { a, rad, s, y: 0.1 + (1 - rad / 1.1) * 0.5 + s * 0.3, d: r(), rot: [r() * 3, r() * 3, r() * 3] } }) }, [lite])
  const drips = useMemo(() => { const r = rand(3); return Array.from({ length: 9 }, (_, i) => ({ a: (i / 9) * 6.283 + r() * 0.3, l: 0.18 + r() * 0.4 })) }, [])
  const outer = useMemo(() => { const r = rand(11); return Array.from({ length: lite ? 7 : 12 }, () => { const a = r() * 6.283, d = 1.6 + r() * 0.9; return { x: Math.cos(a) * d, z: Math.sin(a) * d, s: 0.08 + r() * 0.1, rot: [r() * 3, r() * 3, r() * 3] } }) }, [lite])

  useFrame(() => {
    const p = progress.current
    const lvl = ease(seg(p, 0.04, 0.26)), sy = -0.55 + lvl * 0.67
    sauce.current.visible = lvl > 0; sauce.current.position.y = sy
    const k = ((0.8 + (sy + 0.82) * 0.4) / 1.2) * 0.98; sauce.current.scale.set(k, 1, k)
    crumbs.current.children.forEach((m, i) => {
      const b = bits[i], t = ease(seg(p, 0.26 + b.d * 0.2, 0.38 + b.d * 0.2))
      m.visible = t > 0
      m.position.set(Math.cos(b.a) * b.rad, b.y + (1 - t) * 3.5, Math.sin(b.a) * b.rad)
      m.rotation.set(b.rot[0] + (1 - t) * 4, b.rot[1] + (1 - t) * 3, b.rot[2])
    })
    const st = seg(p, 0.52, 0.7); sc.current.visible = st > 0
    sc.current.position.y = 0.62 + (1 - bounce(st)) * 3.6
    const ct = ease(seg(p, 0.74, 0.94)); cap.current.visible = ct > 0
    cap.current.scale.set(0.3 + 0.7 * ct, ct, 0.3 + 0.7 * ct)
  })

  return (
    <group {...props}>
      <mesh geometry={cup}><meshPhysicalMaterial color="#F58BC1" roughness={0.45} clearcoat={0.3} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.24, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[1.28, 0.045, 12, 64]} /><meshStandardMaterial color="#FFF0F6" roughness={0.5} /></mesh>
      <mesh position={[0, -0.36, 0]} rotation-y={0}>
        <cylinderGeometry args={[1.176, 0.893, 0.7, 32, 1, true, -0.8, 1.6]} />
        <meshStandardMaterial map={tex} transparent roughness={0.6} />
      </mesh>
      <mesh ref={sauce} material={chocolate} visible={false}><cylinderGeometry args={[1.2, 1.2, 0.08, 40]} /></mesh>
      <group ref={crumbs}>
        {bits.map((b, i) => <mesh key={i} material={i % 4 ? brownie : darkChunk} scale={b.s * 1.6} visible={false}><dodecahedronGeometry args={[0.5, 0]} /></mesh>)}
      </group>
      <group ref={sc} visible={false}>
        <mesh><sphereGeometry args={[0.62, 40, 30]} /><meshStandardMaterial color={scoop} roughness={0.55} /></mesh>
        <group ref={cap} position={[0, 0.655, 0]} visible={false}>
          <mesh geometry={capGeo} material={chocolate} />
          {drips.map((d, i) => (
            <group key={i} position={[Math.sin(d.a) * 0.645, -0.55, Math.cos(d.a) * 0.645]}>
              <mesh position={[0, -d.l / 2, 0]} material={chocolate}><capsuleGeometry args={[0.05, d.l, 4, 8]} /></mesh>
            </group>
          ))}
        </group>
      </group>
      <ChocolatePour progress={progress} from={0.02} to={0.27} target={0.1} />
      <ChocolatePour progress={progress} from={0.72} to={0.92} target={1.3} />
      {around && outer.map((o, i) => <mesh key={i} position={[o.x, -0.82 + o.s, o.z]} rotation={o.rot} scale={o.s * 2} material={i % 3 ? darkChunk : brownie}><dodecahedronGeometry args={[0.5, 0]} /></mesh>)}
    </group>
  )
}
