import { useCallback, useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Accueil from './pages/Accueil.jsx'
import Projet from './pages/Projet.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import { TransitionProvider } from './context/TransitionContext.jsx'

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export default function App() {
  const { pathname, state } = useLocation()
  const lenisRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis()
      lenisRef.current = lenis
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (temps) => lenis.raf(temps * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      return () => {
        gsap.ticker.remove(tick)
        lenis.destroy()
        lenisRef.current = null
      }
    })

    return () => mm.revert()
  }, [])

  const scrollToSection = useCallback((id, immediate = false) => {
    const instant = immediate || prefersReducedMotion()

    if (id === 'accueil') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: instant })
      } else {
        window.scrollTo({ top: 0, behavior: instant ? 'auto' : 'smooth' })
      }
      return
    }

    const section = document.getElementById(id)
    if (!section) return

    const offset = id === 'projets' ? 0 : 72
    const rect = section.getBoundingClientRect()
    const targetY = Math.max(0, window.scrollY + rect.top - offset)

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { immediate: instant })
    } else {
      window.scrollTo({ top: targetY, behavior: instant ? 'auto' : 'smooth' })
    }
  }, [])

  useEffect(() => {
    if (pathname === '/' && state?.scrollToProjects) {
      const section = document.getElementById('projets')
      if (section) {
        const rect = section.getBoundingClientRect()
        const targetY = Math.max(0, window.scrollY + rect.top + (rect.height - window.innerHeight) / 2)
        if (lenisRef.current) {
          lenisRef.current.scrollTo(targetY, { immediate: true })
        } else {
          window.scrollTo(0, targetY)
        }
      }
    } else if (pathname === '/' && state?.scrollToSection) {
      const id = state.scrollToSection
      requestAnimationFrame(() => {
        scrollToSection(id, true)
        ScrollTrigger.refresh()
      })
      return
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }

    ScrollTrigger.refresh()
  }, [pathname, state, scrollToSection])

  return (
    <TransitionProvider>
      <Navbar onNavigateSection={scrollToSection} />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/projet/:id" element={<Projet />} />
      </Routes>
      <Footer />
    </TransitionProvider>
  )
}
