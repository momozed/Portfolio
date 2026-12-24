import { useState } from 'react'

export default function VisuelProjet({ src, alt, couleurFond, className = '' }) {
  const [erreur, setErreur] = useState(false)
  const afficherImage = Boolean(src) && !erreur

  return (
    <div
      className={`visuel-projet ${className}`.trim()}
      style={{ backgroundColor: couleurFond || '#2b3a5c' }}
    >
      {afficherImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          draggable="false"
          onError={() => setErreur(true)}
        />
      ) : (
        <div className="visuel-placeholder" aria-hidden="true" />
      )}
    </div>
  )
}
