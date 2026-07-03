# Software Architecture Document (SAD)
## Cabinet d'Étude en Suivi et Évaluation de Projet de Développement (CESEPD)

**Version:** 1.0.0  
**Date:** 2026-07-03  
**Statut:** Architecture Initiale  
**Auteur:** Tech Lead & Architecte Logiciel Senior  

---

## Table des matières

1. [Introduction](#introduction)
2. [Vision et Objectifs](#vision-et-objectifs)
3. [Architecture Globale](#architecture-globale)
4. [Arborescence du Projet](#arborescence-du-projet)
5. [Architecture Backend](#architecture-backend)
6. [Architecture Frontend](#architecture-frontend)
7. [Architecture API](#architecture-api)
8. [Gestion des Médias](#gestion-des-médias)
9. [Gestion des Permissions](#gestion-des-permissions)
10. [Conventions de Nommage](#conventions-de-nommage)
11. [Bonnes Pratiques](#bonnes-pratiques)
12. [Évolutivité et Extensibilité](#evolutibilite-et-extensibilite)
13. [Considérations Non-Fonctionnelles](#considerations-non-fonctionnelles)

---

## 1. Introduction

Ce document définit l'architecture logicielle du site web institutionnel CESEPD. Il s'agit d'un site web professionnel avec :
- Une partie **publique** d'information et de communication
- Une partie **administrative** (CMS) pour la gestion du contenu

### Principes Directeurs

- **Simplicité** : Architecture compréhensible et maintenable
- **Maintenabilité** : Code facile à modifier et à déboguer
- **Performance** : Optimisé pour les utilisateurs finaux
- **Sécurité** : Respecte les bonnes pratiques OWASP
- **Évolutivité** : Extensible sans refonte majeure
- **SEO** : Pensé pour le référencement dès la conception
- **Expérience Développeur** : Outils et workflows cohérents

---

## 2. Vision et Objectifs

### 2.1 Objectifs Métier

- Présenter les services du cabinet de manière professionnelle
- Permettre aux visiteurs de découvrir les réalisations et l'équipe
- Faciliter les communications (contact, actualités)
- Offrir une gestion de contenu simple et intuitive aux administrateurs
- Assurer une performance optimale et une disponibilité 24/7

### 2.2 Objectifs Techniques

- Stack moderne et largement utilisé (Laravel 12 + React)
- Architecture maintenable et professionnelle
- CI/CD automatisé avec GitHub Actions
- Déploiement containerisé avec Docker
- Pas de sur-ingénierie : rester pragmatique et simple

### 2.3 Utilisateurs Principaux

| Rôle | Description |
|------|-------------|
| **Visiteur** | Consulte le site publiquement, accès en lecture seule |
| **Administrateur** | Gère tous les contenus et utilisateurs |
| **Éditeur** | Crée et modifie des contenus (articles, services, etc.) |
| **Gestionnaire** | Gère un domaine spécifique (ex: formation, actualités) |

---

## 3. Architecture Globale

### 3.1 Vue d'ensemble

```
┌─────────────────────────────────────────────────────────────┐
│                      Clients / Navigateurs                   │
└────────────────┬────────────────────────────────────┬────────┘
                 │                                    │
          ┌──────▼──────────┐            ┌───────────▼──────┐
          │  Frontend React │            │  Administration  │
          │  Vite + TS      │            │   (React Admin)  │
          │  Tailwind CSS   │            │                  │
          └──────┬──────────┘            └───────────┬──────┘
                 │                                    │
                 └────────────┬─────────────┬─────────┘
                              │             │
                    ┌─────────▼─────────────▼─────┐
                    │   API Gateway (Nginx)       │
                    │   - SSL/TLS                 │
                    │   - Rate Limiting           │
                    │   - Compression             │
                    └─────────┬───────────────────┘
                              │
                    ┌─────────▼────────────────────┐
                    │   Backend API Laravel 12    │
                    │   - REST API                │
                    │   - Authentication          │
                    │   - Authorization           │
                    │   - Business Logic          │
                    └─────────┬────────────────────┘
                              │
                    ┌─────────▼─────────────────────┐
                    │     Données & Services       │
                    ├─────────────────────────────┤
                    │ PostgreSQL │ Redis │ Storage │
                    └─────────────────────────────┘
```

### 3.2 Décisions Architecturales

#### **3.2.1 Architecture en Couches (Layered Architecture)**

L'architecture suit un modèle **Feature-Based** plutôt que Layer-Based :

```
Frontend (React)
    ├── Présentation (Components)
    ├── Routes
    ├── Features (Services, Consultants, etc.)
    └── Services API (axios)
    
Backend (Laravel)
    ├── Controllers (API Endpoints)
    ├── Services (Business Logic)
    ├── Models (Data Access)
    └── Repositories (Data Abstraction)
    
Database (PostgreSQL)
    └── Tables, Migrations, Indexes
```

#### Justification

- **Feature-based vs Layer-based** : 
  - ✅ Meilleure cohésion
  - ✅ Isolement des domaines métier
  - ✅ Équipes autonomes
  - ✅ Plus facile à maintenir et à tester
  - ✅ Évolution du projet sans impact global

#### **3.2.2 Séparation Frontend/Backend**

- **Frontend** : Application React complètement découplée
- **Backend** : API REST exposée via HTTP
- **Avantages** :
  - Indépendance technologique
  - Scalabilité différenciée
  - Réutilisation de l'API (mobile, admin)
  - Facilité de déploiement
  - Cache-friendly (HTTP standards)

#### **3.2.3 SPA (Single Page Application)**

Le frontend est une SPA React :
- ✅ Expérience utilisateur fluide
- ✅ Chargement instantané des pages
- ✅ Interaction en temps réel
- ⚠️ Nécessite une bonne implémentation SEO (voir section 13.4)

#### **3.2.4 API REST Stateless**

- Chaque requête contient toutes les informations nécessaires
- Sessions gérées via JWT (Sanctum)
- Scalable horizontalement
- Cacheable aux niveaux HTTP et CDN

---

## 4. Arborescence du Projet

### 4.1 Structure Racine

```
cesepd/
├── backend/                      # API Laravel
├── frontend/                      # SPA React
├── docker/                        # Configuration Docker
├── docs/                          # Documentation
├── scripts/                       # Scripts utilitaires
├── .github/                       # Configuration GitHub Actions
├── .gitignore
├── docker-compose.yml            # Orchestration locale
├── docker-compose.prod.yml       # Orchestration production
├── README.md
└── ARCHITECTURE.md               # Ce document
```

### 4.2 Backend - Structure Complète

```
backend/
├── app/
│   ├── Domains/                         # Feature-Based Organization
│   │   ├── Auth/
│   │   │   ├── Controllers/AuthController.php
│   │   │   ├── Models/User.php
│   │   │   ├── Services/AuthService.php
│   │   │   ├── Requests/LoginRequest.php
│   │   │   ├── Resources/UserResource.php
│   │   │   ├── Policies/UserPolicy.php
│   │   │   ├── Events/UserLoggedIn.php
│   │   │   ├── Listeners/LogUserLogin.php
│   │   │   ├── Tests/
│   │   │   │   ├── Feature/LoginTest.php
│   │   │   │   └── Unit/AuthServiceTest.php
│   │   │   └── Routes/ (défini dans routes/api.php)
│   │   │
│   │   ├── Services/                  # Services offerts par CESEPD
│   │   │   ├── Controllers/ServiceController.php
│   │   │   ├── Models/Service.php
│   │   │   ├── Services/ServiceService.php
│   │   │   ├── Repositories/ServiceRepository.php
│   │   │   ├── Requests/StoreServiceRequest.php
│   │   │   ├── Requests/UpdateServiceRequest.php
│   │   │   ├── Resources/ServiceResource.php
│   │   │   ├── Resources/ServiceCollectionResource.php
│   │   │   ├── Policies/ServicePolicy.php
│   │   │   ├── Events/ServiceCreated.php
│   │   │   ├── Events/ServiceUpdated.php
│   │   │   ├── Tests/
│   │   │   │   ├── Feature/ServiceTest.php
│   │   │   │   └── Unit/ServiceServiceTest.php
│   │   │   └── Routes/
│   │   │
│   │   ├── Consultants/               # Équipe/Consultants
│   │   │   ├── Controllers/ConsultantController.php
│   │   │   ├── Models/Consultant.php
│   │   │   ├── Services/ConsultantService.php
│   │   │   ├── Repositories/ConsultantRepository.php
│   │   │   ├── Requests/...
│   │   │   ├── Resources/...
│   │   │   ├── Policies/ConsultantPolicy.php
│   │   │   ├── Tests/
│   │   │   └── Routes/
│   │   │
│   │   ├── Publications/              # Rapports, articles académiques
│   │   │   ├── Controllers/PublicationController.php
│   │   │   ├── Models/Publication.php
│   │   │   ├── Services/PublicationService.php
│   │   │   ├── Requests/...
│   │   │   ├── Resources/...
│   │   │   ├── Tests/
│   │   │   └── Routes/
│   │   │
│   │   ├── News/                     # Actualités
│   │   │   ├── Controllers/NewsController.php
│   │   │   ├── Models/News.php
│   │   │   ├── Services/NewsService.php
│   │   │   ├── Requests/...
│   │   │   ├── Resources/...
│   │   │   ├── Tests/
│   │   │   └── Routes/
│   │   │
│   │   ├── Projects/                 # Réalisations
│   │   │   ├── Controllers/ProjectController.php
│   │   │   ├── Models/Project.php
│   │   │   ├── Services/ProjectService.php
│   │   │   ├── Requests/...
│   │   │   ├── Resources/...
│   │   │   ├── Tests/
│   │   │   └── Routes/
│   │   │
│   │   ├── Trainings/                # Formations
│   │   │   ├── Controllers/TrainingController.php
│   │   │   ├── Models/Training.php
│   │   │   ├── Services/TrainingService.php
│   │   │   ├── Requests/...
│   │   │   ├── Resources/...
│   │   │   ├── Tests/
│   │   │   └── Routes/
│   │   │
│   │   ├── Opportunities/            # Opportunités
│   │   │   ├── Controllers/OpportunityController.php
│   │   │   ├── Models/Opportunity.php
│   │   │   ├── Services/OpportunityService.php
│   │   │   ├── Requests/...
│   │   │   ├── Resources/...
│   │   │   ├── Tests/
│   │   │   └── Routes/
│   │   │
│   │   ├── Testimonials/             # Témoignages
│   │   │   ├── Controllers/TestimonialController.php
│   │   │   ├── Models/Testimonial.php
│   │   │   ├── Services/TestimonialService.php
│   │   │   ├── Requests/...
│   │   │   ├── Resources/...
│   │   │   ├── Tests/
│   │   │   └── Routes/
│   │   │
│   │   ├── Partners/                 # Partenaires
│   │   │   ├── Controllers/PartnerController.php
│   │   │   ├── Models/Partner.php
│   │   │   ├── Services/PartnerService.php
│   │   │   ├── Requests/...
│   │   │   ├── Resources/...
│   │   │   ├── Tests/
│   │   │   └── Routes/
│   │   │
│   │   ├── Gallery/                  # Galerie (photos, vidéos)
│   │   │   ├── Controllers/GalleryController.php
│   │   │   ├── Models/Gallery.php
│   │   │   ├── Models/GalleryItem.php
│   │   │   ├── Services/GalleryService.php
│   │   │   ├── Requests/...
│   │   │   ├── Resources/...
│   │   │   ├── Tests/
│   │   │   └── Routes/
│   │   │
│   │   ├── Contact/                  # Formulaire de contact
│   │   │   ├── Controllers/ContactController.php
│   │   │   ├── Services/ContactService.php
│   │   │   ├── Requests/StoreContactRequest.php
│   │   │   ├── Mail/ContactMail.php
│   │   │   ├── Events/ContactSubmitted.php
│   │   │   ├── Listeners/SendContactNotification.php
│   │   │   ├── Tests/
│   │   │   └── Routes/
│   │   │
│   │   ├── Settings/                 # Configuration du site
│   │   │   ├── Controllers/SettingController.php
│   │   │   ├── Models/Setting.php
│   │   │   ├── Services/SettingService.php
│   │   │   ├── Requests/...
│   │   │   ├── Resources/...
│   │   │   ├── Policies/SettingPolicy.php
│   │   │   ├── Tests/
│   │   │   └── Routes/
│   │   │
│   │   └── Roles/                    # Gestion des rôles & permissions
│   │       ├── Controllers/RoleController.php
│   │       ├── Models/Role.php (via Spatie)
│   │       ├── Services/RoleService.php
│   │       ├── Requests/...
│   │       ├── Resources/...
│   │       ├── Policies/RolePolicy.php
│   │       ├── Tests/
│   │       └── Routes/
│   │
│   ├── Shared/                       # Code partagé
│   │   ├── Enums/
│   │   │   └── RoleEnum.php
│   │   ├── Exceptions/
│   │   │   ├── ApiException.php
│   │   │   ├── ValidationException.php
│   │   │   └── NotFoundException.php
│   │   ├── Traits/
│   │   │   ├── Uuid.php
│   │   │   ├── Sluggable.php
│   │   │   ├── Timestampable.php
│   │   │   └── HasMedia.php
│   │   ├── Helpers/
│   │   │   ├── ResponseHelper.php
│   │   │   └── FileHelper.php
│   │   ├── Utils/
│   │   │   ├── Paginator.php
│   │   │   └── FilterBuilder.php
│   │   └── Middleware/
│   │       ├── ApiResponse.php
│   │       ├── ApiErrorHandler.php
│   │       ├── RateLimiting.php
│   │       └── LogApiRequests.php
│   │
│   ├── Console/
│   │   ├── Commands/
│   │   │   ├── CreateAdminCommand.php
│   │   │   ├── SyncPermissionsCommand.php
│   │   │   └── CleanOldMediaCommand.php
│   │   └── Kernel.php
│   │
│   ├── Http/
│   │   ├── Middleware/
│   │   │   ├── Authenticate.php
│   │   │   ├── TrustHosts.php
│   │   │   └── CustomCorsMiddleware.php
│   │   └── Kernel.php
│   │
│   ├── Exceptions/
│   │   └── Handler.php
│   │
│   └── Providers/
│       ├── AppServiceProvider.php
│       ├── RouteServiceProvider.php
│       ├── AuthServiceProvider.php
│       └── RepositoryServiceProvider.php
│
├── routes/
│   ├── api.php                      # Routes API
│   └── web.php                      # Routes web (redirection vers SPA)
│
├── database/
│   ├── migrations/
│   │   ├── 2024_01_01_000000_create_users_table.php
│   │   ├── 2024_01_01_000001_create_services_table.php
│   │   ├── 2024_01_01_000002_create_consultants_table.php
│   │   ├── 2024_01_01_000003_create_publications_table.php
│   │   ├── 2024_01_01_000004_create_news_table.php
│   │   ├── 2024_01_01_000005_create_projects_table.php
│   │   ├── 2024_01_01_000006_create_trainings_table.php
│   │   ├── 2024_01_01_000007_create_opportunities_table.php
│   │   ├── 2024_01_01_000008_create_testimonials_table.php
│   │   ├── 2024_01_01_000009_create_partners_table.php
│   │   ├── 2024_01_01_000010_create_galleries_table.php
│   │   ├── 2024_01_01_000011_create_settings_table.php
│   │   ├── 2024_01_01_000012_create_media_table.php
│   │   ├── 2024_01_01_000013_create_roles_permissions.php
│   │   └── ...
│   ├── seeders/
│   │   ├── DatabaseSeeder.php
│   │   ├── UserSeeder.php
│   │   ├── RoleSeeder.php
│   │   ├── PermissionSeeder.php
│   │   ├── SettingSeeder.php
│   │   └── ...
│   └── factories/
│       ├── UserFactory.php
│       ├── ServiceFactory.php
│       ├── ConsultantFactory.php
│       └── ...
│
├── storage/
│   ├── app/
│   │   ├── public/                   # Médias publics
│   │   │   ├── consultants/
│   │   │   ├── services/
│   │   │   ├── galleries/
│   │   │   ├── publications/
│   │   │   └── ...
│   │   └── private/                  # Médias privés
│   ├── logs/
│   └── framework/
│
├── tests/
│   ├── Feature/
│   │   ├── Auth/
│   │   ├── Services/
│   │   ├── Consultants/
│   │   └── ...
│   └── Unit/
│       ├── Services/
│       └── ...
│
├── config/
│   ├── app.php
│   ├── database.php
│   ├── filesystems.php
│   ├── sanctum.php
│   ├── queue.php
│   ├── mail.php
│   ├── cors.php
│   ├── cache.php
│   ├── permission.php (Spatie)
│   └── media.php
│
├── .env.example
├── artisan
├── composer.json
├── composer.lock
├── phpunit.xml
└── README.md
```

### 4.3 Frontend - Structure Complète

```
frontend/
├── src/
│   ├── app/                          # Configuration de l'application
│   │   ├── App.tsx                   # Composant racine
│   │   ├── main.tsx                  # Point d'entrée
│   │   ├── store.ts                  # Configuration TanStack Query
│   │   └── theme.ts                  # Thème Tailwind personnalisé
│   │
│   ├── layouts/                      # Layouts partagés
│   │   ├── MainLayout.tsx            # Layout public
│   │   ├── AdminLayout.tsx           # Layout admin
│   │   ├── AuthLayout.tsx            # Layout connexion
│   │   └── components/
│   │       ├── Header.tsx
│   │       ├── Footer.tsx
│   │       ├── Sidebar.tsx
│   │       ├── Navigation.tsx
│   │       └── Breadcrumb.tsx
│   │
│   ├── pages/                        # Pages publiques
│   │   ├── HomePage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ServicesPage.tsx
│   │   ├── ProjectsPage.tsx
│   │   ├── TeamPage.tsx
│   │   ├── NewsPage.tsx
│   │   ├── PublicationsPage.tsx
│   │   ├── OpportunitiesPage.tsx
│   │   ├── TrainingsPage.tsx
│   │   ├── TestimonialsPage.tsx
│   │   ├── PartnersPage.tsx
│   │   ├── GalleryPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── NotFoundPage.tsx
│   │   └── ErrorPage.tsx
│   │
│   ├── features/                     # Feature-based modules
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── LogoutButton.tsx
│   │   │   │   └── ProtectedRoute.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── useAuth.ts
│   │   │   │   ├── useLogin.ts
│   │   │   │   └── useLogout.ts
│   │   │   ├── services/
│   │   │   │   └── authService.ts
│   │   │   ├── types/
│   │   │   │   └── index.ts
│   │   │   └── store/
│   │   │       └── authStore.ts
│   │   │
│   │   ├── admin/
│   │   │   ├── pages/
│   │   │   │   ├── DashboardPage.tsx
│   │   │   │   ├── UserManagementPage.tsx
│   │   │   │   └── SettingsPage.tsx
│   │   │   ├── components/
│   │   │   │   ├── StatsCard.tsx
│   │   │   │   ├── DataTable.tsx
│   │   │   │   └── FormModal.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useAdminData.ts
│   │   │   └── services/
│   │   │       └── adminService.ts
│   │   │
│   │   ├── services/
│   │   │   ├── components/
│   │   │   │   ├── ServiceCard.tsx
│   │   │   │   ├── ServiceForm.tsx
│   │   │   │   ├── ServiceList.tsx
│   │   │   │   └── ServiceDetail.tsx
│   │   │   ├── pages/
│   │   │   │   ├── ServicesListPage.tsx
│   │   │   │   └── ServiceDetailPage.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── useServices.ts
│   │   │   │   ├── useServiceDetail.ts
│   │   │   │   └── useCreateService.ts
│   │   │   ├── services/
│   │   │   │   └── serviceService.ts
│   │   │   ├── types/
│   │   │   │   └── index.ts
│   │   │   └── store/
│   │   │       └── serviceStore.ts
│   │   │
│   │   ├── consultants/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── store/
│   │   │
│   │   ├── publications/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── store/
│   │   │
│   │   ├── news/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── store/
│   │   │
│   │   ├── projects/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── store/
│   │   │
│   │   ├── trainings/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── store/
│   │   │
│   │   ├── opportunities/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── store/
│   │   │
│   │   ├── testimonials/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── store/
│   │   │
│   │   ├── partners/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── store/
│   │   │
│   │   ├── gallery/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── store/
│   │   │
│   │   ├── contact/
│   │   │   ├── components/
│   │   │   │   ├── ContactForm.tsx
│   │   │   │   ├── ContactInfo.tsx
│   │   │   │   └── ContactMap.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useContactForm.ts
│   │   │   ├── services/
│   │   │   │   └── contactService.ts
│   │   │   └── types/
│   │   │       └── index.ts
│   │   │
│   │   └── common/
│   │       ├── components/
│   │       │   ├── Button.tsx
│   │       │   ├── Input.tsx
│   │       │   ├── Modal.tsx
│   │       │   ├── Pagination.tsx
│   │       │   ├── Spinner.tsx
│   │       │   ├── Alert.tsx
│   │       │   ├── Badge.tsx
│   │       │   └── Card.tsx
│   │       ├── hooks/
│   │       │   ├── useApi.ts
│   │       │   ├── useDebounce.ts
│   │       │   └── useLocalStorage.ts
│   │       ├── services/
│   │       │   └── apiClient.ts
│   │       └── types/
│   │           └── index.ts
│   │
│   ├── components/                   # Composants globaux réutilisables
│   │   ├── NotificationProvider.tsx
│   │   ├── LoadingProvider.tsx
│   │   └── ErrorBoundary.tsx
│   │
│   ├── hooks/                        # Hooks custom globaux
│   │   ├── useApi.ts
│   │   ├── useLocalStorage.ts
│   │   ├── useFetch.ts
│   │   ├── useWindowSize.ts
│   │   └── useIntersectionObserver.ts
│   │
│   ├── services/                     # Services API
│   │   ├── api.ts                    # Instance axios configurée
│   │   ├── queries.ts                # TanStack Query
│   │   └── mutations.ts
│   │
│   ├── routes/                       # Configuration des routes
│   │   ├── index.tsx
│   │   ├── publicRoutes.tsx
│   │   └── adminRoutes.tsx
│   │
│   ├── types/                        # Types TypeScript globaux
│   │   ├── index.ts
│   │   ├── api.ts
│   │   ├── common.ts
│   │   ├── user.ts
│   │   └── models.ts
│   │
│   ├── utils/                        # Fonctions utilitaires
│   │   ├── formatters.ts
│   │   ├── validators.ts
│   │   ├── constants.ts
│   │   ├── storage.ts
│   │   └── helpers.ts
│   │
│   ├── assets/
│   │   ├── images/
│   │   │   ├── logo.svg
│   │   │   ├── hero/
│   │   │   └── ...
│   │   ├── icons/
│   │   │   └── ...
│   │   ├── styles/
│   │   │   ├── global.css
│   │   │   ├── animations.css
│   │   │   └── variables.css
│   │   └── fonts/
│   │       └── ...
│   │
│   └── styles/                       # Styles globaux
│       ├── index.css
│       ├── tailwind.css
│       └── animations.css
│
├── public/                           # Fichiers statiques
│   ├── index.html
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml
│   └── manifest.json
│
├── tests/
│   ├── unit/
│   │   └── utils.test.ts
│   ├── integration/
│   │   └── services.test.ts
│   └── setup.ts
│
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── .eslintrc.json
├── .prettierrc.json
├── package.json
├── package-lock.json
└── README.md
```

### 4.4 Configuration & DevOps

```
docker/
├── nginx/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── ssl/                         # Certificats SSL
│
├── backend/
│   ├── Dockerfile
│   └── .dockerignore
│
└── frontend/
    ├── Dockerfile
    └── .dockerignore

.github/
├── workflows/
│   ├── ci.yml                        # Tests, lint, build
│   ├── cd.yml                        # Déploiement
│   └── code-quality.yml              # Quality gates
│
└── ISSUE_TEMPLATE/
    └── ...

scripts/
├── setup.sh                          # Initialisation projet
├── migrate.sh                        # Migrations DB
├── seed.sh                           # Seeders
├── backup.sh                         # Backup DB
├── deploy.sh                         # Déploiement
└── ...
```

---

## 5. Architecture Backend

### 5.1 Principes Fondamentaux

#### **5.1.1 Feature-Based Architecture**

Chaque fonctionnalité est organisée comme un **mini-module autonome** :

```
Domain/
├── Controllers/        # API Endpoints (HTTP)
├── Models/            # Eloquent Models (DB)
├── Services/          # Business Logic
├── Repositories/      # Data Access Layer
├── Requests/          # Form Requests (Validation)
├── Resources/         # API Serialization
├── Policies/          # Authorization
├── Events/            # Domain Events
├── Listeners/         # Event Handlers
└── Tests/             # Tests
```

**Avantages** :
- ✅ Cohésion maximale : toute la logique d'une fonctionnalité est regroupée
- ✅ Découplage : peu de dépendances entre domaines
- ✅ Testabilité : chaque domaine peut être testé indépendamment
- ✅ Scalabilité : nouvelles fonctionnalités = nouveau domaine
- ✅ Équipes autonomes : chaque équipe peut travailler sur son domaine

#### **5.1.2 Responsabilités des Couches**

| Couche | Responsabilité | Exemple |
|--------|---|---|
| **Controller** | Route HTTP vers la logique métier | Récupère une requête, appelle Service |
| **Service** | Orchestration & Business Logic | Valide données, appelle Repository, déclenche Events |
| **Repository** | Accès aux données | Queries, filtrage, pagination |
| **Model** | Structure & relations DB | Attributes, relationships |
| **Request** | Validation des données entrantes | Règles de validation |
| **Resource** | Formatage de sortie (API) | Transformation données pour client |
| **Policy** | Règles d'autorisation | Qui peut faire quoi |

#### **5.1.3 Flux de Traitement Typique**

```
1. Client (Frontend)
   ↓
2. HTTP Request → API Endpoint (Controller)
   ↓
3. Validation (Form Request)
   ↓
4. Authorization (Policy)
   ↓
5. Business Logic (Service)
   ├── Data retrieval (Repository)
   ├── Data transformation
   ├── Domain Logic
   └── Dispatch Events (if needed)
   ↓
6. Serialization (Resource)
   ↓
7. HTTP Response (JSON)
   ↓
8. Client (Frontend)
```

### 5.2 Controllers

#### **5.2.1 Principes**

- ✅ Thin controllers (minces)
- ✅ Pas de logique métier directe
- ✅ Délégation aux Services
- ✅ Validation via Form Requests
- ✅ Réponses standardisées

#### **5.2.2 Exemple : ServiceController**

```php
<?php

namespace App\Domains\Services\Controllers;

use App\Domains\Services\Requests\StoreServiceRequest;
use App\Domains\Services\Requests\UpdateServiceRequest;
use App\Domains\Services\Resources\ServiceResource;
use App\Domains\Services\Services\ServiceService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ServiceController extends BaseController
{
    public function __construct(private ServiceService $serviceService) {}

    /**
     * GET /api/services
     * List all services with pagination
     */
    public function index(Request $request): JsonResponse
    {
        $services = $this->serviceService->getAllPaginated(
            perPage: $request->get('per_page', 15),
            search: $request->get('search'),
            sort: $request->get('sort', '-created_at')
        );

        return $this->success(
            ServiceResource::collection($services),
            'Services retrieved successfully'
        );
    }

    /**
     * GET /api/services/{id}
     * Get single service
     */
    public function show(string $id): JsonResponse
    {
        $service = $this->serviceService->getById($id);

        return $this->success(
            new ServiceResource($service),
            'Service retrieved successfully'
        );
    }

    /**
     * POST /api/services
     * Create new service
     */
    public function store(StoreServiceRequest $request): JsonResponse
    {
        $this->authorize('create', Service::class);

        $service = $this->serviceService->create(
            $request->validated()
        );

        return $this->created(
            new ServiceResource($service),
            'Service created successfully'
        );
    }

    /**
     * PUT /api/services/{id}
     * Update service
     */
    public function update(
        string $id,
        UpdateServiceRequest $request
    ): JsonResponse {
        $service = $this->serviceService->getById($id);

        $this->authorize('update', $service);

        $updated = $this->serviceService->update(
            $id,
            $request->validated()
        );

        return $this->success(
            new ServiceResource($updated),
            'Service updated successfully'
        );
    }

    /**
     * DELETE /api/services/{id}
     * Delete service
     */
    public function destroy(string $id): JsonResponse
    {
        $service = $this->serviceService->getById($id);

        $this->authorize('delete', $service);

        $this->serviceService->delete($id);

        return $this->success(null, 'Service deleted successfully');
    }
}
```

### 5.3 Services

#### **5.3.1 Principes**

- ✅ Contiennent toute la logique métier
- ✅ Indépendants de la couche HTTP
- ✅ Peuvent être utilisés par CLI, Jobs, etc.
- ✅ Testables sans HTTP
- ✅ Orchestrent Repository, Models, Events

#### **5.3.2 Exemple : ServiceService**

```php
<?php

namespace App\Domains\Services\Services;

use App\Domains\Services\Events\ServiceCreated;
use App\Domains\Services\Events\ServiceUpdated;
use App\Domains\Services\Models\Service;
use App\Domains\Services\Repositories\ServiceRepository;
use App\Shared\Exceptions\NotFoundException;
use Illuminate\Pagination\LengthAwarePaginator;

class ServiceService
{
    public function __construct(
        private ServiceRepository $repository
    ) {}

    /**
     * Get all services with pagination
     */
    public function getAllPaginated(
        int $perPage = 15,
        ?string $search = null,
        string $sort = '-created_at'
    ): LengthAwarePaginator {
        return $this->repository->getAllPaginated(
            $perPage,
            $search,
            $sort
        );
    }

    /**
     * Get service by ID
     */
    public function getById(string $id): Service
    {
        $service = $this->repository->findById($id);

        if (!$service) {
            throw new NotFoundException('Service not found');
        }

        return $service;
    }

    /**
     * Create new service
     */
    public function create(array $data): Service
    {
        $service = $this->repository->create($data);

        // Dispatch event for observers/listeners
        event(new ServiceCreated($service));

        return $service;
    }

    /**
     * Update existing service
     */
    public function update(string $id, array $data): Service
    {
        $service = $this->getById($id);

        $updated = $this->repository->update($id, $data);

        event(new ServiceUpdated($updated));

        return $updated;
    }

    /**
     * Delete service
     */
    public function delete(string $id): void
    {
        $this->getById($id); // Verify exists

        $this->repository->delete($id);
    }

    /**
     * Get featured services
     */
    public function getFeatured(int $limit = 3): array
    {
        return $this->repository->getFeatured($limit);
    }
}
```

### 5.4 Repositories

#### **5.4.1 Principes**

- ✅ Abstraction de la couche données
- ✅ Encapsule les queries Eloquent
- ✅ Facilite les tests (mock-friendly)
- ✅ Centralise la logique de filtrage/tri
- ✅ Réutilisable par plusieurs Services

#### **5.4.2 Exemple : ServiceRepository**

```php
<?php

namespace App\Domains\Services\Repositories;

use App\Domains\Services\Models\Service;
use Illuminate\Pagination\LengthAwarePaginator;

class ServiceRepository
{
    /**
     * Get all services paginated with filters
     */
    public function getAllPaginated(
        int $perPage = 15,
        ?string $search = null,
        string $sort = '-created_at'
    ): LengthAwarePaginator {
        $query = Service::query();

        // Search
        if ($search) {
            $query->where('name', 'ilike', "%{$search}%")
                  ->orWhere('description', 'ilike', "%{$search}%");
        }

        // Sort
        $sortField = ltrim($sort, '-');
        $direction = str_starts_with($sort, '-') ? 'desc' : 'asc';
        $query->orderBy($sortField, $direction);

        return $query->paginate($perPage);
    }

    /**
     * Find by ID
     */
    public function findById(string $id): ?Service
    {
        return Service::find($id);
    }

    /**
     * Create
     */
    public function create(array $data): Service
    {
        return Service::create($data);
    }

    /**
     * Update
     */
    public function update(string $id, array $data): Service
    {
        $service = Service::findOrFail($id);
        $service->update($data);
        return $service->fresh();
    }

    /**
     * Delete
     */
    public function delete(string $id): bool
    {
        return Service::destroy($id) > 0;
    }

    /**
     * Get featured services
     */
    public function getFeatured(int $limit = 3): array
    {
        return Service::where('is_featured', true)
                      ->orderBy('created_at', 'desc')
                      ->limit($limit)
                      ->get()
                      ->toArray();
    }
}
```

### 5.5 Models

#### **5.5.1 Principes**

- ✅ Représentent les données et relations
- ✅ Contiennent les accesseurs/mutateurs
- ✅ Définissent les relations
- ✅ Utilisent les Traits pour le code commun
- ✅ Pas de logique métier complexe (va dans Service)

#### **5.5.2 Exemple : Service Model**

```php
<?php

namespace App\Domains\Services\Models;

use App\Shared\Traits\Uuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Service extends Model
{
    use HasFactory, SoftDeletes, Uuid;

    protected $fillable = [
        'name',
        'slug',
        'description',
        'icon',
        'is_featured',
        'order',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];

    protected $appends = ['url'];

    // Relationships
    public function consultants()
    {
        return $this->belongsToMany(Consultant::class);
    }

    public function projects()
    {
        return $this->belongsToMany(Project::class);
    }

    // Accessors
    public function getUrlAttribute(): string
    {
        return route('services.show', $this->id);
    }

    // Scopes
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    public function scopeActive($query)
    {
        return $query->where('active', true);
    }
}
```

### 5.6 Form Requests (Validation)

#### **5.6.1 Principes**

- ✅ Validation centralisée
- ✅ Autorisation par ressource
- ✅ Règles réutilisables
- ✅ Messages personnalisés
- ✅ Préparation des données

#### **5.6.2 Exemple : StoreServiceRequest**

```php
<?php

namespace App\Domains\Services\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreServiceRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('create', Service::class);
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255', 'unique:services'],
            'slug' => ['required', 'string', 'max:255', 'unique:services'],
            'description' => ['required', 'string', 'min:10', 'max:1000'],
            'icon' => ['nullable', 'string', 'max:50'],
            'is_featured' => ['boolean'],
            'order' => ['nullable', 'integer', 'min:0'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Le nom du service est obligatoire',
            'name.unique' => 'Ce service existe déjà',
            'slug.required' => 'Le slug est obligatoire',
            'description.required' => 'La description est obligatoire',
            'description.min' => 'La description doit contenir au moins 10 caractères',
        ];
    }

    public function validated($key = null, $default = null)
    {
        $validated = parent::validated($key, $default);

        // Generate slug if not provided
        if (!$validated['slug']) {
            $validated['slug'] = str()->slug($validated['name']);
        }

        return $validated;
    }
}
```

### 5.7 Resources (API Serialization)

#### **5.7.1 Principes**

- ✅ Formattent les données pour l'API
- ✅ Masquent les données sensibles
- ✅ Utilisent les relations
- ✅ Différenciables (Resource vs CollectionResource)
- ✅ Contrôlent ce que le client voit

#### **5.7.2 Exemple : ServiceResource**

```php
<?php

namespace App\Domains\Services\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ServiceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'icon' => $this->icon,
            'is_featured' => $this->is_featured,
            'order' => $this->order,
            'url' => $this->url,

            // Relations
            'consultants' => ConsultantResource::collection(
                $this->whenLoaded('consultants')
            ),
            'projects_count' => $this->when(
                $this->relationLoaded('projects'),
                $this->projects_count
            ),

            // Timestamps
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
```

### 5.8 Policies (Authorization)

#### **5.8.1 Principes**

- ✅ Centralisent les règles d'autorisation
- ✅ Utilisables dans Controllers et Requests
- ✅ Testables indépendamment
- ✅ Réutilisables

#### **5.8.2 Exemple : ServicePolicy**

```php
<?php

namespace App\Domains\Services\Policies;

use App\Domains\Auth\Models\User;
use App\Domains\Services\Models\Service;

class ServicePolicy
{
    /**
     * View any service
     */
    public function viewAny(User $user): bool
    {
        return true; // Tous peuvent voir
    }

    /**
     * View service
     */
    public function view(User $user, Service $service): bool
    {
        return true; // Publique
    }

    /**
     * Create service
     */
    public function create(User $user): bool
    {
        return $user->hasPermissionTo('create-services');
    }

    /**
     * Update service
     */
    public function update(User $user, Service $service): bool
    {
        return $user->hasPermissionTo('update-services') 
            || $user->isAdmin();
    }

    /**
     * Delete service
     */
    public function delete(User $user, Service $service): bool
    {
        return $user->hasPermissionTo('delete-services') 
            || $user->isAdmin();
    }
}
```

### 5.9 Events & Listeners

#### **5.9.1 Principes**

- ✅ Découplent les dépendances
- ✅ Permettent les actions asynchrones
- ✅ Auditables
- ✅ Extensibles

#### **5.9.2 Exemple : ServiceCreated Event**

```php
<?php

namespace App\Domains\Services\Events;

use App\Domains\Services\Models\Service;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ServiceCreated
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(public Service $service) {}
}
```

#### **5.9.3 Exemple : Listener (Envoi Email)**

```php
<?php

namespace App\Domains\Services\Listeners;

use App\Domains\Services\Events\ServiceCreated;
use App\Mail\ServiceCreatedMail;
use Illuminate\Support\Facades\Mail;

class SendServiceNotification
{
    public function handle(ServiceCreated $event): void
    {
        // Envoyer notification
        Mail::to(config('mail.admin_email'))
            ->queue(new ServiceCreatedMail($event->service));
    }
}
```

### 5.10 Routes

#### **5.10.1 Organisation des Routes**

```php
<?php
// routes/api.php

use App\Domains\Auth\Controllers\AuthController;
use App\Domains\Services\Controllers\ServiceController;
use App\Domains\Consultants\Controllers\ConsultantController;
// ... autres imports

Route::prefix('v1')->middleware(['api'])->group(function () {
    // Auth - Public
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/register', [AuthController::class, 'register']);
    
    // Auth - Protected
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);
    });

    // Services - Public (Read)
    Route::get('/services', [ServiceController::class, 'index']);
    Route::get('/services/{id}', [ServiceController::class, 'show']);

    // Services - Protected (CRUD)
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::post('/services', [ServiceController::class, 'store']);
        Route::put('/services/{id}', [ServiceController::class, 'update']);
        Route::delete('/services/{id}', [ServiceController::class, 'destroy']);
    });

    // Consultants - Public (Read)
    Route::get('/consultants', [ConsultantController::class, 'index']);
    Route::get('/consultants/{id}', [ConsultantController::class, 'show']);

    // Autres ressources...
    // Publications
    Route::get('/publications', [...]);
    Route::get('/publications/{id}', [...]);
    
    // News
    Route::get('/news', [...]);
    Route::get('/news/{id}', [...]);

    // Projects
    Route::get('/projects', [...]);
    Route::get('/projects/{id}', [...]);

    // Trainings
    Route::get('/trainings', [...]);
    Route::get('/trainings/{id}', [...]);

    // Opportunities
    Route::get('/opportunities', [...]);
    Route::get('/opportunities/{id}', [...]);

    // Testimonials
    Route::get('/testimonials', [...]);

    // Partners
    Route::get('/partners', [...]);

    // Gallery
    Route::get('/gallery', [...]);

    // Contact
    Route::post('/contact', [...]);

    // Admin - Protected
    Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
        Route::apiResource('users', UserController::class);
        Route::apiResource('roles', RoleController::class);
        Route::apiResource('settings', SettingController::class);
    });
});
```

---

## 6. Architecture Frontend

### 6.1 Principes Fondamentaux

#### **6.1.1 Feature-Based Organization**

Chaque fonctionnalité est autonome :

```
feature/
├── components/     # Composants spécifiques
├── pages/          # Pages/Conteneurs
├── hooks/          # Custom hooks
├── services/       # Appels API
├── types/          # Types TS
└── store/          # État (TanStack Query)
```

#### **6.1.2 Responsibilities**

| Niveau | Responsabilité | Exemple |
|--------|---|---|
| **Page** | Vue complète, orchestration | ServiceListPage |
| **Container** | Logique & état | useServices hook |
| **Component** | Présentation pure | ServiceCard |
| **Hook** | Logique réutilisable | useServices, useForm |
| **Service** | API Communication | serviceService.ts |
| **Type** | Types TypeScript | IService, CreateServiceDTO |

#### **6.1.3 Data Flow**

```
User Interaction (Browser)
           ↓
Component Event Handler
           ↓
Hook (useServices, useForm)
           ↓
Service (API Call - axios)
           ↓
TanStack Query (Caching)
           ↓
Backend API
           ↓
Response
           ↓
TanStack Query (Cache)
           ↓
Hook (re-render)
           ↓
Component (Re-render)
           ↓
User sees updated UI
```

### 6.2 Type Organization (TypeScript)

#### **6.2.1 Global Types**

```typescript
// src/types/index.ts
export type ApiResponse<T> = {
  success: boolean;
  data: T;
  message: string;
  pagination?: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
  };
};

export type PaginationParams = {
  page?: number;
  per_page?: number;
  search?: string;
  sort?: string;
};

export type ApiError = {
  code: string;
  message: string;
  details?: Record<string, string[]>;
};
```

#### **6.2.2 Domain Models**

```typescript
// src/types/models.ts
export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Consultant {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar: string;
  services: Service[];
  created_at: string;
  updated_at: string;
}

export type CreateServiceDTO = Omit<Service, 'id' | 'created_at' | 'updated_at'>;
export type UpdateServiceDTO = Partial<CreateServiceDTO>;
```

### 6.3 Components

#### **6.3.1 Component Patterns**

**Presentational Components** (Pure, Stateless)

```tsx
// src/features/services/components/ServiceCard.tsx
import React from 'react';
import { Service } from '@/types/models';

interface ServiceCardProps {
  service: Service;
  onClick?: (id: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onClick,
}) => {
  return (
    <div
      className="rounded-lg border border-gray-200 p-6 cursor-pointer hover:shadow-lg"
      onClick={() => onClick?.(service.id)}
    >
      <div className="mb-4">
        <i className={`text-3xl text-blue-600 ${service.icon}`} />
      </div>
      <h3 className="text-xl font-bold mb-2">{service.name}</h3>
      <p className="text-gray-600 line-clamp-3">{service.description}</p>
      {service.is_featured && (
        <span className="inline-block mt-3 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
          Featured
        </span>
      )}
    </div>
  );
};
```

**Container Components** (Smart, Stateful)

```tsx
// src/features/services/pages/ServicesListPage.tsx
import React from 'react';
import { useServices } from '../hooks/useServices';
import { ServiceCard } from '../components/ServiceCard';
import { useNavigate } from 'react-router-dom';

export const ServicesListPage: React.FC = () => {
  const navigate = useNavigate();
  const { services, isLoading, error } = useServices();

  if (isLoading) return <div className="text-center py-8">Loading...</div>;
  if (error) return <div className="text-center py-8 text-red-600">{error}</div>;

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services?.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onClick={(id) => navigate(`/services/${id}`)}
          />
        ))}
      </div>
    </div>
  );
};
```

### 6.4 Custom Hooks

#### **6.4.1 API Communication Hook**

```typescript
// src/features/services/hooks/useServices.ts
import { useQuery } from '@tanstack/react-query';
import { serviceService } from '../services/serviceService';
import { Service } from '@/types/models';

export const useServices = (params = {}) => {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ['services', params],
    queryFn: () => serviceService.list(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    services: data?.data as Service[] | undefined,
    pagination: data?.pagination,
    isLoading,
    error: error?.message,
    isError,
  };
};
```

#### **6.4.2 Form Hook**

```typescript
// src/features/services/hooks/useCreateService.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceService } from '../services/serviceService';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createServiceSchema } from '../validations';

export const useCreateService = () => {
  const queryClient = useQueryClient();

  const form = useForm({
    resolver: zodResolver(createServiceSchema),
  });

  const mutation = useMutation({
    mutationFn: (data) => serviceService.create(data),
    onSuccess: () => {
      // Invalidate cache
      queryClient.invalidateQueries({ queryKey: ['services'] });
      form.reset();
    },
  });

  return {
    form,
    isLoading: mutation.isPending,
    error: mutation.error?.message,
    submit: form.handleSubmit((data) => mutation.mutate(data)),
  };
};
```

### 6.5 Services (API Layer)

#### **6.5.1 API Client Configuration**

```typescript
// src/services/api.ts
import axios, { AxiosInstance, AxiosError } from 'axios';

export const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.VITE_API_URL || 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle responses
apiClient.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Redirect to login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

#### **6.5.2 Feature Service**

```typescript
// src/features/services/services/serviceService.ts
import { apiClient } from '@/services/api';
import { Service, CreateServiceDTO, UpdateServiceDTO } from '@/types/models';
import { ApiResponse, PaginationParams } from '@/types';

export const serviceService = {
  async list(params?: PaginationParams): Promise<ApiResponse<Service[]>> {
    const response = await apiClient.get('/services', { params });
    return response;
  },

  async getById(id: string): Promise<ApiResponse<Service>> {
    return apiClient.get(`/services/${id}`);
  },

  async create(data: CreateServiceDTO): Promise<ApiResponse<Service>> {
    return apiClient.post('/services', data);
  },

  async update(
    id: string,
    data: UpdateServiceDTO
  ): Promise<ApiResponse<Service>> {
    return apiClient.put(`/services/${id}`, data);
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/services/${id}`);
  },
};
```

### 6.6 Routing

#### **6.6.1 Route Configuration**

```typescript
// src/routes/index.tsx
import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { AdminLayout } from '@/layouts/AdminLayout';
import { AuthLayout } from '@/layouts/AuthLayout';

// Pages
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { ContactPage } from '@/pages/ContactPage';

// Admin Pages
import { AdminDashboard } from '@/features/admin/pages/DashboardPage';

// Auth
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'contact', element: <ContactPage /> },
    ],
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <LoginPage /> },
    ],
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
    ],
  },
]);
```

### 6.7 State Management (TanStack Query)

#### **6.7.1 Configuration**

```typescript
// src/app/store.ts
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
```

#### **6.7.2 Usage in App**

```tsx
// src/app/App.tsx
import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router-dom';
import { queryClient } from './store';
import { router } from '@/routes';

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
```

### 6.8 Form Validation (React Hook Form + Zod)

```typescript
// src/features/services/validations/index.ts
import { z } from 'zod';

export const createServiceSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  slug: z.string().min(3, 'Slug must be at least 3 characters'),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(1000, 'Description must not exceed 1000 characters'),
  icon: z.string().optional(),
  is_featured: z.boolean().default(false),
});

export type CreateServiceFormData = z.infer<typeof createServiceSchema>;
```

---

## 7. Architecture API

### 7.1 Conventions REST

#### **7.1.1 Endpoints Standards**

| Méthode | Endpoint | Description | Auth |
|---------|----------|---|---|
| GET | `/api/v1/services` | Lister ressources | - |
| GET | `/api/v1/services/{id}` | Détail ressource | - |
| POST | `/api/v1/services` | Créer ressource | ✓ |
| PUT | `/api/v1/services/{id}` | Remplacer ressource | ✓ |
| PATCH | `/api/v1/services/{id}` | Modifier partiellement | ✓ |
| DELETE | `/api/v1/services/{id}` | Supprimer ressource | ✓ |

#### **7.1.2 Versioning**

- **URL-based** : `/api/v1`, `/api/v2`
- Raison : Facilite la migration progressive
- Coexistence de versions possibles

### 7.2 Réponses Standardisées

#### **7.2.1 Succès**

```json
{
  "success": true,
  "data": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "name": "Service 1",
    "description": "..."
  },
  "message": "Service retrieved successfully"
}
```

#### **7.2.2 Succès avec Pagination**

```json
{
  "success": true,
  "data": [...],
  "message": "Services retrieved successfully",
  "pagination": {
    "total": 150,
    "per_page": 15,
    "current_page": 1,
    "last_page": 10,
    "from": 1,
    "to": 15
  }
}
```

#### **7.2.3 Erreur**

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": {
      "name": ["Name is required"],
      "email": ["Email must be valid"]
    }
  }
}
```

#### **7.2.4 Codes HTTP**

| Code | Signification |
|------|---|
| 200 | OK - Succès |
| 201 | Created - Ressource créée |
| 204 | No Content - Suppression réussie |
| 400 | Bad Request - Données invalides |
| 401 | Unauthorized - Authentification requise |
| 403 | Forbidden - Accès refusé |
| 404 | Not Found - Ressource inexistante |
| 422 | Unprocessable Entity - Validation échouée |
| 429 | Too Many Requests - Rate limit |
| 500 | Server Error - Erreur serveur |

### 7.3 Ressources API Complètes

#### **7.3.1 Authentification**

```
POST   /api/v1/auth/login
POST   /api/v1/auth/register
POST   /api/v1/auth/logout
GET    /api/v1/auth/me
POST   /api/v1/auth/refresh-token
POST   /api/v1/auth/forgot-password
POST   /api/v1/auth/reset-password
```

#### **7.3.2 Services**

```
GET    /api/v1/services
POST   /api/v1/services
GET    /api/v1/services/{id}
PUT    /api/v1/services/{id}
PATCH  /api/v1/services/{id}
DELETE /api/v1/services/{id}
```

#### **7.3.3 Consultants/Équipe**

```
GET    /api/v1/consultants
POST   /api/v1/consultants
GET    /api/v1/consultants/{id}
PUT    /api/v1/consultants/{id}
DELETE /api/v1/consultants/{id}
```

#### **7.3.4 Publications**

```
GET    /api/v1/publications
POST   /api/v1/publications
GET    /api/v1/publications/{id}
PUT    /api/v1/publications/{id}
DELETE /api/v1/publications/{id}
GET    /api/v1/publications/{id}/download
```

#### **7.3.5 Actualités**

```
GET    /api/v1/news
POST   /api/v1/news
GET    /api/v1/news/{id}
PUT    /api/v1/news/{id}
DELETE /api/v1/news/{id}
```

#### **7.3.6 Réalisations/Projets**

```
GET    /api/v1/projects
POST   /api/v1/projects
GET    /api/v1/projects/{id}
PUT    /api/v1/projects/{id}
DELETE /api/v1/projects/{id}
GET    /api/v1/projects/{id}/consultants
```

#### **7.3.7 Formations**

```
GET    /api/v1/trainings
POST   /api/v1/trainings
GET    /api/v1/trainings/{id}
PUT    /api/v1/trainings/{id}
DELETE /api/v1/trainings/{id}
GET    /api/v1/trainings/{id}/register
```

#### **7.3.8 Opportunités**

```
GET    /api/v1/opportunities
POST   /api/v1/opportunities
GET    /api/v1/opportunities/{id}
PUT    /api/v1/opportunities/{id}
DELETE /api/v1/opportunities/{id}
POST   /api/v1/opportunities/{id}/apply
```

#### **7.3.9 Témoignages**

```
GET    /api/v1/testimonials
POST   /api/v1/testimonials (visitor)
GET    /api/v1/testimonials/{id}
PUT    /api/v1/testimonials/{id}
DELETE /api/v1/testimonials/{id}
```

#### **7.3.10 Partenaires**

```
GET    /api/v1/partners
POST   /api/v1/partners
GET    /api/v1/partners/{id}
PUT    /api/v1/partners/{id}
DELETE /api/v1/partners/{id}
```

#### **7.3.11 Galerie**

```
GET    /api/v1/gallery
POST   /api/v1/gallery
GET    /api/v1/gallery/{id}
PUT    /api/v1/gallery/{id}
DELETE /api/v1/gallery/{id}
POST   /api/v1/gallery/{id}/images
DELETE /api/v1/gallery/{id}/images/{imageId}
```

#### **7.3.12 Contact**

```
POST   /api/v1/contact
```

#### **7.3.13 Administration**

```
# Utilisateurs
GET    /api/v1/admin/users
POST   /api/v1/admin/users
GET    /api/v1/admin/users/{id}
PUT    /api/v1/admin/users/{id}
DELETE /api/v1/admin/users/{id}

# Rôles & Permissions
GET    /api/v1/admin/roles
POST   /api/v1/admin/roles
GET    /api/v1/admin/roles/{id}
PUT    /api/v1/admin/roles/{id}
DELETE /api/v1/admin/roles/{id}

GET    /api/v1/admin/permissions
GET    /api/v1/admin/permissions/{roleId}

# Paramètres
GET    /api/v1/admin/settings
PUT    /api/v1/admin/settings
```

---

## 8. Gestion des Médias

### 8.1 Architecture des Médias

#### **8.1.1 Stockage**

```
storage/
├── app/
│   ├── public/
│   │   ├── consultants/          # Photos de consultant
│   │   │   └── {id}/{filename}
│   │   ├── services/             # Images services
│   │   │   └── {id}/{filename}
│   │   ├── galleries/            # Galerie photos
│   │   │   ├── {id}/
│   │   │   │   ├── original/
│   │   │   │   ├── thumbnail/
│   │   │   │   └── medium/
│   │   ├── projects/             # Images projets
│   │   │   └── {id}/{filename}
│   │   ├── news/                 # Images actualités
│   │   │   └── {id}/{filename}
│   │   ├── trainings/            # Images formations
│   │   │   └── {id}/{filename}
│   │   └── partners/             # Logos partenaires
│   │       └── {id}/{filename}
│   │
│   └── private/
│       ├── publications/         # PDF, rapports
│       │   └── {id}/{filename}
│       └── cvs/                  # CV consultants
│           └── {id}/{filename}
```

#### **8.1.2 Structure Database**

```sql
CREATE TABLE media (
    id UUID PRIMARY KEY,
    mediaable_type VARCHAR(255),
    mediaable_id UUID,
    name VARCHAR(255),
    filename VARCHAR(255),
    mime_type VARCHAR(100),
    size INTEGER,
    path VARCHAR(255),
    url VARCHAR(255),
    metadata JSON,
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    FOREIGN KEY (mediaable_id) REFERENCES services(id)
);

CREATE TABLE gallery_items (
    id UUID PRIMARY KEY,
    gallery_id UUID,
    title VARCHAR(255),
    description TEXT,
    media_id UUID,
    order INT,
    created_at TIMESTAMP,
    FOREIGN KEY (gallery_id) REFERENCES galleries(id),
    FOREIGN KEY (media_id) REFERENCES media(id)
);
```

### 8.2 Gestion des Images

#### **8.2.1 Optimisation**

- **Formats** : WebP, JPG, PNG
- **Redimensionnement** : Génération automatique de thumbs
- **Compression** : 80% qualité pour web
- **Responsive** : Multiple sizes (@1x, @2x)

#### **8.2.2 CDN Integration**

Pour production, intégrer un CDN comme :
- Cloudflare
- AWS CloudFront
- ImageKit
- Cloudinary

### 8.3 Service de Gestion des Médias

```php
<?php

namespace App\Shared\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\ImageManager;

class MediaService
{
    public function __construct(private ImageManager $imageManager) {}

    /**
     * Uploader une image
     */
    public function uploadImage(
        UploadedFile $file,
        string $folder,
        ?array $sizes = null
    ): array {
        $filename = $this->generateFilename($file);
        $path = "{$folder}/{$filename}";

        // Original
        Storage::disk('public')->put($path, file_get_contents($file));

        // Thumbnails
        $meta = [
            'original' => $path,
            'sizes' => [],
        ];

        if ($sizes) {
            foreach ($sizes as $size => $dimensions) {
                $thumb = $this->createThumbnail(
                    $file,
                    $dimensions,
                    $size
                );
                $thumbPath = "{$folder}/{$size}/{$filename}";
                Storage::disk('public')->put($thumbPath, $thumb);
                $meta['sizes'][$size] = $thumbPath;
            }
        }

        return $meta;
    }

    /**
     * Uploader un PDF (documents privés)
     */
    public function uploadDocument(
        UploadedFile $file,
        string $folder
    ): string {
        $filename = $this->generateFilename($file);
        $path = "{$folder}/{$filename}";

        Storage::disk('private')->put($path, file_get_contents($file));

        return $path;
    }

    private function generateFilename(UploadedFile $file): string
    {
        $timestamp = now()->timestamp;
        $extension = $file->getClientOriginalExtension();
        return "{$timestamp}." . strtolower($extension);
    }
}
```

---

## 9. Gestion des Permissions

### 9.1 Modèle RBAC (Role-Based Access Control)

#### **9.1.1 Rôles Prédéfinis**

| Rôle | Accès | Permissions |
|------|-------|---|
| **Super Admin** | Complète | Toutes |
| **Admin** | Gestion | Tous contenus + Users + Roles |
| **Éditeur** | Créer/Modifier | Contenus non-critiques |
| **Gestionnaire** | Domaine | Contenus d'un domaine spécifique |
| **Visiteur** | Lecture | Contenu publique seulement |

#### **9.1.2 Définition des Rôles**

```php
<?php

// database/seeders/RoleSeeder.php

use Spatie\Permission\Models\Role, Permission;

$roles = [
    'super_admin' => [
        'view-dashboard',
        'manage-users',
        'manage-roles',
        'manage-all-content',
        'manage-settings',
    ],
    'admin' => [
        'view-dashboard',
        'manage-users',
        'manage-roles',
        'manage-all-content',
        'manage-settings',
    ],
    'editor' => [
        'view-dashboard',
        'create-services',
        'update-own-services',
        'delete-own-services',
        'create-news',
        'update-own-news',
        'delete-own-news',
        'create-publications',
        'update-own-publications',
    ],
    'manager' => [
        'view-dashboard',
        'manage-services',
        'manage-consultants',
        'manage-projects',
    ],
];

foreach ($roles as $roleId => $permissions) {
    $role = Role::firstOrCreate(['name' => $roleId]);
    $role->syncPermissions($permissions);
}
```

### 9.2 Permissions Granulaires

#### **9.2.1 Permissions par Module**

```
Services:
  - view-services (publique)
  - create-services (admin)
  - update-services (admin)
  - delete-services (admin)
  - manage-services (admin)

Consultants:
  - view-consultants
  - create-consultants (admin)
  - update-consultants (admin)
  - delete-consultants (admin)

Publications:
  - view-publications
  - create-publications (editor)
  - update-publications (admin, author)
  - delete-publications (admin, author)
  - download-publications

News:
  - view-news
  - create-news (editor)
  - update-news (admin, author)
  - delete-news (admin, author)

Users:
  - view-users (admin)
  - create-users (admin)
  - update-users (admin, self)
  - delete-users (super_admin)

Roles:
  - manage-roles (admin)
  - manage-permissions (super_admin)

Settings:
  - view-settings (admin)
  - update-settings (super_admin)
```

### 9.3 Authorization in Code

#### **9.3.1 Dans les Policies**

```php
public function update(User $user, Service $service): bool
{
    // Super Admin peut tout faire
    if ($user->hasRole('super_admin')) {
        return true;
    }

    // Admin peut mettre à jour tous les services
    if ($user->hasRole('admin')) {
        return true;
    }

    // Éditeur peut mettre à jour ses propres services
    if ($user->hasRole('editor') && $service->author_id === $user->id) {
        return true;
    }

    return false;
}
```

#### **9.3.2 Dans les Contrôleurs**

```php
public function update(UpdateServiceRequest $request, string $id)
{
    $service = Service::findOrFail($id);

    $this->authorize('update', $service); // Utilise Policy

    // ...
}
```

#### **9.3.3 Dans les Middleware**

```php
Route::middleware(['auth:sanctum', 'can:manage-services'])->group(function () {
    Route::apiResource('services', ServiceController::class);
});
```

---

## 10. Conventions de Nommage

### 10.1 Backend Laravel

#### **10.1.1 Fichiers & Dossiers**

```
PascalCase pour:
  - Controllers: ServiceController.php
  - Models: Service.php
  - Requests: StoreServiceRequest.php, UpdateServiceRequest.php
  - Resources: ServiceResource.php
  - Policies: ServicePolicy.php
  - Events: ServiceCreated.php
  - Listeners: SendServiceNotification.php

camelCase pour:
  - Fonctions: storeService(), getServices()
  - Variables: $serviceId, $userData

snake_case pour:
  - Tables: services, consultants, gallery_items
  - Colonnes: service_id, created_at, is_featured
  - Migrations: 2024_01_01_000000_create_services_table.php
  - Config: 'mail.from', 'database.default'
```

#### **10.1.2 Routes**

```
Ressources RESTful:
  - /api/v1/services (CRUD standard)
  - /api/v1/consultants
  - /api/v1/publications

Actions personnalisées:
  - POST /api/v1/opportunities/{id}/apply
  - POST /api/v1/contact
  - GET /api/v1/publications/{id}/download

Préfixes d'administration:
  - /api/v1/admin/users
  - /api/v1/admin/roles
  - /api/v1/admin/settings
```

#### **10.1.3 Modèles & Migrations**

```
Noms de modèles: Singulier (Service, Consultant, Publication)
Noms de tables: Pluriel (services, consultants, publications)

Colonnes de relation:
  - {model}_id: service_id, consultant_id
  - Pivot table: consultant_service (alphabétique)

Colonnes booléennes:
  - is_{adj}: is_featured, is_active, is_published

Colonnes de dates:
  - created_at, updated_at, deleted_at
  - published_at, started_at, ended_at
```

### 10.2 Frontend React

#### **10.2.1 Fichiers & Dossiers**

```
PascalCase (Composants):
  - ServiceCard.tsx
  - ConsultantForm.tsx
  - Header.tsx

camelCase (Fichiers non-composant):
  - serviceService.ts
  - useServices.ts
  - constants.ts
  - helpers.ts

snake_case:
  - Dossiers features: consultants, publications, news
```

#### **10.2.2 Composants**

```
Noms de composants: PascalCase (React convention)
  - ServiceCard
  - ConsultantList
  - ContactForm
  - LoadingSpinner

Props interface:
  interface ServiceCardProps {
    service: Service;
    onClick?: (id: string) => void;
  }

Hooks personnalisés: useXxx
  - useServices
  - useConsultants
  - useContactForm
  - useLocalStorage
```

#### **10.2.3 Fichiers**

```
Services (API):
  - serviceService.ts (actions CRUD)

Hooks:
  - useServices.ts (logique de données)
  - useForm.ts (gestion formulaire)

Types:
  - index.ts (types généraux)
  - models.ts (domaines métier)

Utils:
  - formatters.ts (format données)
  - validators.ts (validation)
  - constants.ts (valeurs fixes)
```

### 10.3 Base de Données

#### **10.3.1 Conventions PostgreSQL**

```sql
-- Tables: pluriel, snake_case
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Colonnes: snake_case, suffixe _id pour relations
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    is_featured BOOLEAN DEFAULT false,
    order INT DEFAULT 0,
    
    -- Relations: {table_singulier}_id
    consultant_id UUID REFERENCES consultants(id),
    
    -- Timestamps standards
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP, -- Soft delete
    
    -- Index
    CONSTRAINT services_name_unique UNIQUE(name)
);

-- Pivot table: alphabétique
CREATE TABLE consultant_service (
    id UUID PRIMARY KEY,
    consultant_id UUID NOT NULL,
    service_id UUID NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (consultant_id) REFERENCES consultants(id),
    FOREIGN KEY (service_id) REFERENCES services(id),
    UNIQUE(consultant_id, service_id)
);
```

---

## 11. Bonnes Pratiques

### 11.1 Principes SOLID

#### **S - Single Responsibility Principle**
- Chaque classe a une seule raison de changer
- Controllers gèrent HTTP, Services gèrent métier, Repositories gèrent données

#### **O - Open/Closed Principle**
- Ouvert à l'extension, fermé à la modification
- Utiliser l'héritage et les interfaces plutôt que modifier le code existant

#### **L - Liskov Substitution Principle**
- Les sous-classes doivent être substituables à la classe parent
- Respecter les contrats (interfaces)

#### **I - Interface Segregation Principle**
- Préférer plusieurs petites interfaces spécifiques
- Plutôt qu'une grande interface générique

#### **D - Dependency Inversion Principle**
- Dépendre d'abstractions, pas d'implémentations concrètes
- Utiliser l'injection de dépendances

### 11.2 DRY (Don't Repeat Yourself)

- ✅ Créer des Traits pour le code commun
- ✅ Utiliser des helpers et fonctions utilitaires
- ✅ Centraliser la validation (Form Requests)
- ✅ Réutiliser les hooks React

### 11.3 KISS (Keep It Simple, Stupid)

- ✅ Code simple et lisible
- ✅ Éviter la sur-ingénierie
- ✅ Pas de patterns "just in case"
- ✅ Commenter le complexe, pas l'évident

### 11.4 Clean Code

```php
// ❌ Mauvais
function getData($a, $b) {
    return $a * $b;
}

// ✅ Bon
function calculateTotalCost(float $unitPrice, int $quantity): float
{
    return $unitPrice * $quantity;
}

// ❌ Mauvais
$d = Carbon::now();
$ad = $d->addDays(7);

// ✅ Bon
$today = Carbon::now();
$weekFromNow = $today->addDays(7);
```

### 11.5 Responsive Design

```tsx
// ✅ Mobile-first avec Tailwind
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {services.map(service => (
    <ServiceCard key={service.id} service={service} />
  ))}
</div>
```

### 11.6 Accessibilité (a11y)

```tsx
// ✅ Attributs ARIA
<button
  aria-label="Close dialog"
  className="text-xl"
  onClick={onClose}
>
  ✕
</button>

// ✅ Sémantique HTML
<article>
  <h1>Service Title</h1>
  <p>Description</p>
</article>
```

### 11.7 Performance

#### **Backend**
- ✅ Eager loading des relations (Eloquent)
- ✅ Index sur les colonnes fréquemment interrogées
- ✅ Pagination pour les grandes collections
- ✅ Cache (Redis) pour les données stables

#### **Frontend**
- ✅ Code splitting (lazy loading)
- ✅ Image optimization (WebP, lazy)
- ✅ Minification & compression
- ✅ Tree shaking
- ✅ Caching des queries (TanStack Query)

### 11.8 SEO

#### **Backend**
```php
// ✅ Meta tags dans les Models
class Service extends Model {
    public function getMeta(): array {
        return [
            'title' => $this->name . ' - CESEPD',
            'description' => substr($this->description, 0, 160),
            'keywords' => 'service, cesepd, consulting',
            'og:image' => $this->getImageUrl(),
        ];
    }
}
```

#### **Frontend**
```tsx
// ✅ Helmet pour les meta tags
import { Helmet } from 'react-helmet-async';

export const ServiceDetailPage: React.FC = () => {
  const { service } = useServiceDetail();

  return (
    <>
      <Helmet>
        <title>{service.name} - CESEPD</title>
        <meta name="description" content={service.description} />
        <meta property="og:image" content={service.image} />
      </Helmet>
      {/* Content */}
    </>
  );
};
```

### 11.9 Sécurité OWASP

#### **Authentification & Session**
- ✅ JWT / Sanctum pour les sessions
- ✅ HTTPS obligatoire
- ✅ Tokens courts (15 min), refresh longs (7 jours)
- ✅ Hash des mots de passe (bcrypt)

#### **Validation**
- ✅ Valider coté serveur TOUJOURS
- ✅ Form Requests Laravel
- ✅ Zod côté client (UX seulement)

#### **Autorisation**
- ✅ Policies pour le fine-grained access
- ✅ Vérifier les permissions à chaque action
- ✅ Pas de confiance au client

#### **Protection**
- ✅ CSRF: Token CSRF côté formulaires
- ✅ CORS: Configuration stricte
- ✅ Rate limiting: Limiter les tentatives
- ✅ SQL Injection: Toujours utiliser des paramètres liés

### 11.10 Testing

#### **Backend**
```php
// ✅ Tests Feature
class ServiceTest extends TestCase {
    public function test_get_services_returns_list()
    {
        $services = Service::factory(3)->create();

        $response = $this->getJson('/api/v1/services');

        $response->assertStatus(200)
                 ->assertJsonCount(3, 'data');
    }

    public function test_unauthorized_user_cannot_create_service()
    {
        $response = $this->postJson('/api/v1/services', [
            'name' => 'New Service',
        ]);

        $response->assertStatus(401);
    }
}
```

#### **Frontend**
```tsx
// ✅ Tests Composant
import { render, screen } from '@testing-library/react';
import { ServiceCard } from './ServiceCard';

describe('ServiceCard', () => {
  it('renders service name', () => {
    const service = { id: '1', name: 'Test Service' };
    render(<ServiceCard service={service} />);

    expect(screen.getByText('Test Service')).toBeInTheDocument();
  });
});
```

---

## 12. Évolutivité et Extensibilité

### 12.1 Préparation pour Multilingue

#### **Backend**

```php
// Ajouter colonne translations
Schema::table('services', function (Blueprint $table) {
    $table->json('translations')->nullable(); // ['fr' => [...], 'en' => [...]]
});

// Ou utiliser une table séparée
Schema::create('service_translations', function (Blueprint $table) {
    $table->id();
    $table->uuid('service_id');
    $table->string('locale'); // 'fr', 'en'
    $table->string('name');
    $table->text('description');
    $table->timestamps();
    $table->unique(['service_id', 'locale']);
});
```

#### **Frontend**

```tsx
// i18n setup
import i18n from 'i18next';

i18n.init({
  resources: {
    en: { translation: { ... } },
    fr: { translation: { ... } },
  },
  defaultLanguage: 'fr',
});

// Usage
<p>{t('services.title')}</p>
```

### 12.2 Préparation pour Espace Client

#### **Nouveaux Domaines**

```
app/Domains/
├── ClientSpace/
│   ├── Controllers/
│   │   ├── ClientDashboardController.php
│   │   └── MyProjectsController.php
│   ├── Models/
│   │   └── ClientAccount.php
│   └── Services/
│       └── ClientService.php

Frontend: src/features/client/
```

#### **Routes**

```php
Route::middleware(['auth:sanctum', 'client'])->prefix('client')->group(function () {
    Route::get('/dashboard', [ClientDashboardController::class, 'dashboard']);
    Route::get('/projects', [MyProjectsController::class, 'index']);
});
```

### 12.3 Préparation pour Paiement en Ligne

```php
// Nouveau domaine: Billing
app/Domains/Billing/
├── Controllers/PaymentController.php
├── Models/Invoice.php
├── Models/Payment.php
├── Services/PaymentService.php
├── Requests/ProcessPaymentRequest.php

// Routes
POST   /api/v1/invoices/{id}/pay
GET    /api/v1/invoices
```

### 12.4 Préparation pour Newsletter

```php
app/Domains/Newsletter/
├── Controllers/SubscriberController.php
├── Models/NewsletterSubscriber.php
├── Services/NewsletterService.php
├── Jobs/SendNewsletter.php

// Routes
POST   /api/v1/newsletter/subscribe
POST   /api/v1/newsletter/unsubscribe
```

### 12.5 Préparation pour Recherche Avancée

```php
// Utiliser Elasticsearch ou Meilisearch
composer require meilisearch/meilisearch-laravel-scout

// Dans Model
class Publication extends Model {
    use Searchable;
    
    public function toSearchableArray(): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'content' => $this->content,
            'type' => $this->type,
            'created_at' => $this->created_at,
        ];
    }
}

// Frontend: Advanced filters
<SearchBar
  filters={['type', 'date', 'author']}
  onSearch={handleSearch}
/>
```

### 12.6 Préparation pour API Publique

```php
// Nouveau domaine: PublicAPI
app/Domains/PublicAPI/
├── Controllers/PublicServiceController.php
├── Resources/PublicServiceResource.php
├── Requests/ApiKeyRequest.php

// Routes
Route::prefix('public-api/v1')->group(function () {
    Route::middleware(['api-key'])->group(function () {
        Route::get('/services', [PublicServiceController::class, 'index']);
    });
});

// Rate limiting par clé API
Route::middleware(['throttle:api-key:100,60'])->group(...);
```

---

## 13. Considérations Non-Fonctionnelles

### 13.1 Performance

#### **Backend**
- **Query Optimization** : N+1 queries via eager loading
- **Caching** : Redis pour settings, featured items
- **Pagination** : 15-25 items par page
- **Compression** : Gzip automatique

#### **Frontend**
- **Bundle Size** : < 500KB
- **Time to Interactive** : < 3 secondes
- **Lighthouse Score** : > 90
- **Core Web Vitals** : Optimisés

#### **Database**
- **Indexes** : Sur slug, created_at, is_featured
- **Soft Deletes** : Conservent la data historique
- **Partitioning** : Future si DB > 10 GB

### 13.2 Scalabilité

#### **Horizontal**
- API stateless → Multi-instance possible
- Sessions JWT → Pas besoin de sticky sessions
- Cache distribué → Redis partagé

#### **Vertical**
- Optimisation des queries (index)
- Cache agressif (Redis)
- Lazy loading des images
- CDN pour assets statiques

### 13.3 Monitoring & Logging

```php
// Logging
Log::channel('api')->info('Service created', [
    'service_id' => $service->id,
    'user_id' => Auth::id(),
]);

// Monitoring (ex: Sentry)
\Sentry\captureException($exception);
```

### 13.4 Disaster Recovery

- **Backups** : Quotidiens PostgreSQL
- **Versioning** : GitHub pour code
- **CI/CD** : Tests avant déploiement
- **Monitoring** : Alertes sur erreurs critiques

### 13.5 SEO Technical

#### **Server-Side Rendering (SSR) - Optionnel**

Pour un site hautement indexé, envisager Next.js SSR à la place de SPA React pur.

```typescript
// Alternative à explorer plus tard
import { renderToPipeableStream } from 'react-dom/server';

// Routes
GET /services → SSR HTML
GET /services/{id} → SSR HTML
GET /api/v1/services → API JSON
```

#### **Sitemap & Robots.txt**

```xml
<!-- public/robots.txt -->
User-agent: *
Allow: /
Disallow: /admin
Disallow: /api

Sitemap: https://cesepd.com/sitemap.xml
```

#### **Structured Data (JSON-LD)**

```tsx
<Helmet>
  <script type="application/ld+json">
    {JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'CESEPD',
      url: 'https://cesepd.com',
      logo: 'https://cesepd.com/logo.svg',
    })}
  </script>
</Helmet>
```

### 13.6 Deployment Architecture

```
┌─────────────────┐
│     Client      │
└────────┬────────┘
         │
    ┌────▼────────────────┐
    │   CloudFlare CDN    │ (SSL, Caching)
    └────┬────────────────┘
         │
    ┌────▼────────────────┐
    │   Nginx Reverse     │
    │   Proxy (Balancer)  │
    └────┬────────────────┘
         │
    ┌────┴─────────┬──────────┐
    │              │          │
┌───▼──┐      ┌───▼──┐   ┌──▼───┐
│App 1 │      │App 2 │   │App 3 │ (Docker Containers)
└───┬──┘      └───┬──┘   └──┬───┘
    │              │        │
    └──────────────┼────────┘
                   │
            ┌──────▼──────┐
            │  PostgreSQL │ (Primary)
            │  Database   │ (+ Replica)
            └─────────────┘
                   │
            ┌──────▼──────┐
            │   Redis     │ (Cache)
            │   Server    │
            └─────────────┘
                   │
            ┌──────▼──────┐
            │S3/Storage   │ (Media)
            │   Bucket    │
            └─────────────┘
```

---

## 14. Plan de Mise en Œuvre

### 14.1 Phase 1 : Fondations (Semaines 1-2)

- ✅ Setup Docker & Docker Compose
- ✅ Initialisation Laravel & React
- ✅ Configuration Auth (Sanctum)
- ✅ Setup CI/CD (GitHub Actions)

### 14.2 Phase 2 : Backend Fondamental (Semaines 3-4)

- ✅ Tous les Models & Migrations
- ✅ Domaine Auth complet
- ✅ Controllers base (CRUD génériques)
- ✅ Tests unitaires

### 14.3 Phase 3 : Frontend Fondamental (Semaines 5-6)

- ✅ Layouts de base
- ✅ Routes principales
- ✅ Composants réutilisables
- ✅ API client setup

### 14.4 Phase 4 : Modules Publics (Semaines 7-10)

- ✅ Services
- ✅ Consultants
- ✅ Publications
- ✅ News
- ✅ Contact

### 14.5 Phase 5 : Admin & CMS (Semaines 11-14)

- ✅ Dashboard
- ✅ CRUD admin pour tous les modules
- ✅ Permissions & Roles
- ✅ Galerie media

### 14.6 Phase 6 : Polish & Optimisation (Semaines 15-16)

- ✅ SEO
- ✅ Performance
- ✅ Tests e2e
- ✅ Documentation

---

## 15. Conclusion

Cette architecture est :

- ✅ **Professionnelle** : Suit les standards industrie
- ✅ **Maintenable** : Code propre et organisé
- ✅ **Scalable** : Extensible sans refonte
- ✅ **Performante** : Optimisée dès la conception
- ✅ **Sécurisée** : Respecte les bonnes pratiques
- ✅ **Testable** : Couverture de tests complète
- ✅ **Évolutive** : Prête pour multilingue, paiements, etc.

Elle doit servir de **référence unique** pour toute l'équipe de développement et être **maintenue à jour** au fur et à mesure de l'évolution du projet.

---

**Document versionné - Mise à jour : 2026-07-03**
