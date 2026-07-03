# Implementation Checklist

Guide étape par étape pour la mise en œuvre de l'architecture CESEPD.

## 📋 Phase 1 : Fondations (Semaines 1-2)

### 1.1 Setup Projet

- [ ] Créer repository GitHub
- [ ] Initialiser Git (`.gitignore`, branching strategy)
- [ ] Créer structure dossiers racine
  - [ ] `backend/`
  - [ ] `frontend/`
  - [ ] `docker/`
  - [ ] `docs/`
  - [ ] `scripts/`
  - [ ] `.github/workflows/`

### 1.2 Docker & Composition

- [ ] Créer `docker-compose.yml` (dev)
- [ ] Créer `docker-compose.prod.yml` (prod)
- [ ] Dockerfile backend (PHP 8.4)
- [ ] Dockerfile frontend (Node.js)
- [ ] Dockerfile Nginx
- [ ] `docker/.env` template
- [ ] Tester : `docker-compose up`

### 1.3 Backend Initialization

- [ ] `composer create-project laravel/laravel backend`
- [ ] Configurar `.env` (DB, APP_KEY, etc.)
- [ ] Installer packages essentiels:
  - [ ] `spatie/laravel-permission`
  - [ ] `laravel/sanctum`
  - [ ] `laravel/tinker`
  - [ ] `laravel-json-api/laravel`
- [ ] Setup PostgreSQL connection
- [ ] `php artisan key:generate`
- [ ] `php artisan storage:link`

### 1.4 Frontend Initialization

- [ ] `npm create vite@latest frontend -- --template react-ts`
- [ ] Installer packages essentiels:
  - [ ] `react-router-dom`
  - [ ] `@tanstack/react-query`
  - [ ] `react-hook-form`
  - [ ] `zod` & `@hookform/resolvers`
  - [ ] `axios`
  - [ ] `tailwindcss`
  - [ ] `@headlessui/react`
- [ ] Configurer Tailwind CSS
- [ ] Créer `.env.example`

### 1.5 Authentication Setup

- [ ] Publier config Sanctum : `php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"`
- [ ] Migrer : `php artisan migrate`
- [ ] Créer AuthController (login, register, logout, me)
- [ ] Créer Form Requests (LoginRequest, RegisterRequest)
- [ ] Créer AuthService
- [ ] Implémenter JWT/Bearer token response
- [ ] Tester endpoints auth (Postman/Insomnia)

### 1.6 CI/CD Setup

- [ ] Créer `.github/workflows/ci.yml`
  - [ ] Tester backend (PHPUnit)
  - [ ] Linter backend (PHPSTAN)
  - [ ] Tester frontend (Vitest)
  - [ ] Linter frontend (ESLint)
- [ ] Créer `.github/workflows/cd.yml`
  - [ ] Build Docker images
  - [ ] Push vers registry (Docker Hub/ECR)

### 1.7 Documentation

- [ ] Remplir README.md
- [ ] Créer ARCHITECTURE.md (copier template fourni)
- [ ] Documenter setup local
- [ ] Créer `.env.example` files

---

## 📦 Phase 2 : Backend Fondamental (Semaines 3-4)

### 2.1 Database Schema

- [ ] Migrer tous les models:
  - [ ] `users` (déjà existant)
  - [ ] `services`
  - [ ] `consultants`
  - [ ] `consultant_service` (pivot)
  - [ ] `publications`
  - [ ] `news`
  - [ ] `projects`
  - [ ] `project_consultant` (pivot)
  - [ ] `trainings`
  - [ ] `training_consultant` (pivot)
  - [ ] `opportunities`
  - [ ] `testimonials`
  - [ ] `partners`
  - [ ] `galleries`
  - [ ] `gallery_items`
  - [ ] `media`
  - [ ] `settings`
  - [ ] `roles` et `permissions` (Spatie)
- [ ] Créer indexes sur colonnes clés
- [ ] Tester migrations en local
- [ ] Créer seeders de données test

### 2.2 Models

- [ ] Créer `app/Domains/` structure
- [ ] Créer Model pour chaque ressource
- [ ] Définir fillable arrays
- [ ] Implémenter relations (belongsToMany, hasMany, etc.)
- [ ] Ajouter Traits: `Uuid`, `SoftDeletes`
- [ ] Ajouter Scopes (featured, active, etc.)
- [ ] Tester relations en tinker

