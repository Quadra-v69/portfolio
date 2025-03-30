"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LucideExternalLink, LucideGithub } from "lucide-react"
import { FloatingElement, ProjectTileGlow } from "./interactive-elements"

export default function ProjectsSection() {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  // Update the projects array with real images
  const projects = [
    {
      title: "Advanced Authentication System",
      description:
        "A secure authentication system with multi-factor authentication, JWT tokens, and role-based access control.",
      technologies: ["Python", "Flask", "JWT", "MongoDB"],
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      github: "#",
      demo: "#",
    },
    {
      title: "Movie Streaming Platform",
      description: "A full-featured movie streaming website with recommendation engine and user profiles.",
      technologies: ["Python", "Django", "React", "PostgreSQL"],
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1625&q=80",
      github: "#",
      demo: "#",
    },
    {
      title: "Decentralized Application (dApp)",
      description: "A blockchain-based decentralized application for secure and transparent transactions.",
      technologies: ["Solidity", "Web3.js", "React", "Ethereum"],
      image:
        "https://images.unsplash.com/photo-1639762681057-408e52192e55?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80",
      github: "#",
      demo: "#",
    },
    {
      title: "Smart Contract Platform",
      description: "A platform for creating, deploying, and managing smart contracts on multiple blockchain networks.",
      technologies: ["Solidity", "Python", "Truffle", "Ganache"],
      image:
        "https://images.unsplash.com/photo-1621501103258-3e135c8c1fda?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      github: "#",
      demo: "#",
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { y: 50, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.8 } },
  }

  return (
    <div className="min-h-screen flex items-center py-20" id="projects">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-cyan-500">
            My Projects
          </h2>

          <motion.div
            variants={container}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {projects.map((project, index) => (
              <motion.div key={index} variants={item}>
                <FloatingElement intensity={5}>
                  <ProjectTileGlow className="rounded-lg">
                    <Card className="bg-black/50 border border-purple-500/30 overflow-hidden transition-all duration-300 h-full flex flex-col">
                      <div className="relative overflow-hidden h-48">
                        <img
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                      </div>

                      <CardHeader>
                        <CardTitle className="text-xl text-white">{project.title}</CardTitle>
                        <CardDescription className="text-gray-400">{project.description}</CardDescription>
                      </CardHeader>

                      <CardContent className="flex-grow">
                        <div className="flex flex-wrap gap-2 mt-2">
                          {project.technologies.map((tech, i) => (
                            <Badge
                              key={i}
                              variant="outline"
                              className="bg-purple-500/10 text-purple-300 border-purple-500/30"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>

                      <CardFooter className="flex justify-between">
                        <Button variant="outline" size="sm" className="border-purple-500/50 hover:bg-purple-500/20">
                          <LucideGithub className="mr-2 h-4 w-4" />
                          Code
                        </Button>
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
                        >
                          <LucideExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                        </Button>
                      </CardFooter>
                    </Card>
                  </ProjectTileGlow>
                </FloatingElement>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

