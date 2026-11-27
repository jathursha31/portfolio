import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, Float, Line } from '@react-three/drei'
import * as THREE from 'three'
import { getGlowTexture, prefersReducedMotion } from './helpers'

/**
 * A constellation: one node per skill group orbiting a central core.
 * The active group's node swells and a beam links it to the core.
 */
function Node({ group, index, total, active, onSelect, speed }) {
  const ref = useRef()
  const mesh = useRef()
  const glow = useMemo(() => getGlowTexture(), [])
  const base = (index / total) * Math.PI * 2
  const radius = 2.25
  const tilt = (index % 2 ? 1 : -1) * 0.45

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime * 0.18 * speed + base
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t * 1.0) * tilt, Math.sin(t) * radius)
    const target = active ? 1.6 : 1
    mesh.current.scale.setScalar(THREE.MathUtils.damp(mesh.current.scale.x, target, 6, dt))
    mesh.current.rotation.y += dt * 0.6
    mesh.current.rotation.x += dt * 0.3
  })

  return (
    <group ref={ref}>
      <mesh
        ref={mesh}
        onClick={(e) => { e.stopPropagation(); onSelect(group.id) }}
        onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { document.body.style.cursor = '' }}
      >
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial color={group.color} emissive={group.color} emissiveIntensity={active ? 1.4 : 0.5} roughness={0.2} metalness={0.5} flatShading />
      </mesh>
      <sprite scale={active ? [1.6, 1.6, 1] : [0.9, 0.9, 1]}>
        <spriteMaterial map={glow} color={group.color} transparent opacity={active ? 0.9 : 0.45} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <Html center distanceFactor={7} position={[0, 0.48, 0]} zIndexRange={[10, 0]}>
        <button
          type="button"
          onClick={() => onSelect(group.id)}
          className={`whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[11px] tracking-widest transition-colors ${
            active ? 'border-white/40 bg-white/15 text-white' : 'border-white/10 bg-black/40 text-white/60 hover:text-white'
          }`}
        >
          {group.code}
        </button>
      </Html>
      <Beam active={active} color={group.color} />
    </group>
  )
}

// beam from node back to origin (in parent space we draw from node pos to centre)
function Beam({ active, color }) {
  const line = useRef()
  useFrame(() => {
    if (!line.current) return
    const p = line.current.parent.position
    // points are in node-local space: node → world origin
    line.current.geometry.setPositions([0, 0, 0, -p.x, -p.y, -p.z])
  })
  if (!active) return null
  return <Line ref={line} points={[[0, 0, 0], [0, 0, 0]]} color={color} lineWidth={1.5} transparent opacity={0.8} />
}

function Core({ speed }) {
  const ref = useRef()
  const glow = useMemo(() => getGlowTexture(), [])
  useFrame((s, dt) => {
    ref.current.rotation.y += dt * 0.25 * speed
    ref.current.rotation.z += dt * 0.1 * speed
  })
  return (
    <group>
      <group ref={ref}>
        <mesh>
          <icosahedronGeometry args={[0.68, 0]} />
          <meshStandardMaterial color="#1e1b4b" emissive="#4c1d95" emissiveIntensity={0.6} metalness={0.8} roughness={0.25} flatShading />
        </mesh>
        <mesh scale={1.25}>
          <icosahedronGeometry args={[0.68, 1]} />
          <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.22} />
        </mesh>
      </group>
      <sprite scale={[3.5, 3.5, 1]}>
        <spriteMaterial map={glow} color="#7c3aed" transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.24, 2.27, 128]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

// Keep the whole orbit in frame regardless of the container's aspect ratio
function CameraFit() {
  const { camera, size } = useThree()
  const aspect = size.width / size.height
  camera.position.z = aspect < 1 ? 9.2 : aspect < 1.4 ? 7.6 : 6.6
  camera.updateProjectionMatrix()
  return null
}

function Rig({ children }) {
  const ref = useRef()
  useFrame((state, dt) => {
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, 0.35 - state.pointer.y * 0.25, 3, dt)
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, state.pointer.x * 0.4, 3, dt)
  })
  return <group ref={ref}>{children}</group>
}

export default function SkillsScene({ groups, active, onSelect, running = true }) {
  const speed = prefersReducedMotion() ? 0.15 : 1
  return (
    <Canvas frameloop={running ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0.6, 6.4], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 4]} intensity={30} color="#c4b5fd" />
      <pointLight position={[-4, -2, 2]} intensity={20} color="#3b82f6" />
      <CameraFit />
      <Rig>
        <Float speed={1.2 * speed} floatIntensity={0.5} rotationIntensity={0.1}>
          <Core speed={speed} />
          {groups.map((g, i) => (
            <Node key={g.id} group={g} index={i} total={groups.length} active={active === g.id} onSelect={onSelect} speed={speed} />
          ))}
        </Float>
      </Rig>
    </Canvas>
  )
}
