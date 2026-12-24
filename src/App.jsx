import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Accueil from './pages/Accueil.jsx'
import Projet from './pages/Projet.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const { pathname } = useLocation()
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
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
    ScrollTrigger.refresh()
  }, [pathname])

  return (
    <>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/projet/:id" element={<Projet />} />
      </Routes>
      <Footer />
    </>
  )
}
