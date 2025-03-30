"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { LucideGithub, LucideLinkedin, LucideTwitter, LucideMail, LucideSend } from "lucide-react"
import { FloatingElement, HoverGlow } from "./interactive-elements"

export default function ContactSection() {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  })

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic would go here
    console.log("Form submitted:", formData)
    // Reset form
    setFormData({ name: "", email: "", message: "" })
    // Show success message
    alert("Message sent successfully!")
  }

  return (
    <div className="min-h-screen flex items-center py-20" id="contact">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-cyan-500">
            Get In Touch
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <FloatingElement intensity={10} className="h-full">
                <HoverGlow className="bg-black/30 backdrop-blur-sm p-6 rounded-lg border border-purple-500/20 h-full">
                  <h3 className="text-xl font-semibold mb-6 text-purple-400">Contact Information</h3>

                  <div className="space-y-6">
                    <div className="flex items-center">
                      <div className="bg-purple-500/20 p-3 rounded-full mr-4">
                        <LucideMail className="h-6 w-6 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="text-gray-400 text-sm">Email</h4>
                        <a
                          href="mailto:thakuriyanamita@gmail.com"
                          className="text-white hover:text-purple-400 transition-colors"
                        >
                          thakuriyanamita@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <div className="bg-purple-500/20 p-3 rounded-full mr-4">
                        <LucideGithub className="h-6 w-6 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="text-gray-400 text-sm">GitHub</h4>
                        <a
                          href="https://github.com/Quadra-v69"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-purple-400 transition-colors"
                        >
                          github.com/Quadra-v69
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <div className="bg-purple-500/20 p-3 rounded-full mr-4">
                        <LucideLinkedin className="h-6 w-6 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="text-gray-400 text-sm">LinkedIn</h4>
                        <a
                          href="https://www.linkedin.com/in/quadra-v69/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-purple-400 transition-colors"
                        >
                          linkedin.com/in/quadra-v69
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <div className="bg-purple-500/20 p-3 rounded-full mr-4">
                        <LucideTwitter className="h-6 w-6 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="text-gray-400 text-sm">Twitter</h4>
                        <a
                          href="https://x.com/quadra_v69"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-purple-400 transition-colors"
                        >
                          x.com/quadra_v69
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12">
                    <h3 className="text-xl font-semibold mb-4 text-cyan-400">Let's Connect</h3>
                    <p className="text-gray-300">
                      I'm always open to discussing new projects, creative ideas or opportunities to be part of your
                      vision.
                    </p>
                  </div>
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
                  <h3 className="text-xl font-semibold mb-6 text-cyan-400">Send Me a Message</h3>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">
                        Your Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-white/5 border-purple-500/30 focus:border-purple-500 text-white"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">
                        Your Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-white/5 border-purple-500/30 focus:border-purple-500 text-white"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1">
                        Your Message
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="bg-white/5 border-purple-500/30 focus:border-purple-500 text-white min-h-[150px]"
                        placeholder="Hello, I'd like to talk about..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
                    >
                      <LucideSend className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                </HoverGlow>
              </FloatingElement>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