### 2.3 Services

- [ ] Créer ServiceService pour chaque domain
- [ ] Implémenter CRUD operations
- [ ] Ajouter business logic (ex: getFeatured)
- [ ] Écrire unit tests pour services
- [ ] Implémenter error handling

### 2.4 Repositories

- [ ] Créer Repository pour chaque domain
- [ ] Implémenter data access patterns
- [ ] Ajouter filtering & sorting logic
- [ ] Implémenter pagination
- [ ] Tester queries

### 2.5 Controllers

- [ ] Créer BaseController avec helper methods
- [ ] Implémenter RESTful controllers
- [ ] Validation via Form Requests
- [ ] Retourner Resources (pas Models)
- [ ] Error handling cohérent

### 2.6 Form Requests

- [ ] Créer StoreXxxRequest & UpdateXxxRequest pour chaque resource
- [ ] Implémenter authorize() checks
- [ ] Ajouter rules() validations
- [ ] Traduire messages d'erreur (FR)
- [ ] Préparer données (slugs, etc.)

### 2.7 Resources

- [ ] Créer XxxResource pour chaque model
- [ ] Formater données pour API
- [ ] Masquer données sensibles
- [ ] Inclure relations (whenLoaded)
- [ ] Tester format JSON en Postman

### 2.8 Policies

- [ ] Créer Policy pour chaque resource
- [ ] Implémenter viewAny, view, create, update, delete
- [ ] Tester dans Form Requests

### 2.9 Routes

- [ ] Organiser routes/api.php
- [ ] Grouper par domain
- [ ] Appliquer middleware auth:sanctum
- [ ] Tester toutes les routes

### 2.10 Tests

- [ ] Écrire tests feature pour chaque endpoint
- [ ] Tests d'autorisation (Policy)
- [ ] Tests de validation
- [ ] Mocks pour dépendances externes
- [ ] Coverage > 80%

---

## 🎨 Phase 3 : Frontend Fondamental (Semaines 5-6)

### 3.1 Project Structure

- [ ] Créer dossiers:
  - [ ] `src/layouts/`
  - [ ] `src/pages/`
  - [ ] `src/features/`
  - [ ] `src/components/`
  - [ ] `src/hooks/`
  - [ ] `src/services/`
  - [ ] `src/types/`
  - [ ] `src/utils/`
  - [ ] `src/assets/`

### 3.2 TypeScript Setup

- [ ] Configurer `tsconfig.json` (strict mode)
- [ ] Créer `src/types/index.ts` avec types globaux
- [ ] Créer `src/types/models.ts` avec domain types
- [ ] Créer `src/types/api.ts` avec types API

### 3.3 API Layer

- [ ] Configurer `axios` instance avec interceptors
- [ ] Créer `src/services/api.ts`
- [ ] Implémenter error handling
- [ ] Implémenter token injection (Authorization)
- [ ] Tester requêtes API

### 3.4 Layouts

- [ ] Créer MainLayout (public)
- [ ] Créer AdminLayout (admin)
- [ ] Créer AuthLayout (login/register)
- [ ] Implémenter Header, Footer, Navigation
- [ ] Responsive design (mobile-first)

### 3.5 Routing

- [ ] Configurer React Router v6
- [ ] Créer `src/routes/index.tsx`
- [ ] Routes publiques
- [ ] Routes admin (protégées)
- [ ] Route not found (404)

### 3.6 Authentication

- [ ] Créer `AuthContext` ou store
- [ ] Implémenter login/logout
- [ ] Stocker token (localStorage/sessionStorage)
- [ ] Créer `ProtectedRoute` composant
- [ ] Créer `useAuth` hook

### 3.7 State Management (TanStack Query)

- [ ] Configurer `QueryClient`
- [ ] Créer `src/app/store.ts`
- [ ] Wrapper `QueryClientProvider` dans App
- [ ] Configurer stale time & gc time

### 3.8 Common Components

- [ ] Button
- [ ] Input / Textarea
- [ ] Select / Checkbox / Radio
- [ ] Modal / Dialog
- [ ] Card
- [ ] Alert / Toast
- [ ] Spinner / Skeleton
- [ ] Pagination

