// Toutes les infos personnelles du portfolio sont centralisées ici.
// Pour tout modifier (texte, projets, compétences...), c'est LE fichier à éditer.

export const profile = {
  name: "Chloé Hintegni",
  title: "Développeuse Full-stack React\u00A0/\u00A0Node.js",
  location: "Porto-Novo, Bénin",
  tagline:
    "Je construis des applications web complètes, du backend\u00A0Node.js à l'interface\u00A0React, avec un vrai goût pour les détails qui font la différence.",
  bio:  "Développeuse full-stack, je porte une attention particulière à la manière dont un problème se pose avant de le résoudre : identifier la cause réelle plutôt que de corriger un symptôme. Titulaire d'une Licence en Architecture Logicielle (ESGIS Bénin), j'ai récemment terminé mon apprentissage chez RightCom, où j'ai contribué au frontend d'un produit SaaS utilisé en production. Je suis actuellement en stage chez Afreak, un cabinet d'expertise comptable, où je développe en full-stack des applications de comptabilité en m'appuyant au quotidien sur des assistants de code IA. Je recherche aujourd'hui une opportunité pour continuer à monter en compétence au contact d'une équipe expérimentée, sur des projets à réel impact.",
  email: "hintegnijeannemarie@gmail.com",
  phone: "+229 01 54 91 96 45",
  whatsapp: "+229 01 40 54 26 21",
  github: "https://github.com/JeanneMarieHINTEGNI",
  linkedin: "https://www.linkedin.com/in/jeanne-marie-hintegni-b88277319/",
}

export const skills = {
  "Front-end": ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "React-Bootstrap", "Tailwind CSS"],
  "Mobile": ["React Native (Expo)"],
  "Back-end & API": ["Node.js", "Express", "Python / FastAPI", "Laravel", "REST API / Axios", "Parse-Server"],
  "Bases de données": ["PostgreSQL", "Supabase", "SQL Server", "MySQL"],
  "IA pour le développement": ["Claude Code", "Codex", "OpenCode"],
  "Outils": ["Git & GitHub", "Docker", "Bun", "Canva"],
}

export const projects = [
  {
    id: "inventaire",
    featured: true,
    name: "Plateforme d'inventaire comptable",
    role: "Stage — Afreak",
    stack: ["Next.js", "React Native (Expo)", "TypeScript", "Supabase", "PostgreSQL", "Turborepo"],
    description:
      "Plateforme web et mobile qui outille les missions d'inventaire d'un cabinet d'expertise comptable chez ses clients. J'y développe le module Immobilisations : import du registre des biens depuis Excel avec rapport d'erreurs, étiquettes imprimables en PDF, scan des biens sur le terrain avec état et photo depuis l'application mobile (qui fonctionne hors ligne), puis résultats et procès-verbal de fin de mission.",
    summary:
      "Module Immobilisations d'une plateforme web + mobile d'inventaire : import Excel du registre, étiquettes PDF, scan terrain hors ligne, procès-verbal.",
    link: null,
  },
  {
    id: "lafia",
    featured: true,
    name: "Lafia — dossier de santé portable",
    role: "Projet personnel",
    stack: ["React", "TypeScript", "Python", "FastAPI", "Ed25519", "CBOR"],
    description:
      "Un résumé médical d'urgence tient dans une carte QR signée, lisible sans réseau par un soignant. Chaque lecture est journalisée avant l'affichage et le patient voit qui a consulté son dossier ; les cartes invalides ou signées par un badge révoqué sont refusées grâce à un registre de confiance signé. Le format est implémenté en TypeScript et en Python, et des tests croisés garantissent que les deux restent identiques.",
    summary:
      "Résumé médical d'urgence sur carte QR signée (Ed25519), lisible hors ligne, avec journal des accès et registre de confiance.",
    demo: "https://lafia-1nkp.vercel.app",
    link: "https://github.com/JeanneMarieHINTEGNI/LAFIA",
  },
  {
    id: "cast",
    featured: true,
    name: "E-commerce de matériel de sécurité",
    role: "Mission freelance",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Docker"],
    description:
      "Site bilingue FR/EN pour un distributeur de vidéosurveillance, contrôle d'accès, alarme et détection incendie en Centrafrique : catalogue avec recherche, panier et commande, demandes de devis avec suivi, espace partenaires certifiés et formations, plus un back-office complet (produits, commandes, devis, contenus, utilisateurs, emailing). L'API est testée sur une base dédiée et l'intégration continue vérifie les contrastes de couleurs (WCAG).",
    summary:
      "Site e-commerce bilingue + back-office complet (produits, commandes, devis, partenaires, emailing) ; API Express testée.",
    link: null,
  },
  {
    id: "righttime",
    featured: true,
    name: "RightTime",
    role: "Contribution frontend — RightCom",
    stack: ["React", "TypeScript", "React-Bootstrap", "Parse Cloud Code", "i18next"],
    description:
      "Plateforme SaaS de planification et gestion de rendez-vous, sur laquelle j'ai travaillé au sein de l'équipe frontend : gestion des rôles utilisateurs (RBAC), navigation contextuelle par fil d'Ariane, internationalisation FR/EN, corrections de bugs sur les modules de calendrier et de localisation.",
    summary:
      "SaaS de prise de rendez-vous : rôles utilisateurs (RBAC), fil d'Ariane, i18n FR/EN, corrections calendrier et localisation.",
    link: null,
  },
  {
    id: "paie",
    name: "Simulateur de paie Bénin/Togo",
    role: "Projet personnel",
    stack: ["React", "Node.js"],
    description:
      "Application de simulation de paie implémentant les règles fiscales et sociales locales, avec moteur de calcul versionné, historique des simulations et export des résultats.",
    summary:
      "Règles fiscales et sociales locales, moteur de calcul versionné, historique et export.",
    link: "https://github.com/JeanneMarieHINTEGNI/Projet_soutenance",
  },
  {
    id: "budget",
    name: "Budget Afrique",
    role: "Projet personnel",
    stack: ["React", "TypeScript", "Supabase", "React-Bootstrap"],
    description:
      "Application de suivi de budget : compte utilisateur, saisie des dépenses par catégorie, solde, alertes avant dépassement du budget, historique et graphique des dépenses par catégorie.",
    summary: "Suivi de dépenses par catégorie, alertes de dépassement, historique et graphiques.",
    link: null,
  },
  {
    id: "deco",
    name: "Boutique de décoration événementielle",
    role: "Projet personnel — mon activité",
    stack: ["React", "TypeScript", "Supabase", "React-Bootstrap"],
    description:
      "Site de mon activité de décoration avec deux parcours : les particuliers choisissent un modèle de décor pour leur mariage, baptême ou anniversaire, et les décorateurs louent du matériel professionnel. Panier, commande et contact direct via WhatsApp.",
    summary: "Deux parcours (particuliers / décorateurs), location de matériel, panier, commande et WhatsApp.",
    link: null,
  },
  {
    id: "voyages",
    academic: true,
    name: "Gestion de voyages",
    role: "Projet académique",
    stack: ["Laravel"],
    description:
      "Catalogue de destinations, réservations, gestion des clients, authentification et tableau de bord administrateur.",
    summary: "Destinations, réservations, clients, authentification, tableau de bord.",
    link: null,
  },
  {
    id: "commandes",
    academic: true,
    name: "Gestion de commandes",
    role: "Projet académique",
    stack: ["Laravel"],
    description:
      "Gestion CRUD des produits et catégories, panier et validation de commande, gestion des rôles (admin/client) et suivi du statut des commandes.",
    summary: "Produits, panier, rôles admin/client, suivi des commandes.",
    link: null,
  },
  {
    id: "inscription",
    academic: true,
    name: "Inscription en ligne",
    role: "Projet académique",
    stack: ["Laravel"],
    description:
      "Formulaires de candidature avec recherche par option, espace d'administration, validation des dossiers et export des données.",
    summary: "Candidatures, administration, validation des dossiers, export.",
    link: null,
  },
]

