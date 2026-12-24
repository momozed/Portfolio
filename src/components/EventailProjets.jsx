import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { projets } from '../projets.js'
import VisuelProjet from './VisuelProjet.jsx'

function calculerGeometrie(nombre, largeurConteneur) {
  const cardWidth = Math.max(150, Math.min(255, largeurConteneur * 0.22))
  const cardHeight = cardWidth * 1.4
  const maxSpan = Math.max(0, largeurConteneur - cardWidth - 104)
  const idealStep = cardWidth * 0.56
  const step = nombre > 1 ? Math.min(idealStep, maxSpan / (nombre - 1)) : 0

  const cartes = Array.from({ length: nombre }, (_, i) => {
    const offset = i - (nombre - 1) / 2
    const dist = Math.abs(offset)
    return {
      x: offset * step,
      y: dist * dist * 16 + dist * 8,
      rotation: Math.sign(offset) * Math.min(dist * 6.5, 22),
      scale: Math.max(0.84, 1 - dist * 0.045),
      zIndex: Math.round(nombre * 10 - dist * 10) - (offset > 0 ? 1 : 0),
    }
  })

  const maxY = cartes.reduce((acc, c) => Math.max(acc, c.y), 0)
  const stageHeight = Math.ceil(cardHeight + maxY + 76)

  return { cardWidth, cardHeight, stageHeight, cartes }
}

export default function EventailProjets({ onCardClick, registerCardRef, hiddenFlipId }) {
  const containerRef = useRef(null)
  const cartesRefs = useRef([])
  const titresRefs = useRef([])
  const activeRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(null)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  )
  const [largeur, setLargeur] = useState(1000)

  const prefersReducedMotion = useCallback(() => {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  // Suivi du mode mobile / desktop
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const onChange = (e) => {
      setIsMobile(e.matches)
      activeRef.current = null
      setActiveIndex(null)
    }
    setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Mesure responsive du conteneur pour garder l'éventail symétrique et sans débordement
  useLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return

    const mesurer = () => {
      const w = el.clientWidth
      if (w > 0) setLargeur(w)
    }

    mesurer()
    const observer = new ResizeObserver(mesurer)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const appliquerPosition = useCallback(
    (indexActif, instant = false) => {
      const duree = instant || prefersReducedMotion() ? 0 : 0.45

      if (isMobile) {
        cartesRefs.current.forEach((carte, i) => {
          if (!carte) return
          gsap.set(carte, { clearProps: 'transform,zIndex,width,height' })
          const titre = titresRefs.current[i]
          if (titre) {
            gsap.to(titre, {
              autoAlpha: indexActif === i ? 1 : 0,
              y: indexActif === i ? 0 : 12,
              duration: duree === 0 ? 0 : 0.25,
              ease: 'power2.out',
              overwrite: 'auto',
            })
          }
        })
        return
      }

      const geo = calculerGeometrie(projets.length, largeur)
      const pushBase = Math.max(46, geo.cardWidth * 0.32)

      cartesRefs.current.forEach((carte, i) => {
        if (!carte) return
        const base = geo.cartes[i]
        const estActive = indexActif === i
        let x = base.x
        let y = base.y
        let rotation = base.rotation
        let scale = base.scale
        let zIndex = base.zIndex

        if (indexActif !== null) {
          if (estActive) {
            y = base.y - 34
            rotation = 0
            scale = 1.07
            zIndex = 100
          } else {
            const delta = i - indexActif
            const dir = Math.sign(delta)
            const distance = Math.abs(delta)
            x = base.x + dir * (pushBase / Math.sqrt(distance))
            rotation = base.rotation + dir * 2.5
            scale = base.scale * 0.985
          }
        }

        gsap.set(carte, {
          width: geo.cardWidth,
          height: geo.cardHeight,
          zIndex,
          transformOrigin: '50% 85%',
        })

        if (duree === 0) {
          gsap.set(carte, { xPercent: -50, x, y, rotation, scale })
        } else {
          gsap.to(carte, {
            xPercent: -50,
            x,
            y,
            rotation,
            scale,
            duration: duree,
            ease: 'power3.out',
            overwrite: 'auto',
          })
        }

        const titre = titresRefs.current[i]
        if (titre) {
          if (duree === 0) {
            gsap.set(titre, { autoAlpha: estActive ? 1 : 0, y: estActive ? 0 : 12 })
          } else {
            gsap.to(titre, {
              autoAlpha: estActive ? 1 : 0,
              y: estActive ? 0 : 12,
              duration: estActive ? 0.3 : 0.2,
              ease: 'power2.out',
              overwrite: 'auto',
            })
          }
        }
      })
    },
    [isMobile, largeur, prefersReducedMotion]
  )

  // Positionnement initial (instantané, sans animation de saut au chargement ou au resize)
  useLayoutEffect(() => {
    appliquerPosition(activeRef.current, true)
  }, [appliquerPosition])

  // Nettoyage des tweens GSAP au démontage
  useEffect(() => {
    const cartes = cartesRefs.current
    const titres = titresRefs.current
    return () => {
      gsap.killTweensOf(cartes)
      gsap.killTweensOf(titres)
    }
  }, [])

  const activerCarte = useCallback(
    (index) => {
      if (activeRef.current === index) return
      activeRef.current = index
      setActiveIndex(index)
      appliquerPosition(index, false)
    },
    [appliquerPosition]
  )

  const reinitialiser = useCallback(() => {
    if (activeRef.current === null) return
    activeRef.current = null
    setActiveIndex(null)
    appliquerPosition(null, false)
  }, [appliquerPosition])

  const geo = isMobile ? null : calculerGeometrie(projets.length, largeur)

  return (
    <div
      ref={containerRef}
      className={`eventail ${isMobile ? 'eventail--mobile' : 'eventail--desktop'}`}
      style={geo ? { height: `${geo.stageHeight}px` } : undefined}
      onPointerLeave={(e) => {
        if (!isMobile && e.pointerType === 'mouse') reinitialiser()
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) reinitialiser()
      }}
      role="region"
      aria-label="Projets sélectionnés"
    >
      {projets.map((projet, i) => {
        const estActive = activeIndex === i
        const estCachee = hiddenFlipId === projet.id

        return (
          <Link
            key={projet.id}
            to={`/projet/${projet.id}`}
            ref={(el) => {
              cartesRefs.current[i] = el
              if (registerCardRef) registerCardRef(projet.id, el)
            }}
            className={`carte-projet${estActive ? ' est-active' : ''}`}
            style={estCachee ? { opacity: 0, pointerEvents: 'none' } : undefined}
            aria-label={`Voir le projet ${projet.titre}`}
            onPointerEnter={(e) => {
              if (!isMobile && (e.pointerType === 'mouse' || e.pointerType === 'pen')) {
                activerCarte(i)
              }
            }}
            onFocus={() => activerCarte(i)}
            onClick={(e) => {
              if (onCardClick) {
                onCardClick(e, projet, cartesRefs.current[i])
              }
            }}
          >
            <VisuelProjet
              src={projet.couverture || projet.images?.[0]}
              alt=""
              couleurFond={projet.couleurFond}
            />
            <div
              className="carte-titre"
              ref={(el) => {
                titresRefs.current[i] = el
              }}
            >
              <span>{projet.titre}</span>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
