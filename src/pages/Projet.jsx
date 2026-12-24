import { useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import gsap from 'gsap'
import { projets } from '../projets.js'
import VisuelProjet from '../components/VisuelProjet.jsx'
import { useTransitionFlip } from '../context/TransitionContext.jsx'

export default function Projet() {
  const { id } = useParams()
  const projet = projets.find((p) => p.id === id)
  const heroRef = useRef(null)
  const contenuRef = useRef(null)
  const { lancerTransition, jouerVersCible, hiddenFlip } = useTransitionFlip()

  const heroCache = hiddenFlip?.direction === 'open' && hiddenFlip.id === projet?.id

  useEffect(() => {
    document.title = projet ? `${projet.titre}, portfolio` : 'Projet introuvable'
  }, [projet])

  // Si on arrive depuis l'éventail, on joue la transition Flip vers l'image principale
  useEffect(() => {
    if (projet && hiddenFlip?.direction === 'open' && hiddenFlip.id === projet.id) {
      jouerVersCible('open', projet.id, () => heroRef.current)
    }
  }, [projet, hiddenFlip, jouerVersCible])

  // Apparition douce du contenu texte sous l'image principale
  useEffect(() => {
    if (!projet || !contenuRef.current) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(contenuRef.current.children, {
        y: 24,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        delay: hiddenFlip?.direction === 'open' ? 0.2 : 0,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
    })
    return () => mm.revert()
  }, [projet?.id])

  const handleRetour = () => {
    if (projet && heroRef.current) {
      lancerTransition({
        projet,
        sourceEl: heroRef.current,
        direction: 'return',
        to: '/',
      })
    } else {
      lancerTransition({
        projet: projet || { id: '', couleurFond: '#2b3a5c' },
        sourceEl: null,
        direction: 'return',
        to: '/',
      })
    }
  }

  return (
    <main className="detail">
      <button type="button" className="btn-retour" onClick={handleRetour}>
        <span aria-hidden="true">←</span>
        Retour aux projets
      </button>

      {!projet ? (
        <h1 id="titre" style={{ marginTop: '2rem' }}>
          Projet introuvable
        </h1>
      ) : (
        <>
          <div
            ref={heroRef}
            className="projet-hero"
            style={heroCache ? { opacity: 0 } : undefined}
          >
            <VisuelProjet
              src={projet.couverture || projet.images?.[0]}
              alt={projet.titre}
              couleurFond={projet.couleurFond}
            />
          </div>

          <div ref={contenuRef}>
            <h1 id="titre">{projet.titre}</h1>
            <p id="description" className="projet-description">
              {projet.description}
            </p>

            <div className="projet-infos">
              {projet.role && (
                <div>
                  <h2>Mon rôle</h2>
                  <p>{projet.role}</p>
                </div>
              )}

              {projet.technologies?.length > 0 && (
                <div>
                  <h2>Technologies</h2>
                  <ul className="projet-techs">
                    {projet.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {(projet.demoUrl || projet.githubUrl) && (
              <div className="projet-liens">
                {projet.demoUrl && (
                  <a
                    className="btn-lien btn-lien--primaire"
                    href={projet.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Voir la démo <span aria-hidden="true">↗</span>
                  </a>
                )}
                {projet.githubUrl && (
                  <a
                    className="btn-lien btn-lien--secondaire"
                    href={projet.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Code GitHub <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}

            {projet.images?.length > 0 && (
              <section style={{ minHeight: 'auto', padding: 0 }}>
                <h2 className="galerie-titre">Captures</h2>
                <div id="galerie">
                  {projet.images.map((src, i) => (
                    <div key={`${src}-${i}`} className="galerie-item">
                      <VisuelProjet
                        src={src}
                        alt={`${projet.titre}, capture ${i + 1}`}
                        couleurFond={projet.couleurFond}
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </>
      )}
    </main>
  )
}
