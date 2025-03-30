"use client"

import { useEffect, useRef } from "react"
import { useScroll } from "@react-three/drei"

interface ScrollSyncProps {
  contentRef: string
}

export default function ScrollSync({ contentRef }: ScrollSyncProps) {
  const scroll = useScroll()
  const contentElement = useRef<HTMLElement | null>(null)
  const isScrolling = useRef(false)
  const lastScrollTop = useRef(0)

  useEffect(() => {
    contentElement.current = document.getElementById(contentRef)

    if (!contentElement.current) return

    const handleScroll = () => {
      if (isScrolling.current || !contentElement.current) return

      isScrolling.current = true

      const scrollHeight = contentElement.current.scrollHeight - contentElement.current.clientHeight
      const scrollTop = contentElement.current.scrollTop
      const scrollPercentage = scrollTop / scrollHeight

      // Update drei scroll
      if (scroll && typeof scroll.el?.scrollTo === "function") {
        const targetY = scrollPercentage * scroll.el.scrollHeight
        scroll.el.scrollTo(0, targetY)
      }

      lastScrollTop.current = scrollTop

      setTimeout(() => {
        isScrolling.current = false
      }, 50)
    }

    contentElement.current.addEventListener("scroll", handleScroll)

    return () => {
      contentElement.current?.removeEventListener("scroll", handleScroll)
    }
  }, [contentRef, scroll])

  return null
}

