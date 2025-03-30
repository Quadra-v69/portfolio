"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { FloatingElement, HoverGlow } from "./interactive-elements"

export default function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  })

  const skills = [
    { name: "Python", level: 95 },
    { name: "Blockchain", level: 90 },
    { name: "Smart Contracts", level: 85 },
    { name: "AI/ML", level: 80 },
    { name: "Web Development", level: 75 },
  ]

  return (
    <div className="min-h-screen flex items-center py-20 px-4" id="about">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-cyan-500">
            About Me
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <FloatingElement intensity={10} className="h-full">
                <HoverGlow className="bg-black/30 backdrop-blur-sm p-6 rounded-lg border border-purple-500/20 h-full">
                  <h3 className="text-xl font-semibold mb-4 text-purple-400">Background</h3>
                  <p className="text-gray-300 mb-4">
                    I am a Python developer with extensive knowledge in blockchain technology. With a BCA degree
                    specializing in blockchain and AI, I bring a unique perspective to software development projects.
                  </p>
                  <p className="text-gray-300 mb-4">
                    My expertise spans across various domains including authentication systems, movie websites,
                    decentralized applications (dApps), and smart contract development.
                  </p>
                  <p className="text-gray-300">
                    I am passionate about leveraging cutting-edge technologies to build innovative solutions that
                    address real-world challenges.
                  </p>
                </HoverGlow>
              </FloatingElement>
            </motion.div>

            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : { x: 50, opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <FloatingElement intensity={10} className="h-full">
                <HoverGlow className="bg-black/30 backdrop-blur-sm p-6 rounded-lg border border-purple-500/20 h-full">
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400">Skills</h3>
                  <div className="space-y-4">
                    {skills.map((skill, index) => (
                      <div key={index}>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-300">{skill.name}</span>
                          <span className="text-gray-400">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2.5">
                          <motion.div
                            className="h-2.5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500"
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                            transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <h3 className="text-xl font-semibold mb-4 text-cyan-400">Education</h3>
                    <div className="bg-white/5 p-4 rounded-lg">
                      <h4 className="font-medium text-purple-400">BCA - Bachelor of Computer Applications</h4>
                      <p className="text-gray-400">Major: Blockchain and AI</p>
                    </div>
                  </div>
                </HoverGlow>
              </FloatingElement>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

