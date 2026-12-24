import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Accueil from './pages/Accueil.jsx'
import Projet from './pages/Projet.jsx'
import Footer from './components/Footer.jsx'
import { TransitionProvider } from './context/TransitionContext.jsx'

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
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }

    ScrollTrigger.refresh()
  }, [pathname, state])

  return (
    <TransitionProvider>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/projet/:id" element={<Projet />} />
      </Routes>
      <Footer />
    </TransitionProvider>
  )
}