### 3.9 Styling

- [ ] Configurer Tailwind CSS
- [ ] Créer CSS custom properties pour colors
- [ ] Créer composants Tailwind-first
- [ ] Responsive breakpoints (mobile, tablet, desktop)

### 3.10 Testing Setup

- [ ] Configurer Vitest
- [ ] Configurer React Testing Library
- [ ] Écrire tests composants simples

---

## 🎯 Phase 4 : Modules Publics (Semaines 7-10)

### 4.1 Services Module

- [ ] Backend:
  - [ ] Model + Migration
  - [ ] ServiceService & ServiceRepository
  - [ ] ServiceController (GET all, GET one)
  - [ ] ServiceResource
  - [ ] Seeder
  - [ ] Tests
- [ ] Frontend:
  - [ ] `src/features/services/`
  - [ ] useServices hook
  - [ ] serviceService.ts
  - [ ] ServicesPage
  - [ ] ServiceCard component
  - [ ] ServiceDetail page

### 4.2 Consultants Module

- [ ] Backend:
  - [ ] Model + Migration
  - [ ] ConsultantService & ConsultantRepository
  - [ ] ConsultantController
  - [ ] ConsultantResource
  - [ ] Relations avec Services & Projects
  - [ ] Tests
- [ ] Frontend:
  - [ ] ConsultantsPage
  - [ ] ConsultantCard component
  - [ ] useConsultants hook

### 4.3 Publications Module

- [ ] Backend:
  - [ ] Model + Migration (avec media)
  - [ ] PublicationService
  - [ ] PublicationController
  - [ ] PublicationResource
  - [ ] Download action
  - [ ] Tests
- [ ] Frontend:
  - [ ] PublicationsPage
  - [ ] PublicationCard component
  - [ ] usePublications hook

### 4.4 News Module

- [ ] Backend:
  - [ ] Model + Migration
  - [ ] NewsService & NewsRepository
  - [ ] NewsController
  - [ ] NewsResource
  - [ ] Seeder
  - [ ] Tests
- [ ] Frontend:
  - [ ] NewsPage
  - [ ] NewsCard component
  - [ ] NewsDetail page
  - [ ] useNews hook

### 4.5 Projects Module

- [ ] Backend:
  - [ ] Model + Migration (+ consultants pivot)
  - [ ] ProjectService
  - [ ] ProjectController
  - [ ] ProjectResource
  - [ ] Tests
- [ ] Frontend:
  - [ ] ProjectsPage
  - [ ] ProjectCard component
  - [ ] useProjects hook

### 4.6 Trainings Module

- [ ] Backend:
  - [ ] Model + Migration
  - [ ] TrainingService
  - [ ] TrainingController
  - [ ] TrainingResource
  - [ ] Tests
- [ ] Frontend:
  - [ ] TrainingsPage
  - [ ] TrainingCard component
  - [ ] useTrainings hook

### 4.7 Opportunities Module

- [ ] Backend:
  - [ ] Model + Migration
  - [ ] OpportunityService
  - [ ] OpportunityController
  - [ ] OpportunityResource
  - [ ] Apply action
  - [ ] Tests
- [ ] Frontend:
  - [ ] OpportunitiesPage
  - [ ] OpportunityCard component
  - [ ] useOpportunities hook

### 4.8 Contact Module

- [ ] Backend:
  - [ ] ContactController
  - [ ] ContactService (send email)
  - [ ] ContactRequest (validation)
  - [ ] ContactMail (notification)
  - [ ] Event/Listener pattern
  - [ ] Tests
- [ ] Frontend:
  - [ ] ContactPage
  - [ ] ContactForm component
  - [ ] useContactForm hook
  - [ ] Form validation (Zod)

### 4.9 Static Pages

- [ ] HomePage
- [ ] AboutPage
- [ ] Terms & Conditions page
- [ ] Privacy page
- [ ] 404 page

### 4.10 Homepage Hero & Features

- [ ] Hero section (background image)
- [ ] Services overview
- [ ] Team preview
- [ ] Featured projects
- [ ] Testimonials carousel
- [ ] Call-to-action buttons

