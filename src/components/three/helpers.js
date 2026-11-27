import * as THREE from 'three'

let glowTex = null
/** Soft radial sprite used for additive glows (cheap alternative to bloom). */
export function getGlowTexture() {
  if (glowTex) return glowTex
  const size = 128
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,255,255,0.45)')
  g.addColorStop(0.6, 'rgba(255,255,255,0.08)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  glowTex = new THREE.CanvasTexture(c)
  glowTex.colorSpace = THREE.SRGBColorSpace
  return glowTex
}

/** Latitude / longitude line-segment globe (cleaner than triangle wireframe). */
export function makeGlobeGeometry(radius = 1, lat = 12, lon = 18, seg = 64) {
  const pts = []
  for (let i = 1; i < lat; i++) {
    const phi = (i / lat) * Math.PI
    const y = Math.cos(phi) * radius
    const r = Math.sin(phi) * radius
    for (let j = 0; j < seg; j++) {
      const a1 = (j / seg) * Math.PI * 2
      const a2 = ((j + 1) / seg) * Math.PI * 2
      pts.push(Math.cos(a1) * r, y, Math.sin(a1) * r, Math.cos(a2) * r, y, Math.sin(a2) * r)
    }
  }
  for (let i = 0; i < lon; i++) {
    const th = (i / lon) * Math.PI * 2
    for (let j = 0; j < seg; j++) {
      const p1 = (j / seg) * Math.PI
      const p2 = ((j + 1) / seg) * Math.PI
      pts.push(
        Math.sin(p1) * Math.cos(th) * radius, Math.cos(p1) * radius, Math.sin(p1) * Math.sin(th) * radius,
        Math.sin(p2) * Math.cos(th) * radius, Math.cos(p2) * radius, Math.sin(p2) * Math.sin(th) * radius,
      )
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
  return geo
}

export const isTouch = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
