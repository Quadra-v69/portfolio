"use client"

import { motion } from "framer-motion"
import { LucideGithub, LucideLinkedin, LucideTwitter, LucideMail, LucideHeart } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative z-10 bg-black/80 backdrop-blur-md border-t border-purple-500/20 py-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-cyan-500">
              Rantu Thakuria
            </h3>
            <p className="text-gray-400 mt-2">Python Developer | Blockchain Specialist</p>
          </div>

          <div className="flex space-x-4 mb-6 md:mb-0">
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
        </div>

        <div className="border-t border-purple-500/20 mt-6 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Rantu Thakuria. All rights reserved.
          </p>

          <motion.p
            className="text-gray-400 text-sm flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Made with <LucideHeart className="w-4 h-4 text-red-500 mx-1" /> and modern tech
          </motion.p>
        </div>
      </div>
    </footer>
  )
}