---

## 🔐 Phase 5 : Admin & CMS (Semaines 11-14)

### 5.1 Dashboard

- [ ] Backend:
  - [ ] DashboardController
  - [ ] Statistics queries (content count, etc.)
- [ ] Frontend:
  - [ ] AdminDashboard page
  - [ ] StatsCard component
  - [ ] Charts/graphs (optional)

### 5.2 User Management (CRUD)

- [ ] Backend:
  - [ ] UserController (full CRUD)
  - [ ] UpdateUserRequest
  - [ ] UserResource
  - [ ] Policy (can manage users)
  - [ ] Tests
- [ ] Frontend:
  - [ ] UsersListPage
  - [ ] UserDataTable component
  - [ ] UserFormModal
  - [ ] useUsers hook
  - [ ] useCreateUser, useUpdateUser mutations

### 5.3 Role & Permission Management

- [ ] Backend:
  - [ ] RoleController (CRUD)
  - [ ] PermissionController (read)
  - [ ] RoleService
  - [ ] Sync permissions logic
  - [ ] Tests
- [ ] Frontend:
  - [ ] RolesListPage
  - [ ] RoleFormModal
  - [ ] PermissionCheckboxes component
  - [ ] useRoles hook

### 5.4 Services CMS

- [ ] Backend:
  - [ ] Full CRUD (create, update, delete)
  - [ ] Feature flag (is_featured)
  - [ ] Ordering
  - [ ] Media upload
- [ ] Frontend:
  - [ ] ServicesAdminPage
  - [ ] ServiceFormModal
  - [ ] Image upload component
  - [ ] useCrudService hook

### 5.5 Consultants CMS

- [ ] Backend:
  - [ ] Full CRUD
  - [ ] Avatar/CV upload
  - [ ] Services assignment
- [ ] Frontend:
  - [ ] ConsultantsAdminPage
  - [ ] ConsultantFormModal
  - [ ] Avatar upload
  - [ ] Services MultiSelect

### 5.6 Publications CMS

- [ ] Backend:
  - [ ] Full CRUD
  - [ ] PDF upload
  - [ ] Publish/draft status
- [ ] Frontend:
  - [ ] PublicationsAdminPage
  - [ ] PublicationFormModal
  - [ ] PDF upload

### 5.7 News CMS

- [ ] Backend:
  - [ ] Full CRUD
  - [ ] Featured flag
  - [ ] Publish date
- [ ] Frontend:
  - [ ] NewsAdminPage
  - [ ] NewsFormModal
  - [ ] Rich text editor (optional)

### 5.8 Projects CMS

- [ ] Backend:
  - [ ] Full CRUD
  - [ ] Consultant assignment
  - [ ] Media gallery
- [ ] Frontend:
  - [ ] ProjectsAdminPage
  - [ ] ProjectFormModal
  - [ ] Consultant MultiSelect
  - [ ] Gallery upload

### 5.9 Trainings CMS

- [ ] Backend:
  - [ ] Full CRUD
  - [ ] Start/end dates
- [ ] Frontend:
  - [ ] TrainingsAdminPage
  - [ ] TrainingFormModal
  - [ ] Date pickers

### 5.10 Opportunities CMS

- [ ] Backend:
  - [ ] Full CRUD
  - [ ] Application management
- [ ] Frontend:
  - [ ] OpportunitiesAdminPage
  - [ ] OpportunityFormModal

### 5.11 Testimonials Management

- [ ] Backend:
  - [ ] CRUD (create by admin)
  - [ ] Approve/reject flow
- [ ] Frontend:
  - [ ] TestimonialsAdminPage
  - [ ] TestimonialFormModal

### 5.12 Partners CMS

- [ ] Backend:
  - [ ] Full CRUD
  - [ ] Logo upload
- [ ] Frontend:
  - [ ] PartnersAdminPage
  - [ ] PartnerFormModal
  - [ ] Logo upload

### 5.13 Gallery CMS

- [ ] Backend:
  - [ ] Gallery model + GalleryItem model
  - [ ] Full CRUD
  - [ ] Image optimization & thumbnails
  - [ ] Ordering