export const experience = [
  {
    company: "Afreak",
    role: "Stagiaire développeuse Full-stack",
    period: "Depuis sept. 2026",
    details:
      "Stage en cours dans un cabinet d'expertise comptable : je développe, côté frontend comme backend, les applications internes de l'entreprise, toutes centrées sur la comptabilité. J'y travaille au quotidien avec des assistants de code IA, ce qui me permet de livrer mes tâches environ trois fois plus vite, et j'ai appris à intégrer l'IA à chaque étape du développement.",
    stack: ["React", "TypeScript", "Node.js", "Claude Code", "Codex", "OpenCode"],
  },
  {
    company: "RightCom Bénin",
    role: "Stagiaire développeuse Front-end",
    period: "Mars 2026 – Juin 2026",
    details:
      "Second stage : contribution au frontend des produits RightCom (dont RightTime), avec React-Bootstrap et intégration de Parse-Server / Parse Cloud Code côté frontend.",
    stack: ["React", "React-Bootstrap", "Parse-Server", "Parse Cloud Code"],
  },
  {
    company: "RightCom Bénin",
    role: "Stagiaire développeuse Front-end",
    period: "Oct. 2025 – Nov. 2025",
    details:
      "Premier stage : apprentissage de React avec consommation de REST API via Axios, React-Bootstrap, Bun, et design responsive multi-écrans.",
    stack: ["React", "REST API", "Axios", "Bun", "React-Bootstrap"],
  },
  {
    company: "BASIA SARL",
    role: "Stagiaire développeuse",
    period: "Fév. 2025 – Avril 2025",
    details: "Apprentissage et manipulation de SQL Server.",
    stack: ["SQL Server"],
  },
]

export const education = [
  {
    title: "Licence Professionnelle en Architecture des Logiciels",
    school: "ESGIS Bénin",
    year: "2025",
  },
  {
    title: "Baccalauréat Scientifique, Série D",
    school: "",
    year: "2021 – 2022",
  },
]

// Infos utilisées uniquement par le CV (scripts/build-cv.mjs)
export const cv = {
  // Version courte de la bio, pour tenir le CV sur une page
  summary:
    "Développeuse full-stack, je cherche la cause réelle d'un problème avant de le résoudre. Titulaire d'une Licence en Architecture Logicielle (ESGIS Bénin), j'ai fait deux stages frontend chez RightCom sur un produit SaaS en production, et je suis actuellement en stage chez Afreak, cabinet d'expertise comptable, où je développe des applications web et mobiles en m'appuyant au quotidien sur des assistants de code IA. Je recherche une opportunité pour continuer à progresser au sein d'une équipe expérimentée.",
  languages: [
    { name: "Français", level: "courant" },
    { name: "Anglais", level: "débutant" },
  ],
  qualities: ["Capacité d'adaptation", "Esprit d'équipe"],
  interests: ["Musique", "Décoration événementielle"],
}
