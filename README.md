# CESEPD - Cabinet d'Étude en Suivi et Évaluation de Projet de Développement

Site web institutionnel professionnel construit avec **Laravel 12 + React + TypeScript**.

## 🎯 Vision

Un site web moderne, performant et maintenable pour le cabinet CESEPD, avec :
- 📱 Frontend React responsive et fluide
- 🔧 Backend Laravel robuste et scalable
- 🛡️ Sécurité OWASP
- 📊 CMS intégré pour gestion du contenu
- 🚀 Déploiement containerisé (Docker)
- 🔄 CI/CD automatisé (GitHub Actions)

## 📋 Stack Technique

### Backend
- **Framework** : Laravel 12
- **Language** : PHP 8.4+
- **Database** : PostgreSQL
- **Authentication** : Laravel Sanctum
- **Permissions** : Spatie Permission
- **API** : REST API
- **Testing** : PHPUnit, Pest

### Frontend
- **Framework** : React 18+
- **Language** : TypeScript
- **Build** : Vite
- **Styling** : Tailwind CSS
- **Routing** : React Router v6
- **State** : TanStack Query
- **Forms** : React Hook Form + Zod
- **HTTP** : Axios
- **Testing** : Vitest, React Testing Library

### DevOps
- **Containerization** : Docker & Docker Compose
- **Web Server** : Nginx
- **SSL** : Let's Encrypt / Certbot
- **CI/CD** : GitHub Actions
- **Version Control** : Git

## 📁 Structure du Projet

```
cesepd/
├── backend/              # API Laravel
├── frontend/             # SPA React
├── docker/               # Configuration Docker
├── docs/                 # Documentation
├── scripts/              # Scripts utilitaires
├── .github/workflows/    # GitHub Actions CI/CD
├── docker-compose.yml    # Développement local
├── docker-compose.prod.yml # Production
└── ARCHITECTURE.md       # Document d'architecture complet
```

## 🚀 Démarrage Rapide

### Prérequis

- Docker & Docker Compose
- Git

### Installation Locale

```bash
# 1. Cloner le projet
git clone https://github.com/CESEPD/cesepd-website.git
cd cesepd

# 2. Copier fichiers environment
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 3. Démarrer les services
docker-compose up -d

# 4. Installer dépendances Backend
docker-compose exec backend composer install

# 5. Générer clé application
docker-compose exec backend php artisan key:generate

# 6. Migrer la base de données
docker-compose exec backend php artisan migrate:fresh --seed

# 7. Installer dépendances Frontend
docker-compose exec frontend npm install

# 8. Démarrer le serveur de développement
docker-compose exec frontend npm run dev
```

### Accès aux Services

- **Frontend** : http://localhost:5173
- **Backend API** : http://localhost:8000/api/v1
- **Admin Panel** : http://localhost:5173/admin
- **PostgreSQL** : localhost:5432 (user: `cesepd`, password: `password`)
- **Redis** : localhost:6379

## 📖 Documentation

### Documents Principaux

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Document d'architecture complète (30+ pages)
  - Architecture globale
  - Arborescence détaillée
  - Design patterns backend
  - Design patterns frontend
  - Conventions de nommage
  - Bonnes pratiques SOLID
  - Roadmap d'évolutivité

### Guides Techniques

- **[BACKEND.md](./docs/BACKEND.md)** - Guide backend (à créer)
  - Setup Laravel
  - Structure des domaines
  - Authentification
  - Autorisation

- **[FRONTEND.md](./docs/FRONTEND.md)** - Guide frontend (à créer)
  - Setup React
  - Structure des features
  - État et données
  - Composants

- **[DEPLOYMENT.md](./docs/DEPLOYMENT.md)** - Déploiement (à créer)
  - Production setup
  - Configuration Nginx
  - Certificats SSL
  - Monitoring

## 🎨 Modules Fonctionnels

### Partie Publique

- ✅ Accueil
- ✅ À propos
- ✅ Services
- ✅ Réalisations (Projets)
- ✅ Équipe (Consultants)
- ✅ Actualités (News)
- ✅ Publications
- ✅ Opportunités
- ✅ Formations
- ✅ Témoignages
- ✅ Partenaires
- ✅ Galerie
- ✅ Contact
- ✅ Blog (optionnel)

### Partie Administration (CMS)

- ✅ Dashboard
- ✅ Gestion des Services
- ✅ Gestion des Consultants
- ✅ Gestion des Publications
- ✅ Gestion des Actualités
- ✅ Gestion des Réalisations
- ✅ Gestion des Formations
- ✅ Gestion des Opportunités
- ✅ Gestion des Témoignages
- ✅ Gestion des Partenaires
- ✅ Gestion de la Galerie
- ✅ Gestion des Utilisateurs
- ✅ Gestion des Rôles & Permissions
- ✅ Paramètres du site

## 🔐 Authentification & Autorisation

### Rôles

| Rôle | Description | Accès |
|------|---|---|
| **Super Admin** | Contrôle complet | Toutes les fonctionnalités |
| **Admin** | Gestion complète | Contenus + Utilisateurs + Rôles |
| **Éditeur** | Création/modification | Contenus assignés |
| **Gestionnaire** | Gestion domaine | Un domaine spécifique |
| **Visiteur** | Lecture seulement | Contenu public |

