import { useCallback, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { creerScene } from '../scene.js'
import EventailProjets from '../components/EventailProjets.jsx'
import { useTransitionFlip } from '../context/TransitionContext.jsx'
import { certificats, competences, experiences, langues } from '../profil.js'
import IconeCompetence from '../components/IconeCompetence.jsx'
import Signature from '../components/Signature.jsx'

export default function Accueil() {
  const canvasRef = useRef(null)
  const mainRef = useRef(null)
  const cardsMapRef = useRef({})
  const { state } = useLocation()
  const { lancerTransition, jouerVersCible, hiddenFlip } = useTransitionFlip()

  useEffect(() => {
    document.title = 'Mohamed Zitouni, portfolio'

    const scene3d = canvasRef.current ? creerScene(canvasRef.current) : null
    const mm = gsap.matchMedia()
    const skipReveal = Boolean(state?.scrollToProjects || state?.scrollToSection)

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

      if (!skipReveal) {
        const sections = mainRef.current?.querySelectorAll('.reveal') ?? []
        sections.forEach((section) => {
          gsap.from(section.children, {
            y: 50,
            opacity: 0,
            stagger: 0.15,
            scrollTrigger: { trigger: section, start: 'top 80%' },
          })
        })
      }
    })

    ScrollTrigger.refresh()

    return () => {
      mm.revert()
      scene3d?.detruire()
    }
  }, [state?.scrollToProjects, state?.scrollToSection])

  const registerCardRef = useCallback((id, el) => {
    if (el) {
      cardsMapRef.current[id] = el
    } else {
      delete cardsMapRef.current[id]
    }
  }, [])

  // Si on revient depuis une page projet, on déclenche le Flip retour vers la bonne carte
  useEffect(() => {
    if (hiddenFlip?.direction === 'return') {
      const id = hiddenFlip.id
      jouerVersCible('return', id, () => cardsMapRef.current[id])
    }
  }, [hiddenFlip, jouerVersCible])

  const handleCardClick = useCallback(
    (e, projet, cardEl) => {
      // Laisse le navigateur gérer Ctrl+clic, Cmd+clic, clic molette, etc.
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
      e.preventDefault()
      lancerTransition({
        projet,
        sourceEl: cardEl,
        direction: 'open',
        to: `/projet/${projet.id}`,
      })
    },
    [lancerTransition]
  )

  return (
    <>
      <canvas id="scene" ref={canvasRef} aria-hidden="true" />
      <main ref={mainRef}>
        <section id="accueil" className="accueil">
          <div className="accueil-entete">
            <img className="photo" src="images/photo.jpeg" alt="Photo de Mohamed Zitouni" />
            <Signature />
          </div>
          <h1>Mohamed Zitouni</h1>
          <p>Solutions utiles et bien pensées</p>
        </section>

        <section id="projets" className="section-projets reveal">
          <h2>Mes projets</h2>
          <EventailProjets
            onCardClick={handleCardClick}
            registerCardRef={registerCardRef}
            hiddenFlipId={hiddenFlip?.direction === 'return' ? hiddenFlip.id : null}
          />
        </section>

        <section id="experience" className="section-cv reveal">
          <h2 className="section-titre">Expérience</h2>
          <ol className="timeline">
            {experiences.map((exp) => (
              <li key={exp.id} className="timeline-item">
                <div className="timeline-entete">
                  <div>
                    <h3>{exp.poste}</h3>
                    <div className="timeline-entreprise-ligne">
                      {exp.logo && (
                        <span className="timeline-logo">
                          <img src={exp.logo} alt={`Logo ${exp.entreprise}`} loading="lazy" />
                        </span>
                      )}
                      <p className="timeline-entreprise">{exp.entreprise}</p>
                    </div>
                  </div>
                  <span className="timeline-periode">{exp.periode}</span>
                </div>
                {exp.resume && <p className="timeline-resume">{exp.resume}</p>}
                <ul className="timeline-points">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="competences" className="section-cv reveal">
          <h2 className="section-titre">Compétences</h2>
          <div className="competences-grille">
            {competences.map((bloc) => (
              <article key={bloc.categorie} className="competence-carte">
                <h3>{bloc.categorie}</h3>
                <ul className="competence-badges">
                  {bloc.items.map((item) => (
                    <li key={item}>
                      <IconeCompetence nom={item} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="certificats" className="section-cv reveal">
          <h2 className="section-titre">Certificats</h2>
          <ul className="certificats-grille">
            {certificats.map((cert) => (
              <li key={cert.titre} className="certificat-carte">
                <div className="certificat-entete">
                  <h3>{cert.titre}</h3>
                  <span className="timeline-periode">{cert.annee}</span>
                </div>
                <div className="certificat-etablissement-ligne">
                  {cert.logo && (
                    <span className="timeline-logo">
                      <img src={cert.logo} alt={`Logo ${cert.etablissement}`} loading="lazy" />
                    </span>
                  )}
                  <p className="certificat-etablissement">{cert.etablissement}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="langues" className="section-cv section-langues reveal">
          <h2 className="section-titre">Langues</h2>
          <ul className="langues-grille">
            {langues.map((langue) => (
              <li key={langue.nom} className="langue-carte">
                <span className="langue-nom">{langue.nom}</span>
                {langue.detail && <span className="langue-detail">{langue.detail}</span>}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}