- [ ] Frontend:
  - [ ] GalleryAdminPage
  - [ ] GalleryFormModal
  - [ ] Multi-image uploader
  - [ ] Image reordering

### 5.14 Settings/Site Configuration

- [ ] Backend:
  - [ ] SettingController (GET/PUT)
  - [ ] Setting model (key-value store)
  - [ ] Seed defaults
- [ ] Frontend:
  - [ ] SettingsPage
  - [ ] SettingsForm component
  - [ ] useSiteSettings hook

### 5.15 Admin Authorization

- [ ] Route middleware (admin group)
- [ ] Policy checks in all admin actions
- [ ] Audit trail (logs des actions)

---

## 🎨 Phase 6 : Polish & Optimisation (Semaines 15-16)

### 6.1 SEO

- [ ] Meta tags (title, description, keywords)
- [ ] Structured data (JSON-LD)
- [ ] Sitemap generation
- [ ] Robots.txt
- [ ] Open Graph images
- [ ] Canonical URLs

### 6.2 Performance Optimization

- [ ] Frontend:
  - [ ] Code splitting (lazy routes)
  - [ ] Image optimization (WebP, lazy loading)
  - [ ] Minification & compression
  - [ ] Bundle analysis
  - [ ] Core Web Vitals check
- [ ] Backend:
  - [ ] Query optimization (N+1 checks)
  - [ ] Redis caching (settings, featured items)
  - [ ] Pagination defaults
  - [ ] Index verification

### 6.3 Accessibility

- [ ] ARIA labels
- [ ] Semantic HTML
- [ ] Keyboard navigation
- [ ] Color contrast
- [ ] Screen reader testing

### 6.4 Error Handling

- [ ] Global error boundary (React)
- [ ] API error responses
- [ ] 404, 500 pages
- [ ] User-friendly messages

### 6.5 Mobile Responsiveness

- [ ] Test sur devices réels
- [ ] Breakpoints (xs, sm, md, lg, xl)
- [ ] Touch interactions
- [ ] Navigation mobile

### 6.6 Documentation

- [ ] API documentation (OpenAPI/Swagger)
- [ ] Backend guide (docs/BACKEND.md)
- [ ] Frontend guide (docs/FRONTEND.md)
- [ ] Deployment guide (docs/DEPLOYMENT.md)
- [ ] Contributing guide

### 6.7 E2E Testing

- [ ] Playwright ou Cypress setup
- [ ] Critical user journeys
- [ ] Login flow
- [ ] CRUD operations
- [ ] Contact form

### 6.8 Security Audit

- [ ] OWASP checklist
- [ ] Dependency audit (`npm audit`, `composer audit`)
- [ ] Secret scanning
- [ ] CORS settings review
- [ ] SQL injection test

### 6.9 Production Preparation

- [ ] SSL certificates (Let's Encrypt)
- [ ] Environment variables
- [ ] Database backup strategy
- [ ] Monitoring setup (Sentry)
- [ ] Email configuration
- [ ] Rate limiting

### 6.10 Launch Checklist

- [ ] Domain registration
- [ ] DNS configuration
- [ ] SSL setup
- [ ] CI/CD pipeline active
- [ ] Monitoring alerts
- [ ] Team training
- [ ] Documentation finalized
- [ ] Backup procedure
- [ ] Go live!

---

## 🔄 Post-Launch

### Maintenance & Monitoring

- [ ] Daily: Check error logs, uptime
- [ ] Weekly: Performance metrics, security updates
- [ ] Monthly: Database optimization, backups verification
- [ ] Quarterly: Architecture review, feature planning

### Versioning

- [ ] Semantic versioning (MAJOR.MINOR.PATCH)
- [ ] Changelog maintenance
- [ ] Release notes

---

## 📊 Progress Tracking

### Metrics

- **Backend Code Coverage** : > 80%
- **Frontend Code Coverage** : > 70%
- **Lighthouse Score** : > 90
- **API Response Time** : < 200ms (p95)
- **Core Web Vitals** : All Green

---

## 💡 Notes

- Cette checklist est un guide, adapter selon les besoins
- Prioriser la qualité over la vitesse
- Tests et documentation dès le départ
- Communication d'équipe régulière
- Review de code obligatoire

---

**Version 1.0** - 2026-07-03
