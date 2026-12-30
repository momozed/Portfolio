import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const LIENS = [
  { id: 'projets', label: 'Projets' },
  { id: 'experience', label: 'Expérience' },
  { id: 'competences', label: 'Compétences' },
  { id: 'certificats', label: 'Certificats' },
  { id: 'langues', label: 'Langues' },
]

export default function Navbar({ onNavigateSection }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [menuOuvert, setMenuOuvert] = useState(false)
  const [sectionActive, setSectionActive] = useState('accueil')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Surbrillance automatique du lien correspondant à la section visible
  useEffect(() => {
    if (pathname !== '/') {
      setSectionActive('projets')
      return
    }

    const ids = ['accueil', ...LIENS.map((l) => l.id)]
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visibles = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visibles.length > 0) {
          setSectionActive(visibles[0].target.id)
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  // Fermeture au clavier (Échap)
  useEffect(() => {
    if (!menuOuvert) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOuvert(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOuvert])

  const allerVers = (e, id) => {
    e.preventDefault()
    setMenuOuvert(false)

    if (pathname !== '/') {
      navigate('/', { state: { scrollToSection: id } })
      return
    }

    if (onNavigateSection) {
      onNavigateSection(id)
    } else {
      const target = document.getElementById(id)
      if (target) target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar-inner">
        <a
          href="#accueil"
          className="navbar-brand"
          aria-label="Mohamed Zitouni — Accueil"
          onClick={(e) => allerVers(e, 'accueil')}
        >
          MZ
        </a>

        <button
          type="button"
          className="navbar-toggle"
          aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOuvert}
          aria-controls="navbar-menu"
          onClick={() => setMenuOuvert((v) => !v)}
        >
          <span className={`hamburger${menuOuvert ? ' est-ouvert' : ''}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav id="navbar-menu" className={`navbar-links${menuOuvert ? ' est-ouvert' : ''}`} aria-label="Navigation principale">
          {LIENS.map((lien) => (
            <a
              key={lien.id}
              href={`#${lien.id}`}
              className={sectionActive === lien.id ? 'est-actif' : undefined}
              onClick={(e) => allerVers(e, lien.id)}
            >
              {lien.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
