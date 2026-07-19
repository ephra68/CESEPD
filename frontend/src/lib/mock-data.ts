// ============================================================
// DONNÉES DE DÉMONSTRATION POUR LE DÉVELOPPEMENT
// Images SVG en base64 (toujours disponibles)
// ============================================================

// SVG placeholder simple - généré côté serveur
const placeholderSVG = (text: string, w: number, h: number) => 
  `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <rect width="100%" height="100%" fill="#e2e8f0"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="24" fill="#64748b">${text}</text>
  </svg>`)}`;

export const MOCK_SERVICES = [
  { id: 1, slug: 'suivi-evaluation', name: 'Suivi-Évaluation', description: 'Conception de cadres logiques, plans de suivi, indicateurs de performance.', icon: 'BarChart3' },
  { id: 2, slug: 'analyse-donnees', name: 'Analyse de Données', description: 'Traitement statistique avancé avec Excel, Power BI, SPSS, Stata, R.', icon: 'LineChart' },
  { id: 3, slug: 'sig-cartographie', name: 'SIG & Cartographie', description: 'Solutions de cartographie interactive avec ArcGIS, QGIS et Web Mapping.', icon: 'Map' },
  { id: 4, slug: 'enquetes', name: 'Enquêtes Numériques', description: 'Collecte de données mobiles avec KoboToolbox, ODK, SurveyCTO.', icon: 'ClipboardCheck' },
  { id: 5, slug: 'etudes', name: 'Études & Recherches', description: 'Études de référence (baseline), évaluations finales (endline).', icon: 'FileText' },
  { id: 6, slug: 'formation', name: 'Formation & Renforcement', description: 'Modules de formation sur mesure : suivi-évaluation, KoboToolbox, Power BI.', icon: 'GraduationCap' },
  { id: 7, slug: 'assistance-technique', name: 'Assistance Technique', description: 'Conception de projets, rédaction de propositions, PMER.', icon: 'HeadphonesIcon' },
];

export const MOCK_STATS = { years_experience: 15, projects_completed: 200, consultants: 50, countries: 20 };

export const MOCK_TEAM = [
  { id: 1, first_name: 'Mahamat', last_name: 'Saleh', position: 'Directeur Général', expertise: 'Suivi-Évaluation, Statistiques', email: 'm.saleh@cesepd.com', image: placeholderSVG('Mahamat Saleh', 1000, 1000) },
  { id: 2, first_name: 'Fatimé', last_name: 'Moussa', position: 'Directrice des Opérations', expertise: 'Gestion de projets, SIG', email: 'f.moussa@cesepd.com', image: placeholderSVG('Fatimé Moussa', 1000, 1000) },
  { id: 3, first_name: 'Djimé', last_name: 'Tchari', position: 'Chef de Service Études', expertise: 'Études, Recherches', email: 'd.tchari@cesepd.com', image: placeholderSVG('Djimé Tchari', 1000, 1000) },
  { id: 4, first_name: 'Amina', last_name: 'Touré', position: 'Responsable Formation', expertise: 'Renforcement des capacités', email: 'a.toure@cesepd.com', image: placeholderSVG('Amina Touré', 1000, 1000) },
  { id: 5, first_name: 'Hassan', last_name: 'Brahim', position: 'Expert SIG', expertise: 'SIG, Télédétection', email: 'h.brahim@cesepd.com', image: placeholderSVG('Hassan Brahim', 1000, 1000) },
  { id: 6, first_name: 'Mariam', last_name: 'Adam', position: 'Experte en Évaluation', expertise: 'Évaluation de programmes', email: 'm.adam@cesepd.com', image: placeholderSVG('Mariam Adam', 1000, 1000) },
];

export const MOCK_PROJECTS = [
  { id: 1, title: 'Évaluation du Programme National de Développement Sanitaire', description: 'Évaluation à mi-parcours du programme national de santé au Tchad.', status: 'completed', location: 'Tchad', start_date: '2024-01-15', image: placeholderSVG('Projet 1', 1920, 1080) },
  { id: 2, title: 'Cartographie des Infrastructures Éducatives', description: 'Réalisation d\'un SIG complet des établissements scolaires.', status: 'completed', location: 'N\'Djamena, Tchad', start_date: '2024-03-01', image: placeholderSVG('Projet 2', 1920, 1080) },
  { id: 3, title: 'Enquête de Référence - Projet Sécurité Alimentaire', description: 'Étude baseline pour un projet de sécurité alimentaire.', status: 'completed', location: 'Région du Lac, Tchad', start_date: '2024-06-01', image: placeholderSVG('Projet 3', 1920, 1080) },
  { id: 4, title: 'Formation des Acteurs du Suivi-Évaluation', description: 'Programme de formation certifiante pour 45 cadres.', status: 'ongoing', location: 'N\'Djamena, Tchad', start_date: '2025-01-10', image: placeholderSVG('Projet 4', 1920, 1080) },
  { id: 5, title: 'Système de Suivi pour Projet WASH', description: 'Mise en place d\'un système digital de suivi.', status: 'ongoing', location: 'Plusieurs régions, Tchad', start_date: '2025-02-15', image: placeholderSVG('Projet 5', 1920, 1080) },
  { id: 6, title: 'Analyse des Données du Programme VIH/SIDA', description: 'Analyse des données de prévalence et de prise en charge VIH.', status: 'upcoming', location: 'Tchad', start_date: '2025-06-01', image: placeholderSVG('Projet 6', 1920, 1080) },
];

export const MOCK_PUBLICATIONS = [
  { id: 1, title: 'Rapport d\'Évaluation du Programme National de Développement 2020-2024', description: 'Analyse complète des indicateurs de performance.', publication_type: 'Rapport d\'évaluation', publication_date: '2024-12-15', image: placeholderSVG('Pub 1', 1920, 1080) },
  { id: 2, title: 'Atlas de la Pauvreté au Tchad : Approche Spatiale', description: 'Étude cartographique des disparités régionales de pauvreté.', publication_type: 'Publication scientifique', publication_date: '2024-09-01', image: placeholderSVG('Pub 2', 1920, 1080) },
  { id: 3, title: 'Guide Méthodologique du Suivi-Évaluation', description: 'Guide pratique pour la mise en place de systèmes de suivi-évaluation.', publication_type: 'Guide technique', publication_date: '2024-06-15', image: placeholderSVG('Pub 3', 1920, 1080) },
  { id: 4, title: 'Étude sur l\'Impact des Projets de Développement Rural', description: 'Analyse d\'impact des interventions de développement rural.', publication_type: 'Étude d\'impact', publication_date: '2024-03-01', image: placeholderSVG('Pub 4', 1920, 1080) },
  { id: 5, title: 'Rapport Annuel 2024 du CESEPD', description: 'Bilan des activités et réalisations du cabinet.', publication_type: 'Rapport annuel', publication_date: '2025-01-30', image: placeholderSVG('Pub 5', 1920, 1080) },
  { id: 6, title: 'Cartographie des Partenaires de Développement au Tchad', description: 'Répertoire cartographié des acteurs du développement.', publication_type: 'Cartographie', publication_date: '2024-11-01', image: placeholderSVG('Pub 6', 1920, 1080) },
];

export const MOCK_TRAININGS = [
  { id: 1, title: 'Formation Certifiante en Suivi-Évaluation', description: 'Programme intensif de 5 jours couvrant les fondamentaux.', start_date: '2025-03-10', location: 'N\'Djamena, Tchad', max_participants: 25, image: placeholderSVG('Formation 1', 1920, 1080) },
  { id: 2, title: 'Atelier Power BI pour le Suivi de Projets', description: 'Formation pratique à la création de tableaux de bord.', start_date: '2025-04-15', location: 'En ligne (Zoom)', max_participants: 30, image: placeholderSVG('Formation 2', 1920, 1080) },
  { id: 3, title: 'Maîtrise de KoboToolbox', description: 'Formation complète à la collecte de données mobiles.', start_date: '2025-05-05', location: 'N\'Djamena, Tchad', max_participants: 20, image: placeholderSVG('Formation 3', 1920, 1080) },
];

export const MOCK_TESTIMONIALS = [
  { id: 1, name: 'Jean-Pierre Mbaye', position: 'Coordinateur de Programme', organization: 'PNUD Tchad', content: 'Le CESEPD a réalisé une évaluation exceptionnelle de notre programme.', image: placeholderSVG('Témoignage 1', 200, 200) },
  { id: 2, name: 'Dr. Sarah Johnson', position: 'Directrice Pays', organization: 'OXFAM Tchad', content: 'Une équipe de consultants hautement professionnels.', image: placeholderSVG('Témoignage 2', 200, 200) },
  { id: 3, name: 'M. Issa Abdelkader', position: 'Secrétaire Général', organization: 'Ministère du Plan Tchad', content: 'Le CESEPD nous accompagne depuis plusieurs années.', image: placeholderSVG('Témoignage 3', 200, 200) },
];

export const MOCK_PARTNERS = [
  { id: 1, name: 'PNUD', logo: placeholderSVG('PNUD', 200, 100) },
  { id: 2, name: 'UNICEF', logo: placeholderSVG('UNICEF', 200, 100) },
  { id: 3, name: 'OXFAM', logo: placeholderSVG('OXFAM', 200, 100) },
  { id: 4, name: 'Banque Mondiale', logo: placeholderSVG('Banque Mondiale', 200, 100) },
  { id: 5, name: 'Union Européenne', logo: placeholderSVG('UE', 200, 100) },
  { id: 6, name: 'USAID', logo: placeholderSVG('USAID', 200, 100) },
  { id: 7, name: 'GIZ', logo: placeholderSVG('GIZ', 200, 100) },
  { id: 8, name: 'AFD', logo: placeholderSVG('AFD', 200, 100) },
];
