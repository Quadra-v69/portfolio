"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export default function MouseEffects() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 300 }
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  const [particlesData, setParticlesData] = useState(
    Array.from({ length: 15 }).map((_, i) => ({
      damping: 25 - i,
      stiffness: 300 - i * 10,
      scale: 1 - i * 0.05,
      opacity: 1 - i * 0.05,
    })),
  )

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Update the motion values with current mouse position
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [mouseX, mouseY])

  // Create multiple floating particles that follow the mouse
  const particles = particlesData.map((data, i) => {
    const delay = i * 0.05
    const springParticleX = useSpring(springX, { damping: data.damping, stiffness: data.stiffness, restDelta: 0.001 })
    const springParticleY = useSpring(springY, { damping: data.damping, stiffness: data.stiffness, restDelta: 0.001 })

    return (
      <motion.div
        key={i}
        className="absolute w-2 h-2 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 blur-sm"
        style={{
          x: springParticleX,
          y: springParticleY,
          scale: data.scale,
          opacity: data.opacity,
        }}
      />
    )
  })

  return <div className="fixed inset-0 pointer-events-none z-[9998]">{particles}</div>
}

