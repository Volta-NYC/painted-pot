"use client"

import { useEffect, useState } from "react"

export default function TypewriterHero() {
  const phrase = "Paint memories in Park Slope."
  const [letterCount, setLetterCount] = useState(0)

  useEffect(() => {
    if (letterCount >= phrase.length) {
      return
    }

    const timer = window.setTimeout(() => {
      setLetterCount((current) => current + 1)
    }, 62)

    return () => window.clearTimeout(timer)
  }, [letterCount, phrase.length])

  return (
    <span className="typewriter-text mt-5 block min-h-[2rem] text-lg font-extrabold uppercase tracking-[0.18em] text-teal md:min-h-[2.5rem] md:text-2xl">
      {phrase.slice(0, letterCount)}
      <span className="typewriter-cursor" aria-hidden="true" />
    </span>
  )
}
