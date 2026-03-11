"use client"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"

function Particles({ count = 500 }) {
  const mesh = useRef<THREE.Points>(null)
  const light = useRef<THREE.PointLight>(null)
  const timeRef = useRef(0)

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    const color = new THREE.Color()

    for (let i = 0; i < count; i++) {
      const i3 = i * 3

      // Spread particles in a wide area
      positions[i3] = (Math.random() - 0.5) * 30
      positions[i3 + 1] = (Math.random() - 0.5) * 30
      positions[i3 + 2] = (Math.random() - 0.5) * 20

      // Orange to white gradient colors
      const hue = 0.06 + Math.random() * 0.04 // Orange hue range
      const saturation = 0.4 + Math.random() * 0.6
      const lightness = 0.4 + Math.random() * 0.4
      color.setHSL(hue, saturation, lightness)

      colors[i3] = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b

      sizes[i] = Math.random() * 2 + 0.5
    }

    return { positions, colors, sizes }
  }, [count])

  useFrame((_, delta) => {
    if (!mesh.current) return
    timeRef.current += delta

    // Slow rotation
    mesh.current.rotation.y = timeRef.current * 0.02
    mesh.current.rotation.x = Math.sin(timeRef.current * 0.01) * 0.1

    // Update particle positions for floating effect
    const positions = mesh.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3 + 1] += Math.sin(timeRef.current + i * 0.1) * 0.001
    }
    mesh.current.geometry.attributes.position.needsUpdate = true

    // Light follows mouse-ish pattern
    if (light.current) {
      light.current.position.x = Math.sin(timeRef.current * 0.5) * 5
      light.current.position.y = Math.cos(timeRef.current * 0.3) * 5
    }
  })

  return (
    <>
      <pointLight ref={light} distance={20} intensity={3} color="#f97316" />
      <points ref={mesh}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={particles.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={count}
            array={particles.colors}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={count}
            array={particles.sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          vertexColors
          transparent
          opacity={0.6}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </>
  )
}

function FloatingOrbs() {
  const group = useRef<THREE.Group>(null)
  const timeRef = useRef(0)

  useFrame((_, delta) => {
    if (!group.current) return
    timeRef.current += delta
    group.current.rotation.y = timeRef.current * 0.05
  })

  return (
    <group ref={group}>
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2
        const radius = 8 + Math.random() * 4
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              (Math.random() - 0.5) * 6,
              Math.sin(angle) * radius
            ]}
          >
            <sphereGeometry args={[0.1 + Math.random() * 0.15, 16, 16]} />
            <meshBasicMaterial
              color="#f97316"
              transparent
              opacity={0.3 + Math.random() * 0.3}
            />
          </mesh>
        )
      })}
    </group>
  )
}

export function ParticleField() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.1} />
        <Particles count={400} />
        <FloatingOrbs />
      </Canvas>
    </div>
  )
}