### Authentification

- JWT via Laravel Sanctum
- Tokens courte durée (15 min)
- Refresh tokens longs (7 jours)
- HTTPS obligatoire

## 🔄 API Endpoints

Tous les endpoints suivent les conventions REST :

```
GET    /api/v1/services           # Lister
POST   /api/v1/services           # Créer
GET    /api/v1/services/{id}      # Détail
PUT    /api/v1/services/{id}      # Remplacer
PATCH  /api/v1/services/{id}      # Modifier
DELETE /api/v1/services/{id}      # Supprimer
```

Documentation complète dans [ARCHITECTURE.md](./ARCHITECTURE.md#7-architecture-api)

## 📊 Gestion des Médias

- **Images publiques** : `storage/app/public/`
- **Documents privés** : `storage/app/private/`
- **Optimisation** : Génération automatique de thumbnails
- **CDN ready** : Préparé pour Cloudflare/AWS

## ✅ Contrôle de Qualité

### Tests

```bash
# Tests Backend
docker-compose exec backend php artisan test

# Tests Frontend
docker-compose exec frontend npm run test
```

### Linting & Formatting

```bash
# Backend
docker-compose exec backend composer run lint
docker-compose exec backend composer run format

# Frontend
docker-compose exec frontend npm run lint
docker-compose exec frontend npm run format
```

### Analyse de code

```bash
docker-compose exec backend ./vendor/bin/phpstan analyse
```

## 📈 Performance

### Optimisations Implémentées

- ✅ Lazy loading des images
- ✅ Code splitting React
- ✅ Pagination (15-25 items)
- ✅ Caching HTTP & Redis
- ✅ Compression Gzip
- ✅ Minification assets
- ✅ Indexes base de données
- ✅ Eager loading (N+1 queries)

### Benchmarks Cibles

- **Lighthouse Score** : > 90
- **Core Web Vitals** : Green
- **Time to Interactive** : < 3s
- **Bundle Size** : < 500KB

## 🔒 Sécurité

### Mesures OWASP

- ✅ Validation côté serveur
- ✅ Autorisation fine-grained
- ✅ Protection CSRF (formulaires)
- ✅ CORS configuré strictement
- ✅ Rate limiting (API)
- ✅ SQL Injection mitigation (paramètres liés)
- ✅ XSS protection (sanitization)
- ✅ HTTPS obligatoire

### Secrets Management

- Variables d'environnement sensibles dans `.env`
- Jamais commitées dans Git
- Rotation régulière des tokens
- Audit trail des actions admin

## 📚 Conventions

### Backend (Laravel)

- **Controllers** : PascalCase (`ServiceController`)
- **Models** : Singulier PascalCase (`Service`)
- **Tables** : Pluriel snake_case (`services`)
- **Migrations** : Horodaté snake_case
- **Routes** : RESTful `/api/v1/...`

### Frontend (React)

- **Composants** : PascalCase (`ServiceCard.tsx`)
- **Hooks** : camelCase (`useServices.ts`)
- **Services** : camelCase (`serviceService.ts`)
- **Styles** : Tailwind CSS (pas de CSS-in-JS)
- **Types** : `index.ts` dans chaque feature

Voir [ARCHITECTURE.md#10-conventions-de-nommage](./ARCHITECTURE.md#10-conventions-de-nommage) pour tous les détails.

## 🚢 Déploiement

### Production

```bash
# Build Docker images
docker-compose -f docker-compose.prod.yml build

# Déployer (ex: sur serveur)
docker-compose -f docker-compose.prod.yml up -d
```

### Monitoring

- Logs centralisés (Sentry pour erreurs)
- Health checks API
- Alertes email
- Dashboard Monitoring

Voir [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) pour la documentation complète.

## 🔄 Intégration Continue

### GitHub Actions

Automatise :
- ✅ Tests (unit, integration)
- ✅ Linting (backend, frontend)
- ✅ Code quality (PHPSTAN, etc.)
- ✅ Build Docker
- ✅ Déploiement (push vers registry)

Voir `.github/workflows/` pour les configurations.

## 🤝 Contribution

### Workflow

1. **Créer une branche** : `feature/description`
2. **Committer régulièrement** : Messages clairs
3. **Tests passants** : `npm run test && composer test`
4. **Pull Request** : Description détaillée
5. **Review** : Au moins 1 reviewer
6. **Merge** : Squash & merge

### Standards de Code

- Suivre les conventions (voir ci-dessus)
- Tests pour chaque feature
- Documentation pour le complexe
- SOLID principles

## 📝 Changelog

- **v1.0.0** (2026-07-03) : Architecture initiale

## 📞 Support

- **Issues** : GitHub Issues
- **Documentation** : Ce README + ARCHITECTURE.md
- **Email** : dev@cesepd.com

## 📄 License

Propriétaire - CESEPD 2024-2026

---

**Pour commencer** → Lire [ARCHITECTURE.md](./ARCHITECTURE.md)  
**Pour développer** → Voir `docs/` et les guides spécifiques  
**Pour déployer** → Consulter [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)
