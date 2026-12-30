// Informations du profil extraites du CV.
// Modifiez vos expériences, compétences et langues ici.

export const experiences = [
  {
    id: 'ts-groupe',
    poste: 'Administrateur systèmes et réseaux',
    entreprise: 'TS Groupe',
    periode: 'Septembre – Présent',
    resume: '',
    points: [
      'Administration des systèmes et du réseau de l’entreprise, configuration et supervision du serveur, configuration du réseau interne.',
      'Développement d’une application web de gestion des déchets pour le personnel, planification des tâches, intégration des agréments et comptes clients.',
      'Gestion des réseaux sociaux de l’entreprise, publication de contenus et animation des comptes.',
      'Maintenance des équipements informatiques, dépannage matériel et logiciel, installation et mise à jour des postes.',
    ],
  },
  {
    id: 'algerie-telecom',
    poste: 'Assistant vocal intelligent en darija algérienne',
    entreprise: 'Algérie Télécom',
    periode: 'Janvier – Juin 2026',
    resume:
      'Développement d’un assistant vocal basé sur un LLM pour automatiser les appels téléphoniques : conversion parole en texte, analyse d’intention et réponse en dialecte algérien.',
    points: [
      'Collecte de 20h de données audio avec transcription pour le fine-tuning du modèle ASR.',
      'Collecte de 5000 instructions textuelles pour le fine-tuning du modèle LLM.',
      'Amélioration de la métrique WER de l’ASR en darija algérien, passant de 70% à 43%.',
      'Réduction de la perplexité du modèle LLM fine-tuné de 12.30 à 4.95.',
      'Intégration des deux modèles au sein d’une application déployée en ligne.',
      'Mise en place d’un système de notation et de collecte de données pour les futurs entraînements.',
    ],
  },
  {
    id: 'usthb-accidents',
    poste: 'Système intelligent de détection d’accidents',
    entreprise: 'USTHB',
    periode: 'Janvier – Juin 2024',
    resume:
      'Développement d’un modèle IA capable de détecter les accidents de la route à partir d’images de caméras de surveillance et d’envoyer des notifications en temps réel.',
    points: [
      'Entraînement de trois modèles : détection d’accident, classification de gravité et détection de feu (précisions respectives : 0.866, 0.993 et 0.940).',
      'Développement d’une application mobile en React Native / Expo pour recevoir les alertes en temps réel.',
      'Intégration d’une base de données Firebase (Storage et Firestore) pour exploiter les images envoyées.',
      'Intégration de cartes (Maps) pour obtenir la localisation exacte de l’accident.',
      'Envoi automatique de notifications ciblées selon le profil de l’intervenant (pompiers, gendarmes, protection civile).',
    ],
  },
]

export const competences = [
  {
    categorie: 'Langages',
    items: ['C', 'Python', 'Java', 'JavaScript', 'SQL', 'Golang', 'CUDA'],
  },
  {
    categorie: 'Frameworks',
    items: ['Django', 'ReactJS', 'React Native', 'TensorFlow', 'OpenMP', 'MPI'],
  },
  {
    categorie: 'Bases de données',
    items: ['MySQL', 'Oracle', 'MongoDB', 'Firebase'],
  },
  {
    categorie: 'Outils',
    items: ['Docker', 'Git', 'Linux', 'UML', 'Design Patterns', 'Figma'],
  },
  {
    categorie: 'Réseaux et protocoles',
    items: ['DHCP', 'RIP', 'OSPF', 'EIGRP', 'VLAN', 'eBGP', 'HSRP', 'IPv6'],
  },
  {
    categorie: 'Big Data',
    items: ['HDFS', 'MapReduce', 'Pig', 'Hive', 'Flume', 'Spark'],
  },
  {
    categorie: 'IA',
    items: ['Machine Learning', 'Deep Learning', 'Vision par ordinateur', 'NLP'],
  },
]

export const langues = [
  {
    nom: 'Arabe',
    detail: '',
  },
  {
    nom: 'Français',
    detail: 'TCF C1 (558 points)',
  },
  {
    nom: 'Anglais',
    detail: '',
  },
]
