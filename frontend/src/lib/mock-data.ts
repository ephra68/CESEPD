// ============================================================
// DONNÉES DE DÉMONSTRATION POUR LE DÉVELOPPEMENT
// Images réelles (Unsplash / Wikimedia Commons)
// ============================================================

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
  { id: 1, first_name: 'Mahamat', last_name: 'Saleh', position: 'Directeur Général', expertise: 'Suivi-Évaluation, Statistiques', email: 'm.saleh@cesepd.com', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face' },
  { id: 2, first_name: 'Fatimé', last_name: 'Moussa', position: 'Directrice des Opérations', expertise: 'Gestion de projets, SIG', email: 'f.moussa@cesepd.com', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face' },
  { id: 3, first_name: 'Djimé', last_name: 'Tchari', position: 'Chef de Service Études', expertise: 'Études, Recherches', email: 'd.tchari@cesepd.com', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face' },
  { id: 4, first_name: 'Amina', last_name: 'Touré', position: 'Responsable Formation', expertise: 'Renforcement des capacités', email: 'a.toure@cesepd.com', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face' },
  { id: 5, first_name: 'Hassan', last_name: 'Brahim', position: 'Expert SIG', expertise: 'SIG, Télédétection', email: 'h.brahim@cesepd.com', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face' },
  { id: 6, first_name: 'Mariam', last_name: 'Adam', position: 'Experte en Évaluation', expertise: 'Évaluation de programmes', email: 'm.adam@cesepd.com', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face' },
];

export const MOCK_PROJECTS = [
  { id: 1, title: 'Évaluation du Programme National de Développement Sanitaire', description: 'Évaluation à mi-parcours du programme national de santé au Tchad.', status: 'completed', location: 'Tchad', start_date: '2024-01-15', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=450&fit=crop' },
  { id: 2, title: 'Cartographie des Infrastructures Éducatives', description: 'Réalisation d\'un SIG complet des établissements scolaires.', status: 'completed', location: 'N\'Djamena, Tchad', start_date: '2024-03-01', image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800&h=450&fit=crop' },
  { id: 3, title: 'Enquête de Référence - Projet Sécurité Alimentaire', description: 'Étude baseline pour un projet de sécurité alimentaire.', status: 'completed', location: 'Région du Lac, Tchad', start_date: '2024-06-01', image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=450&fit=crop' },
  { id: 4, title: 'Formation des Acteurs du Suivi-Évaluation', description: 'Programme de formation certifiante pour 45 cadres.', status: 'ongoing', location: 'N\'Djamena, Tchad', start_date: '2025-01-10', image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=450&fit=crop' },
  { id: 5, title: 'Système de Suivi pour Projet WASH', description: 'Mise en place d\'un système digital de suivi.', status: 'ongoing', location: 'Plusieurs régions, Tchad', start_date: '2025-02-15', image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&h=450&fit=crop' },
  { id: 6, title: 'Analyse des Données du Programme VIH/SIDA', description: 'Analyse des données de prévalence et de prise en charge VIH.', status: 'upcoming', location: 'Tchad', start_date: '2025-06-01', image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&h=450&fit=crop' },
];

export const MOCK_PUBLICATIONS = [
  { id: 1, title: 'Rapport d\'Évaluation du Programme National de Développement 2020-2024', description: 'Analyse complète des indicateurs de performance.', publication_type: 'Rapport d\'évaluation', publication_date: '2024-12-15', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=450&fit=crop' },
  { id: 2, title: 'Atlas de la Pauvreté au Tchad : Approche Spatiale', description: 'Étude cartographique des disparités régionales de pauvreté.', publication_type: 'Publication scientifique', publication_date: '2024-09-01', image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=450&fit=crop' },
  { id: 3, title: 'Guide Méthodologique du Suivi-Évaluation', description: 'Guide pratique pour la mise en place de systèmes de suivi-évaluation.', publication_type: 'Guide technique', publication_date: '2024-06-15', image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=450&fit=crop' },
  { id: 4, title: 'Étude sur l\'Impact des Projets de Développement Rural', description: 'Analyse d\'impact des interventions de développement rural.', publication_type: 'Étude d\'impact', publication_date: '2024-03-01', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&h=450&fit=crop' },
  { id: 5, title: 'Rapport Annuel 2024 du CESEPD', description: 'Bilan des activités et réalisations du cabinet.', publication_type: 'Rapport annuel', publication_date: '2025-01-30', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop' },
  { id: 6, title: 'Cartographie des Partenaires de Développement au Tchad', description: 'Répertoire cartographié des acteurs du développement.', publication_type: 'Cartographie', publication_date: '2024-11-01', image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&h=450&fit=crop' },
];

export const MOCK_TRAININGS = [
  { id: 1, title: 'Formation Certifiante en Suivi-Évaluation', description: 'Programme intensif de 5 jours couvrant les fondamentaux.', start_date: '2025-03-10', location: 'N\'Djamena, Tchad', max_participants: 25, image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=450&fit=crop' },
  { id: 2, title: 'Atelier Power BI pour le Suivi de Projets', description: 'Formation pratique à la création de tableaux de bord.', start_date: '2025-04-15', location: 'En ligne (Zoom)', max_participants: 30, image: 'https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?w=800&h=450&fit=crop' },
  { id: 3, title: 'Maîtrise de KoboToolbox', description: 'Formation complète à la collecte de données mobiles.', start_date: '2025-05-05', location: 'N\'Djamena, Tchad', max_participants: 20, image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=800&h=450&fit=crop' },
];

export const MOCK_TESTIMONIALS = [
  { id: 1, name: 'Jean-Pierre Mbaye', position: 'Coordinateur de Programme', organization: 'PNUD Tchad', content: 'Le CESEPD a réalisé une évaluation exceptionnelle de notre programme.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face' },
  { id: 2, name: 'Dr. Sarah Johnson', position: 'Directrice Pays', organization: 'OXFAM Tchad', content: 'Une équipe de consultants hautement professionnels.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face' },
  { id: 3, name: 'M. Issa Abdelkader', position: 'Secrétaire Général', organization: 'Ministère du Plan Tchad', content: 'Le CESEPD nous accompagne depuis plusieurs années.', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face' },
];

export const MOCK_PARTNERS = [
  { id: 1, name: 'PNUD', acronym: 'PNUD', color: '#0072BC', type: 'Nations Unies' },
  { id: 2, name: 'UNICEF', acronym: 'UNICEF', color: '#1CABE2', type: 'Nations Unies' },
  { id: 3, name: 'OXFAM', acronym: 'OXFAM', color: '#61A534', type: 'ONG Internationale' },
  { id: 4, name: 'Banque Mondiale', acronym: 'BM', color: '#0033A0', type: 'Institution Financière' },
  { id: 5, name: 'Union Européenne', acronym: 'UE', color: '#003399', type: 'Institution' },
  { id: 6, name: 'USAID', acronym: 'USAID', color: '#BA0C2F', type: 'Agence Bilatérale' },
  { id: 7, name: 'GIZ', acronym: 'GIZ', color: '#DA251D', type: 'Coopération Allemande' },
  { id: 8, name: 'AFD', acronym: 'AFD', color: '#007A5E', type: 'Coopération Française' },
];
