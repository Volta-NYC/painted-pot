"use client"

import { useEffect } from "react"

export default function ScrollWaveOverlay() {
  useEffect(() => {
    const root = document.documentElement

    const updateWaveScroll = () => {
      const max = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0

      root.style.setProperty("--wave-scroll", String(progress))
      root.style.setProperty("--wave-shift", `${progress * 240}px`)
    }

    updateWaveScroll()
    window.addEventListener("scroll", updateWaveScroll, { passive: true })
    window.addEventListener("resize", updateWaveScroll)

    return () => {
      window.removeEventListener("scroll", updateWaveScroll)
      window.removeEventListener("resize", updateWaveScroll)
    }
  }, [])

  return (
    <div className="scroll-wave-layer" aria-hidden="true">
      <svg className="scroll-wave scroll-wave-a" viewBox="0 0 1600 240" preserveAspectRatio="none">
        <path d="M0,96L64,112C128,128,256,160,384,176C512,192,640,192,768,181.3C896,171,1024,149,1152,144C1280,139,1408,149,1472,154.7L1536,160L1600,160L1600,0L1536,0C1472,0,1344,0,1216,0C1088,0,960,0,832,0C704,0,576,0,448,0C320,0,192,0,96,0L0,0Z" />
      </svg>
      <svg className="scroll-wave scroll-wave-b" viewBox="0 0 1600 240" preserveAspectRatio="none">
        <path d="M0,160L64,165.3C128,171,256,181,384,176C512,171,640,149,768,122.7C896,96,1024,64,1152,74.7C1280,85,1408,139,1472,165.3L1536,192L1600,219L1600,0L1536,0C1472,0,1344,0,1216,0C1088,0,960,0,832,0C704,0,576,0,448,0C320,0,192,0,96,0L0,0Z" />
      </svg>
      <svg className="scroll-wave scroll-wave-c" viewBox="0 0 1600 260" preserveAspectRatio="none">
        <path d="M0,224L80,202.7C160,181,320,139,480,128C640,117,800,139,960,154.7C1120,171,1280,181,1440,165.3C1600,149,1760,107,1840,85.3L1920,64L1920,0L1840,0C1760,0,1600,0,1440,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z" />
      </svg>
    </div>
  )
}
