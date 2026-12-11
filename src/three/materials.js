import * as THREE from 'three'
export const clamp01 = (x) => Math.min(1, Math.max(0, x))
export const seg = (p, a, b) => clamp01((p - a) / (b - a))
export const ease = (t) => 1 - Math.pow(1 - t, 3)
export const bounce = (t) => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375; return n * (t -= 2.625 / d) * t + 0.984375 }
export const rand = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647)
export const chocolate = new THREE.MeshPhysicalMaterial({ color: '#2b0e09', roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08 })
export const brownie = new THREE.MeshStandardMaterial({ color: '#4b2117', roughness: 0.95, flatShading: true })
export const darkChunk = new THREE.MeshPhysicalMaterial({ color: '#3a160f', roughness: 0.35, clearcoat: 0.6, flatShading: true })
