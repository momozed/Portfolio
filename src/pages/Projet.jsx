import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projets } from '../projets.js'

export default function Projet() {
  const { id } = useParams()
  const projet = projets.find((p) => p.id === id)

  useEffect(() => {
    document.title = projet ? projet.titre : 'Projet introuvable'
  }, [projet])

  return (
    <main className="detail">
      <Link to="/">Retour à l’accueil</Link>
      <h1 id="titre">{projet ? projet.titre : 'Projet introuvable'}</h1>
      {projet && (
        <>
          <p id="description">{projet.description}</p>
          <div id="galerie">
            {projet.images.map((src, i) => (
              <img key={src} src={src} alt={`${projet.titre}, image ${i + 1}`} />
            ))}
          </div>
        </>
      )}
    </main>
  )
}
