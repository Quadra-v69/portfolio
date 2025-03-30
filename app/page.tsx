"use client"

import { useRef, useEffect, useState } from "react"
import { Canvas } from "@react-three/fiber"
import { Stars, PerspectiveCamera, Environment, ScrollControls, Scroll } from "@react-three/drei"
import { motion, useScroll as useFramerScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { LucideGithub, LucideLinkedin, LucideTwitter, LucideMail } from "lucide-react"
import HeroScene from "@/components/hero-scene"
import ProjectsSection from "@/components/projects-section"
import AboutSection from "@/components/about-section"
import ContactSection from "@/components/contact-section"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useMobile } from "@/hooks/use-mobile"
import CustomCursor from "@/components/custom-cursor"
import MouseEffects from "@/components/mouse-effects"

export default function Home() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useFramerScroll()
  const isMobile = useMobile()
  const [scrollPages, setScrollPages] = useState(6) // Increased to ensure enough scroll space

  // Calculate the number of pages needed based on content height
  useEffect(() => {
    const calculatePages = () => {
      const totalHeight = document.body.scrollHeight
      const viewportHeight = window.innerHeight
      const calculatedPages = Math.ceil(totalHeight / viewportHeight)
      setScrollPages(Math.max(6, calculatedPages)) // Ensure at least 6 pages
    }

    // Calculate on mount and window resize
    calculatePages()
    window.addEventListener("resize", calculatePages)

    return () => window.removeEventListener("resize", calculatePages)
  }, [])

  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.2], [0.5, 0.8])

  // Function to scroll to a specific section
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <main className="relative w-full h-screen bg-black text-white overflow-hidden">
      {/* Custom cursor and mouse effects */}
      {!isMobile && (
        <>
          <CustomCursor />
          <MouseEffects />
        </>
      )}

      <div className="absolute inset-0 z-0">
        <Canvas className="w-full h-full">
          <ScrollControls pages={scrollPages} damping={0.25} distance={1.5}>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={75} />
            <color attach="background" args={["#000000"]} />
            <ambientLight intensity={0.2} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <Environment preset="night" />

            <HeroScene />

            <Scroll html className="w-full">
              <div className="w-screen">
                <div className="h-screen flex items-center justify-center" id="home">
                  <div className="container mx-auto px-4 md:px-8 text-center">
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1 }}
                      className="max-w-3xl mx-auto"
                    >
                      <div className="relative w-32 h-32 mx-auto mb-6">
                        <div
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 animate-pulse"
                          style={{ padding: "3px" }}
                        >
                          <div className="w-full h-full rounded-full overflow-hidden">
                            <img
                              src="https://i.ibb.co/PGfWDpzJ/Polish-20250325-132635583-1.jpg"
                              alt="Rantu Thakuria"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      </div>
                      <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-cyan-500">
                        Rantu Thakuria
                      </h1>
                      <h2 className="text-xl md:text-2xl mb-6 text-gray-300">
                        Python Developer | Blockchain Specialist
                      </h2>
                      <p className="text-lg mb-8 text-gray-400">
                        Building innovative solutions with Python, Blockchain, and AI
                      </p>
                      <div className="flex justify-center gap-4">
                        <Button
                          variant="outline"
                          className="border-purple-500 hover:bg-purple-500/20"
                          onClick={() => scrollToSection("projects")}
                        >
                          View Projects
                        </Button>
                        <Button
                          className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
                          onClick={() => scrollToSection("contact")}
                        >
                          Contact Me
                        </Button>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Add extra padding to ensure content is visible */}
                <div className="pt-20"></div>

                <AboutSection />
                <ProjectsSection />
                <ContactSection />
                <Footer />
              </div>
            </Scroll>
          </ScrollControls>
        </Canvas>
      </div>

      <Navbar onNavClick={scrollToSection} />

      <div className="fixed bottom-6 right-6 z-50 flex gap-3">
        <a
          href="https://github.com/Quadra-v69"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all"
        >
          <LucideGithub className="w-5 h-5" />
        </a>
        <a
          href="https://www.linkedin.com/in/quadra-v69/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all"
        >
          <LucideLinkedin className="w-5 h-5" />
        </a>
        <a
          href="https://x.com/quadra_v69"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all"
        >
          <LucideTwitter className="w-5 h-5" />
        </a>
        <a
          href="mailto:thakuriyanamita@gmail.com"
          className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all"
        >
          <LucideMail className="w-5 h-5" />
        </a>
      </div>
    </main>
  )
}

