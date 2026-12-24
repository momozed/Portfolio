import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'

const TransitionContext = createContext(null)

function mesurerElement(el) {
  const rect = el.getBoundingClientRect()
  const scaleX = Number(gsap.getProperty(el, 'scaleX')) || 1
  const scaleY = Number(gsap.getProperty(el, 'scaleY')) || 1
  const rotation = Number(gsap.getProperty(el, 'rotation')) || 0
  const width = (el.offsetWidth || rect.width) * scaleX
  const height = (el.offsetHeight || rect.height) * scaleY
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2
  const borderRadius = getComputedStyle(el).borderRadius || '24px'

  return {
    left: cx - width / 2,
    top: cy - height / 2,
    width,
    height,
    rotation,
    borderRadius,
  }
}

function creerClone(projet, metrics) {
  const clone = document.createElement('div')
  clone.className = 'flip-clone'
  clone.style.backgroundColor = projet.couleurFond || '#2b3a5c'
  clone.style.left = `${metrics.left}px`
  clone.style.top = `${metrics.top}px`
  clone.style.width = `${metrics.width}px`
  clone.style.height = `${metrics.height}px`
  clone.style.borderRadius = metrics.borderRadius

  const src = projet.couverture || projet.images?.[0]
  if (src) {
    const img = document.createElement('img')
    img.src = src
    img.alt = ''
    img.style.width = '100%'
    img.style.height = '100%'
    img.style.objectFit = 'cover'
    img.style.display = 'block'
    img.onerror = () => img.remove()
    clone.appendChild(img)
  }

  return clone
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function TransitionProvider({ children }) {
  const navigate = useNavigate()
  const overlayRef = useRef(null)
  const pendingRef = useRef(null)
  const timeoutRef = useRef(null)
  const cloneRef = useRef(null)
  const [hiddenFlip, setHiddenFlip] = useState(null) // { direction, id }

  const nettoyer = useCallback(() => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    if (cloneRef.current) {
      gsap.killTweensOf(cloneRef.current)
      cloneRef.current.remove()
      cloneRef.current = null
    }
    pendingRef.current = null
    setHiddenFlip(null)
  }, [])

  useEffect(() => () => nettoyer(), [nettoyer])

  const lancerTransition = useCallback(
    ({ projet, sourceEl, direction, to }) => {
      if (prefersReducedMotion() || !sourceEl || !overlayRef.current) {
        nettoyer()
        navigate(to, {
          state: direction === 'return' ? { scrollToProjects: true } : undefined,
        })
        return
      }

      nettoyer()

      const metrics = mesurerElement(sourceEl)
      const clone = creerClone(projet, metrics)
      gsap.set(clone, {
        transformOrigin: '50% 50%',
        rotation: metrics.rotation,
      })

      overlayRef.current.appendChild(clone)
      cloneRef.current = clone

      pendingRef.current = {
        direction,
        id: projet.id,
        clone,
        started: false,
      }
      setHiddenFlip({ direction, id: projet.id })

      navigate(to, {
        state: direction === 'return' ? { scrollToProjects: true, flipReturn: true } : undefined,
      })

      // Sécurité si la cible ne se monte pas (URL invalide, etc.)
      timeoutRef.current = window.setTimeout(nettoyer, 1200)
    },
    [navigate, nettoyer]
  )

  const jouerVersCible = useCallback(
    (direction, id, getTargetEl) => {
      const pending = pendingRef.current
      if (!pending || pending.started) return
      if (pending.direction !== direction || pending.id !== id) return

      const initialEl = typeof getTargetEl === 'function' ? getTargetEl() : getTargetEl
      if (!initialEl) return

      pending.started = true

      // Deux frames pour garantir que le scroll et le layout cible sont stabilisés
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const current = pendingRef.current
          if (!current || current.clone !== pending.clone) return

          const targetEl = typeof getTargetEl === 'function' ? getTargetEl() : getTargetEl
          if (!targetEl) {
            nettoyer()
            return
          }

          const clone = current.clone
          const targetMetrics = mesurerElement(targetEl)
          const state = Flip.getState(clone)

          gsap.set(clone, {
            left: targetMetrics.left,
            top: targetMetrics.top,
            width: targetMetrics.width,
            height: targetMetrics.height,
            rotation: targetMetrics.rotation,
          })

          Flip.from(state, {
            duration: 0.62,
            ease: 'power3.inOut',
            absolute: true,
            onComplete: nettoyer,
          })

          gsap.to(clone, {
            borderRadius: targetMetrics.borderRadius,
            duration: 0.62,
            ease: 'power3.inOut',
          })
        })
      })
    },
    [nettoyer]
  )

  const isReturnTransitioning = hiddenFlip?.direction === 'return'

  return (
    <TransitionContext.Provider
      value={{
        lancerTransition,
        jouerVersCible,
        hiddenFlip,
        isReturnTransitioning,
      }}
    >
      {children}
      <div ref={overlayRef} className="flip-overlay" aria-hidden="true" />
    </TransitionContext.Provider>
  )
}

export function useTransitionFlip() {
  const ctx = useContext(TransitionContext)
  if (!ctx) {
    throw new Error('useTransitionFlip doit être utilisé dans TransitionProvider')
  }
  return ctx
}
