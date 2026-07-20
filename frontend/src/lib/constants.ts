// ============================================================
// CONSTANTES DU SITE CESEPD
// ============================================================

export const SITE_CONFIG = {
  name: 'CESEPD',
  fullName: "Cabinet d'Étude en Suivi et Évaluation de Projet de Développement",
  slogan: 'Mesurer aujourd\'hui, améliorer demain.',
  description:
    "Cabinet de conseil tchadien spécialisé dans le suivi-évaluation, l'analyse de données, la cartographie SIG et le renforcement des capacités.",
  url: 'https://cesepd.com',
  email: 'contact@cesepd.com',
  phone: '+235 XX XX XX XX',
  whatsapp: '+235 XX XX XX XX',
  address: 'N\'Djamena, Tchad',
  social: {
    linkedin: 'https://linkedin.com/company/cesepd',
    facebook: 'https://facebook.com/cesepd',
    twitter: 'https://twitter.com/cesepd',
    youtube: 'https://youtube.com/@cesepd',
  },
  stats: {
    years_experience: 15,
    projects_completed: 200,
    consultants: 50,
    countries: 20,
  },
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Accueil' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/services', label: 'Services' },
  { href: '/realisations', label: 'Réalisations' },
  { href: '/equipe', label: 'Équipe' },
  { href: '/publications', label: 'Publications' },
  { href: '/formations', label: 'Formations' },
  { href: '/opportunites', label: 'Opportunités' },
  { href: '/temoignages', label: 'Témoignages' },
  { href: '/contact', label: 'Contact' },
] as const;

export const SERVICES_LIST = [
  {
    slug: 'suivi-evaluation',
    title: 'Suivi-Évaluation',
    description:
      'Conception de cadres logiques, plans de suivi, indicateurs de performance, évaluations à mi-parcours et finales.',
    icon: 'BarChart3',
  },
  {
    slug: 'analyse-donnees',
    title: 'Analyse de Données',
    description:
      'Traitement statistique avancé avec Excel, Power BI, SPSS, Stata, R pour des insights actionnables.',
    icon: 'LineChart',
  },
  {
    slug: 'sig-cartographie',
    title: 'SIG & Cartographie',
    description:
      'Solutions de cartographie interactive avec ArcGIS, QGIS et Web Mapping pour la visualisation spatiale.',
    icon: 'Map',
  },
  {
    slug: 'enquetes',
    title: 'Enquêtes Numériques',
    description:
      'Collecte de données mobiles avec KoboToolbox, ODK, SurveyCTO : CAPI, CAWI, CATI.',
    icon: 'ClipboardCheck',
  },
  {
    slug: 'etudes',
    title: 'Études & Recherches',
    description:
      'Études de référence (baseline), évaluations finales (endline), recherches-action, études de faisabilité.',
    icon: 'FileText',
  },
  {
    slug: 'formation',
    title: 'Formation & Renforcement',
    description:
      'Modules de formation sur mesure : suivi-évaluation, KoboToolbox, Power BI, SIG, analyse statistique.',
    icon: 'GraduationCap',
  },
  {
    slug: 'assistance-technique',
    title: 'Assistance Technique',
    description:
      'Conception de projets, rédaction de propositions, PMER, planification stratégique.',
    icon: 'HeadphonesIcon',
  },
] as const;

export const TEAM_MEMBERS = [
  {
    name: 'Dr. Mahamat Saleh',
    position: 'Directeur Général',
    expertise: 'Suivi-Évaluation, Statistiques',
    bio: "Plus de 15 ans d'expérience dans le suivi-évaluation de projets de développement.",
  },
  {
    name: 'Mme. Fatimé Moussa',
    position: 'Directrice des Opérations',
    expertise: 'Gestion de projet, SIG',
    bio: 'Experte en gestion de projets et systèmes d\'information géographique.',
  },
  {
    name: 'M. Djimé Tchari',
    position: 'Chef de Service Études',
    expertise: 'Études, Recherches',
    bio: 'Spécialiste en études de référence et évaluations de programmes.',
  },
  {
    name: 'Mme. Amina Touré',
    position: 'Responsable Formation',
    expertise: 'Renforcement des capacités',
    bio: 'Experte en conception et animation de modules de formation.',
  },
] as const;

export const TESTIMONIALS = [
  {
    name: 'Jean-Pierre Mbaye',
    position: 'Coordinateur de Programme',
    organization: 'PNUD Tchad',
    content:
      'Le CESEPD a réalisé une évaluation exceptionnelle de notre programme. Leur expertise en suivi-évaluation et leur connaissance du contexte local ont été déterminantes.',
  },
  {
    name: 'Dr. Sarah Johnson',
    position: 'Directrice Pays',
    organization: 'OXFAM Tchad',
    content:
      'Une équipe de consultants hautement professionnels. Leur rapport d\'évaluation finale était exhaustif et leurs recommandations parfaitement actionnables.',
  },
  {
    name: 'M. Issa Abdelkader',
    position: 'Secrétaire Général',
    organization: 'Ministère du Plan Tchad',
    content:
      'Le CESEPD nous accompagne depuis plusieurs années dans le suivi de nos projets de développement. Leur rigueur et leur professionnalisme sont remarquables.',
  },
] as const;

export const PARTNERS = [
  'PNUD', 'UNICEF', 'OXFAM', 'Banque Mondiale',
  'Union Européenne', 'USAID', 'GIZ', 'AFD',
] as const;

export const STATS = [
  { value: 15, suffix: '+', label: "Années d'expérience" },
  { value: 200, suffix: '+', label: 'Projets réalisés' },
  { value: 50, suffix: '+', label: 'Experts consultants' },
  { value: 20, suffix: '+', label: "Pays d'intervention" },
] as const;

export const VALUES = [
  {
    title: 'Intégrité',
    description: 'Respect des normes éthiques les plus strictes dans toutes nos interventions.',
    icon: 'Shield',
  },
  {
    title: 'Excellence',
    description: "Recherche constante de la qualité et de l'amélioration continue.",
    icon: 'Award',
  },
  {
    title: 'Innovation',
    description: 'Utilisation des technologies les plus récentes pour des solutions optimales.',
    icon: 'Lightbulb',
  },
  {
    title: 'Professionnalisme',
    description: 'Engagement envers les plus hauts standards de compétence et de rigueur.',
    icon: 'User',
  },
  {
    title: 'Transparence',
    description: 'Communication claire et ouverte avec tous nos partenaires.',
    icon: 'Eye',
  },
  {
    title: 'Redevabilité',
    description: 'Responsabilité assumée des résultats et de l\'impact de nos interventions.',
    icon: 'Target',
  },
] as const;
