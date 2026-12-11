import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import { ScrollTrigger } from "../lib/gsap"

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant", // or "smooth" if you prefer
    })
    // New page content changes every trigger's position.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [pathname])

  return null
}
