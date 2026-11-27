import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, ContactShadows, AdaptiveDpr } from '@react-three/drei'
import * as THREE from 'three'
import { getGlowTexture, makeGlobeGeometry, isTouch, prefersReducedMotion } from './helpers'

// Global pointer (the canvas itself is pointer-events: none so the page stays clickable)
const pointer = { x: 0, y: 0 }

function usePointerTracking() {
  useEffect(() => {
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}

/* ───────────────────────── Particles ───────────────────────── */
function Particles({ count, speed }) {
  const ref = useRef()
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const palette = [new THREE.Color('#a78bfa'), new THREE.Color('#60a5fa'), new THREE.Color('#ffffff'), new THREE.Color('#c084fc')]
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 22
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(ph) * Math.cos(th)
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40
      positions[i * 3 + 2] = r * Math.cos(ph) - 8
      const c = palette[(Math.random() * palette.length) | 0]
      colors.set([c.r, c.g, c.b], i * 3)
    }
    return { positions, colors }
  }, [count])

  useFrame((_, dt) => {
    const p = ref.current
    p.rotation.y += dt * 0.012 * speed
    // parallax with scroll: particles drift up slower than content
    const sy = window.scrollY / window.innerHeight
    p.position.y = THREE.MathUtils.damp(p.position.y, sy * 1.6, 4, dt)
    p.rotation.x = THREE.MathUtils.damp(p.rotation.x, pointer.y * 0.05, 2, dt)
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ───────────────────────── Hero orbital core ───────────────────────── */
function OrbitalCore({ mobile, speed, shadows }) {
  const rig = useRef()
  const globe = useRef()
  const ring = useRef()
  const ring2 = useRef()
  const core = useRef()
  const coreMat = useRef()
  const sats = useRef()
  const { viewport } = useThree()

  const globeGeo = useMemo(() => makeGlobeGeometry(1.55, 14, 20, 72), [])
  const glow = useMemo(() => getGlowTexture(), [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime * speed
    const vh = window.innerHeight
    const progress = Math.min(window.scrollY / vh, 1.5) // 0 → hero, 1 → next section

    // Placement: right side on desktop, top-centre on mobile
    const baseX = mobile ? 0 : Math.min(viewport.width * 0.24, 3.4)
    const baseY = mobile ? viewport.height * 0.27 : 0
    const baseS = mobile ? Math.min(0.6, viewport.width / 7.2) : Math.min(1, viewport.width / 11)

    const tx = baseX + pointer.x * 0.25
    const ty = baseY + progress * 3.2 + pointer.y * 0.15
    const s = baseS * (1 - progress * 0.35)
    if (!rig.current.userData.placed) {
      // first frame: start in place instead of easing in from the origin
      rig.current.position.set(tx, ty, 0)
      rig.current.scale.setScalar(s)
      rig.current.userData.placed = true
    }
    rig.current.position.x = THREE.MathUtils.damp(rig.current.position.x, tx, 3, dt)
    rig.current.position.y = THREE.MathUtils.damp(rig.current.position.y, ty, 4, dt)
    rig.current.scale.setScalar(THREE.MathUtils.damp(rig.current.scale.x, s, 4, dt))

    // Tilt towards pointer
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, -pointer.y * 0.35, 2.5, dt)
    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, pointer.x * 0.5, 2.5, dt)

    globe.current.rotation.y = t * 0.12
    ring.current.rotation.z = t * 0.18
    ring2.current.rotation.z = -t * 0.1
    sats.current.rotation.y = t * 0.35
    core.current.rotation.x = t * 0.3
    core.current.rotation.y = t * 0.22
    const pulse = 1 + Math.sin(t * 1.6) * 0.04
    core.current.scale.setScalar(pulse)
    coreMat.current.emissiveIntensity = 1.1 + Math.sin(t * 1.6) * 0.25

    // Fade as we scroll away
    rig.current.visible = progress < 1.45
  })

  return (
    <group ref={rig}>
      {/* soft back glow */}
      <sprite scale={[6.5, 6.5, 1]} position={[0, 0, -1]}>
        <spriteMaterial map={glow} color="#7c3aed" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>

      {/* lat/long globe */}
      <lineSegments ref={globe} geometry={globeGeo}>
        <lineBasicMaterial color="#a78bfa" transparent opacity={0.32} depthWrite={false} />
      </lineSegments>

      {/* faceted glowing core */}
      <mesh ref={core} castShadow>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial
          ref={coreMat}
          color="#6d28d9"
          emissive="#8b5cf6"
          emissiveIntensity={1.1}
          roughness={0.25}
          metalness={0.6}
          flatShading
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.78, 1]} />
        <meshBasicMaterial color="#c4b5fd" wireframe transparent opacity={0.25} />
      </mesh>
      <sprite scale={[2.4, 2.4, 1]}>
        <spriteMaterial map={glow} color="#c4b5fd" transparent opacity={0.65} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>

      {/* orbit rings */}
      <group rotation={[Math.PI / 2.35, 0.25, 0]}>
        <mesh ref={ring}>
          <torusGeometry args={[2.45, 0.018, 12, 200]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.9} />
        </mesh>
        <mesh>
          <torusGeometry args={[2.45, 0.09, 12, 200]} />
          <meshBasicMaterial color="#7c3aed" transparent opacity={0.16} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      </group>
      <group rotation={[1.05, -0.7, 0.55]}>
        <mesh ref={ring2}>
          <torusGeometry args={[2.05, 0.008, 8, 160]} />
          <meshBasicMaterial color="#60a5fa" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* satellites */}
      <group ref={sats} rotation={[0.35, 0, 0.2]}>
        <mesh position={[2.45, 0, 0]}>
          <octahedronGeometry args={[0.11]} />
          <meshStandardMaterial color="#e9d5ff" emissive="#a78bfa" emissiveIntensity={2} />
        </mesh>
        <mesh position={[-1.6, 0.9, 1.2]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#93c5fd" />
        </mesh>
        <mesh position={[0.4, -1.1, -1.9]}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshStandardMaterial color="#c4b5fd" emissive="#7c3aed" emissiveIntensity={1.5} />
        </mesh>
      </group>

      {shadows && (
        <ContactShadows position={[0, -2.6, 0]} opacity={0.55} scale={7} blur={2.6} far={4} color="#2e1065" resolution={256} frames={Infinity} />
      )}
    </group>
  )
}

