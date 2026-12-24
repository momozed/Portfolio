import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { creerScene } from '../scene.js'
import { projets } from '../projets.js'

export default function Accueil() {
  const canvasRef = useRef(null)
  const mainRef = useRef(null)

  useEffect(() => {
    document.title = 'Votre Nom, portfolio'

    const scene3d = canvasRef.current ? creerScene(canvasRef.current) : null
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (scene3d) {
        gsap.to(scene3d.forme.rotation, {
          x: Math.PI * 2,
          y: Math.PI,
          ease: 'none',
          onUpdate: scene3d.rendre,
          scrollTrigger: { start: 0, end: 'max', scrub: true },
        })
      }

      const sections = mainRef.current?.querySelectorAll('.reveal') ?? []
      sections.forEach((section) => {
        gsap.from(section.children, {
          y: 50,
          opacity: 0,
          stagger: 0.15,
          scrollTrigger: { trigger: section, start: 'top 65%' },
        })
      })
    })

    ScrollTrigger.refresh()

    return () => {
      mm.revert()
      scene3d?.detruire()
    }
  }, [])

  return (
    <>
      <canvas id="scene" ref={canvasRef} aria-hidden="true" />
      <main ref={mainRef}>
        <section className="accueil">
          <img className="photo" src="images/moi.jpg" alt="Photo de Votre Nom" />
          <h1>Votre Nom</h1>
          <p>Ce que vous faites, en une phrase.</p>
        </section>
        <section className="reveal">
          <h2>Mes projets</h2>
          <ul id="liste">
            {projets.map((p) => (
              <li key={p.id}>
                <Link to={`/projet/${p.id}`}>
                  <img src={p.images[0]} alt="" />
                  <h3>{p.titre}</h3>
                  <p>{p.resume}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}
