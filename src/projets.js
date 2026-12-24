// Ajoutez, modifiez ou supprimez vos projets ici.
// Les images vont dans public/images/
// - id : identifiant unique utilisé dans l'URL (#/projet/<id>)
// - couverture : image affichée dans l'éventail et en tête de la page projet
// - images : captures affichées dans la galerie de la page projet
// - couleurFond : couleur de repli visible tant que l'image n'est pas ajoutée
// - demoUrl / githubUrl : optionnels (masqués si vides ou absents)
export const projets = [
  {
    id: 'projet-un',
    titre: 'Projet un',
    resume: 'Une phrase courte sur ce projet.',
    description:
      'Décrivez ici le besoin initial, la démarche suivie, les choix techniques et le résultat final obtenu.',
    role: 'Design & Développement Front-end',
    technologies: ['React', 'GSAP', 'CSS'],
    couverture: 'images/projet-un-1.jpg',
    images: ['images/projet-un-1.jpg', 'images/projet-un-2.jpg'],
    demoUrl: '',
    githubUrl: '',
    couleurFond: '#1d3557',
  },
  {
    id: 'projet-deux',
    titre: 'Projet deux',
    resume: 'Une phrase courte sur ce projet.',
    description:
      'Présentez les fonctionnalités clés, les défis techniques rencontrés et ce que vous avez appris.',
    role: 'Développement Full-stack',
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    couverture: 'images/projet-deux-1.jpg',
    images: ['images/projet-deux-1.jpg'],
    demoUrl: '',
    githubUrl: '',
    couleurFond: '#e07a5f',
  },
  {
    id: 'projet-trois',
    titre: 'Projet trois',
    resume: 'Une expérience interactive sur mesure.',
    description:
      'Expérimentation créative mêlant scène 3D temps réel, typographie cinétique et navigation fluide.',
    role: 'Creative Development',
    technologies: ['Three.js', 'GSAP', 'Vite'],
    couverture: 'images/projet-trois-1.jpg',
    images: ['images/projet-trois-1.jpg'],
    demoUrl: '',
    githubUrl: '',
    couleurFond: '#2a9d8f',
  },
  {
    id: 'projet-quatre',
    titre: 'Projet quatre',
    resume: 'Application web rapide et minimaliste.',
    description:
      'Conception d’une interface claire et accessible pensée pour une navigation fluide sur mobile et desktop.',
    role: 'UI / UX & Intégration',
    technologies: ['React', 'TypeScript', 'Tailwind'],
    couverture: 'images/projet-quatre-1.jpg',
    images: ['images/projet-quatre-1.jpg'],
    demoUrl: '',
    githubUrl: '',
    couleurFond: '#6d597a',
  },
  {
    id: 'projet-cinq',
    titre: 'Projet cinq',
    resume: 'Refonte visuelle et optimisation.',
    description:
      'Refonte complète de l’identité numérique avec un fort accent sur la performance et les micro-interactions.',
    role: 'Direction artistique & Front-end',
    technologies: ['Vite', 'GSAP', 'Lenis'],
    couverture: 'images/projet-cinq-1.jpg',
    images: ['images/projet-cinq-1.jpg'],
    demoUrl: '',
    githubUrl: '',
    couleurFond: '#b56576',
  },
]