/* ───────────────────────── Floating geometry ───────────────────────── */
const shapes = [
  { pos: [-5.6, 2.4, -3], geo: 'torusKnot', color: '#8b5cf6', s: 0.38 },
  { pos: [-4.2, -2.6, -2], geo: 'octa', color: '#3b82f6', s: 0.45 },
  { pos: [6.2, -2.9, -4], geo: 'ico', color: '#a78bfa', s: 0.5 },
  { pos: [-6.5, -7.5, -5], geo: 'torus', color: '#60a5fa', s: 0.55 },
  { pos: [6.8, -9.5, -4], geo: 'octa', color: '#c084fc', s: 0.5 },
  { pos: [-5.5, -14, -5], geo: 'ico', color: '#818cf8', s: 0.6 },
  { pos: [5.8, -18, -4], geo: 'torusKnot', color: '#a78bfa', s: 0.4 },
]

function Shape({ geo, color, s }) {
  const g =
    geo === 'torusKnot' ? <torusKnotGeometry args={[0.6, 0.18, 96, 12]} /> :
    geo === 'octa' ? <octahedronGeometry args={[0.8, 0]} /> :
    geo === 'torus' ? <torusGeometry args={[0.6, 0.22, 16, 48]} /> :
    <icosahedronGeometry args={[0.75, 0]} />
  return (
    <mesh scale={s}>
      {g}
      <meshPhysicalMaterial
        color={color}
        roughness={0.18}
        metalness={0.55}
        clearcoat={1}
        clearcoatRoughness={0.2}
        emissive={color}
        emissiveIntensity={0.18}
        flatShading
      />
    </mesh>
  )
}

function FloatingShapes({ mobile, speed }) {
  const group = useRef()
  useFrame((_, dt) => {
    // shapes travel with the page (slightly slower) to give depth while scrolling
    const sy = window.scrollY / window.innerHeight
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, sy * 4.6, 5, dt)
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, pointer.x * -0.3, 2, dt)
  })
  const list = mobile ? shapes.filter((_, i) => i % 2 === 0) : shapes
  return (
    <group ref={group}>
      {list.map((sh, i) => (
        <Float key={i} position={sh.pos} speed={1.2 * speed} rotationIntensity={1.2} floatIntensity={1.4}>
          <Shape {...sh} />
        </Float>
      ))}
    </group>
  )
}

/* ───────────────────────── Canvas ───────────────────────── */
export default function BackgroundScene() {
  usePointerTracking()
  const mobile = typeof window !== 'undefined' && (window.innerWidth < 768 || isTouch())
  const reduced = prefersReducedMotion()
  const speed = reduced ? 0.15 : 1

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <Canvas
        dpr={mobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
      >
        <AdaptiveDpr pixelated={false} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#e9d5ff" />
        <pointLight position={[-6, 2, 4]} intensity={40} color="#7c3aed" />
        <pointLight position={[6, -3, 3]} intensity={30} color="#3b82f6" />
        <Particles count={mobile ? 700 : 1800} speed={speed} />
        <OrbitalCore mobile={mobile} speed={speed} shadows={!mobile} />
        <FloatingShapes mobile={mobile} speed={speed} />
      </Canvas>
    </div>
  )
}
