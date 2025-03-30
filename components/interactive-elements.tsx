"use client"

import type React from "react"

import { useRef, useEffect, useState } from "react"
import { motion, useMotionValue, useTransform } from "framer-motion"

interface FloatingElementProps {
  children: React.ReactNode
  intensity?: number
  className?: string
}

export function FloatingElement({ children, intensity = 20, className = "" }: FloatingElementProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useTransform(y, [-intensity, intensity], [10, -10])
  const rotateY = useTransform(x, [-intensity, intensity], [-10, 10])

  function handleMouse(event: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return

    const width = rect.width
    const height = rect.height

    const mouseX = event.clientX - rect.left
    const mouseY = event.clientY - rect.top

    const xPct = (mouseX / width - 0.5) * 2
    const yPct = (mouseY / height - 0.5) * 2

    x.set(xPct * intensity)
    y.set(yPct * intensity)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`transition-transform duration-200 ${className}`}
    >
      <div style={{ transform: "translateZ(20px)" }}>{children}</div>
    </motion.div>
  )
}

interface HoverGlowProps {
  children: React.ReactNode
  className?: string
  glowColor?: string
}

export function HoverGlow({
  children,
  className = "",
  glowColor = "from-purple-500/20 to-cyan-500/20",
}: HoverGlowProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const glow = glowRef.current

    if (!container || !glow) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      glow.style.left = `${x}px`
      glow.style.top = `${y}px`
      glow.style.opacity = "1"
    }

    const handleMouseLeave = () => {
      glow.style.opacity = "0"
    }

    container.addEventListener("mousemove", handleMouseMove)
    container.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      container.removeEventListener("mousemove", handleMouseMove)
      container.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div
        ref={glowRef}
        className={`absolute w-40 h-40 rounded-full bg-gradient-to-r ${glowColor} blur-xl -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 pointer-events-none`}
      />
      {children}
    </div>
  )
}

// Project tile with color-changing glow effect
export function ProjectTileGlow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [glowColor, setGlowColor] = useState("from-purple-500/30 to-cyan-500/30")

  // Array of different gradient colors
  const colorGradients = [
    "from-purple-500/30 to-cyan-500/30",
    "from-red-500/30 to-yellow-500/30",
    "from-green-500/30 to-blue-500/30",
    "from-pink-500/30 to-indigo-500/30",
    "from-yellow-500/30 to-green-500/30",
    "from-blue-500/30 to-purple-500/30",
  ]

  useEffect(() => {
    if (!isHovered) return

    // Change colors every 1 second when hovered
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * colorGradients.length)
      setGlowColor(colorGradients[randomIndex])
    }, 1000)

    return () => clearInterval(interval)
  }, [isHovered, colorGradients])

  return (
    <div
      ref={containerRef}
      className={`relative transition-all duration-300 ${className} ${isHovered ? "scale-[1.02]" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated border */}
      <div
        className={`absolute inset-0 bg-gradient-to-r ${glowColor} rounded-lg transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  )
}

