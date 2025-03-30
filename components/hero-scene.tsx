"use client"

import { useRef, useEffect } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import { useScroll } from "@react-three/drei"
import * as THREE from "three"

export default function HeroScene() {
  const { viewport } = useThree()
  const scroll = useScroll()
  const gridRef = useRef<THREE.GridHelper | null>(null)
  const particlesRef = useRef<THREE.Points | null>(null)
  const torusRef = useRef<THREE.Mesh | null>(null)

  // Create particles
  const particleCount = 2000
  const positions = new Float32Array(particleCount * 3)
  const colors = new Float32Array(particleCount * 3)

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3
    positions[i3] = (Math.random() - 0.5) * 20
    positions[i3 + 1] = (Math.random() - 0.5) * 20
    positions[i3 + 2] = (Math.random() - 0.5) * 20

    colors[i3] = Math.random() * 0.5 + 0.5 // R
    colors[i3 + 1] = Math.random() * 0.5 + 0.5 // G
    colors[i3 + 2] = Math.random() // B
  }

  // Safe animation function to prevent errors
  useFrame((state, delta) => {
    try {
      const scrollOffset = scroll.offset || 0

      // Animate grid - keep original animation
      if (gridRef.current) {
        gridRef.current.position.y = -2 - scrollOffset * 5
        if (gridRef.current.material instanceof THREE.Material) {
          gridRef.current.material.opacity = 1 - scrollOffset * 2
        } else if (Array.isArray(gridRef.current.material)) {
          gridRef.current.material.forEach((mat) => {
            if (mat instanceof THREE.Material) {
              mat.opacity = 1 - scrollOffset * 2
            }
          })
        }
      }

      // Animate particles - keep original animation
      if (particlesRef.current) {
        particlesRef.current.rotation.y += delta * 0.05
        particlesRef.current.rotation.x += delta * 0.025
        particlesRef.current.position.y = -scrollOffset * 10
      }

      // Animate torus - keep original animation
      if (torusRef.current) {
        torusRef.current.rotation.x += delta * 0.2
        torusRef.current.rotation.y += delta * 0.3
        torusRef.current.position.y = 1 - scrollOffset * 5
        torusRef.current.scale.setScalar(Math.max(0.1, 1 - scrollOffset))
      }
    } catch (error) {
      console.error("Error in animation frame:", error)
    }
  })

  // Make sure materials are transparent
  useEffect(() => {
    if (gridRef.current) {
      if (gridRef.current.material instanceof THREE.Material) {
        gridRef.current.material.transparent = true
      } else if (Array.isArray(gridRef.current.material)) {
        gridRef.current.material.forEach((mat) => {
          if (mat instanceof THREE.Material) {
            mat.transparent = true
          }
        })
      }
    }
  }, [])

  return (
    <group>
      <gridHelper ref={gridRef} args={[50, 50, 0x8800ff, 0x444444]} position={[0, -2, 0]} />

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={particleCount} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={particleCount} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.05} vertexColors transparent opacity={0.8} />
      </points>

      <mesh ref={torusRef} position={[0, 1, 0]}>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <meshStandardMaterial color="#8800ff" emissive="#440088" roughness={0.3} metalness={0.8} />
      </mesh>
    </group>
  )
}

