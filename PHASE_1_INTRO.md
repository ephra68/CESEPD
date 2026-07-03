# 🚀 Phase 1: Backend Foundation - Introduction

## 📌 Objectif Phase 1

Mettre en place la base solide du backend avec :
- ✅ Laravel 12 + dependencies
- ✅ Structure feature-based
- ✅ UUID pour tous les IDs
- ✅ Authentification Sanctum
- ✅ Permissions Spatie
- ✅ Premier domain (Services) complet

**Durée:** 2-3 semaines
**Équipe:** 1 développeur backend
**Complexité:** Moyenne

---

## 📚 Documentation Disponible

### 1. **BACKEND_QUICK_START.md** ⚡
*5 minutes pour démarrer*

- Installation automatique ou manuelle
- Configuration database
- Tests simples
- Checklist de vérification

**À faire en premier!**

```bash
cd /home/ephraim68/Documents/Dev\'sApps/CESEPD
./init-backend.sh
```

### 2. **BACKEND_IMPLEMENTATION.md** 📖
*Guide détaillé complet*

- Laravel 12 setup (2 options)
- Structure directories
- Code exemples pour chaque couche:
  - Migrations
  - Models
  - Services
  - Repositories
  - Controllers
  - Requests
  - Resources
- Routes API
- Patterns & best practices

**À consulter pendant le développement**

### 3. **DATABASE_MIGRATIONS.md** 🗄️
*Toutes les migrations prêtes*

- 10 tables complètes
- UUID primary keys
- Soft deletes partout
- Relationships définies
- Timestamps automatiques

**Copy-paste ready!**

### 4. **ARCHITECTURE.md** (Section 5) 📐
*Design principles*

Backend Architecture (pages 15-18):
- Feature-based structure
- Repository pattern
- Service layer
- RBAC with Spatie

---

## 🔄 Flux de Travail Phase 1

```
┌─────────────────────────────────────────────────┐
│ ÉTAPE 1: Installation & Setup (30 min)         │
│ → ./init-backend.sh                            │
│ → Configure .env                               │
│ → php artisan migrate                          │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ ÉTAPE 2: Créer Domain Auth (1-2 jours)        │
│ → Migrations (users, permissions, roles)      │
│ → Models (User, Role, Permission)             │
│ → Service de login/register                   │
│ → Controller Auth                             │
│ → Routes /auth/*                              │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ ÉTAPE 3: Créer Domain Services (2-3 jours)    │
│ → Migration services                          │
│ → Service Model                               │
│ → ServiceService (business logic)             │
│ → ServiceRepository (data access)             │
│ → ServiceController (CRUD)                    │
│ → StoreServiceRequest (validation)            │
│ → ServiceResource (serialization)             │
│ → Routes /api/services                        │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ ÉTAPE 4: Tester & Répéter (1-2 jours)         │
│ → Tests avec Pest                             │
│ → API testing (Postman/curl)                  │
│ → Documentation API endpoints                 │
│ → Code review & refactoring                   │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ ÉTAPE 5: Autres Domains (1 semaine)           │
│ → Consultants                                 │
│ → Publications                                │
│ → News                                        │
│ → Projects                                    │
│ → Trainings                                   │
│ → Opportunities                               │
│ → Contacts                                    │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ ÉTAPE 6: Validation & CI/CD (2-3 jours)       │
│ → Tests unitaires (100% coverage)             │
│ → Integration tests                           │
│ → GitHub Actions CI/CD                        │
│ → Documentation API complète                  │
│ → Code quality checks (Larastan)              │
└─────────────────────────────────────────────────┘
```

---

## 🎯 Tâches Phase 1 Détaillées

### Semaine 1: Foundation

#### Jour 1-2: Setup & Auth
```
□ Exécuter init-backend.sh
□ Configurer .env (DB, Redis, etc)
□ Exécuter migrations initiales
□ Tester connexion database
□ Créer User model avec UUID
□ Implémenter Sanctum
□ Créer login endpoint
□ Tester authentication
□ Créer register endpoint
□ Implémenter token refresh
```

#### Jour 3-4: Service Layer
```
□ Créer Services domain
□ Migration services table
□ Service Model (UUID trait)
□ ServiceService class
□ ServiceRepository class
□ Create CRUD endpoints
□ Validation requests
□ Serialization resources
□ Routes API /services
□ Test endpoints (curl)
```

#### Jour 5: Testing & Polish
```
□ Unit tests (Service, Repository)
□ Integration tests (Controller)
□ Documentation API
□ Code review
□ Performance review
□ Commit & push
```

---

## 📖 Fichiers de Référence

### Laravel Structure
```
backend/
├── app/
│   ├── Domains/                      ← Feature modules
│   │   ├── Auth/
│   │   │   ├── Models/
│   │   │   ├── Controllers/
│   │   │   ├── Requests/
│   │   │   ├── Resources/
│   │   │   ├── Services/
│   │   │   └── Repositories/
│   │   └── Services/
│   │       ├── Models/
│   │       ├── Controllers/
│   │       ├── Requests/
│   │       ├── Resources/
│   │       ├── Services/
│   │       └── Repositories/
│   ├── Shared/
│   │   ├── Traits/
│   │   │   └── HasUuid.php           ← UUID generator
│   │   ├── Exceptions/
│   │   └── Helpers/
│   ├── Http/
│   │   └── Middleware/
│   ├── Policies/                     ← Authorization
│   └── Providers/
├── database/
│   ├── migrations/                   ← TABLE SCHEMAS
│   └── seeders/
├── routes/
│   ├── api.php                       ← API routes
│   └── web.php
├── tests/
│   ├── Unit/
│   ├── Feature/
│   └── TestCase.php
├── .env                              ← Configuration
├── artisan
└── composer.json
```

### Patterns à Utiliser

#### 1️⃣ UUID Trait
```php
// app/Shared/Traits/HasUuid.php
trait HasUuid {
    protected static function bootHasUuid() {
        static::creating(function ($model) {
            $model->{$model->getKeyName()} = Uuid::uuid4();
        });
    }
}
```

#### 2️⃣ Service Class
```php
// app/Domains/Services/Services/ServiceService.php
class ServiceService {
    public function __construct(ServiceRepository $repo) {
        $this->repo = $repo;
    }
    
    public function create(array $data) {
        return $this->repo->create($data);
    }
}
```

#### 3️⃣ Repository Pattern
```php
// app/Domains/Services/Repositories/ServiceRepository.php
class ServiceRepository {
    public function create(array $data) {
        return Service::create($data);
    }
    
    public function find($id) {
        return Service::findOrFail($id);
    }
}
```

#### 4️⃣ Controller CRUD
```php
// app/Domains/Services/Controllers/ServiceController.php
class ServiceController {
    public function index() {
        return ServiceResource::collection($this->service->getAll());
    }
    
    public function store(StoreServiceRequest $request) {
        return new ServiceResource($this->service->create($request->validated()));
    }
}
```

---

## ✅ Phase 1 Success Criteria

### Fonctionnalité
- ✅ Laravel 12 opérationnel
- ✅ PostgreSQL connecté
- ✅ Migrations exécutées
- ✅ Auth endpoints (login, register, refresh)
- ✅ Services CRUD complet
- ✅ Permissions Spatie configuré
- ✅ API testée manuellement

### Code Quality
- ✅ Feature-based structure
- ✅ Repository pattern implémenté
- ✅ Service layer en place
- ✅ Validation requests
- ✅ Resource serialization
- ✅ Error handling complet
- ✅ Logging implementé

### Testing
- ✅ Unit tests (50%+ coverage)
- ✅ Integration tests
- ✅ Manual API testing (Postman)
- ✅ Database seeding

### Documentation
- ✅ API endpoints documentés
- ✅ README mis à jour
- ✅ Code commenté
- ✅ Conventions établies

---

## 🛠️ Commandes Utiles

```bash
# Installation
./init-backend.sh
cd backend

# Database
php artisan migrate
php artisan migrate:refresh
php artisan db:seed

# Development
php artisan serve
php artisan tinker

# Testing
php artisan test
php artisan test --coverage

# Code Quality
php artisan pint
php artisan larastan

# Generation
php artisan make:migration create_xxx_table
php artisan make:model Models/Service
php artisan make:controller ServiceController
php artisan make:request StoreServiceRequest
php artisan make:test Tests/Feature/ServiceTest

# Git
git status
git add .
git commit -m "message"
git push origin main
```

---

## 📞 Troubleshooting

| Problem | Solution |
|---------|----------|
| PHP 8.4 not found | Install PHP 8.4: https://www.php.net/downloads |
| Composer error | Run `composer update` |
| Database connection error | Check .env DB_* values |
| Migration failed | Check foreign keys and column types |
| UUID not generating | Ensure UUID trait used in Model |
| Sanctum token issues | Run `php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"` |

---

## 🚀 Ready to Start?

```bash
# 1. Go to project
cd /home/ephraim68/Documents/Dev\'sApps/CESEPD

# 2. Run init script
./init-backend.sh

# 3. Follow BACKEND_QUICK_START.md

# 4. Happy coding! 🎉
```

---

**Phase 1 Timeline: 2-3 weeks**

Next → Start with `./init-backend.sh`

Questions? Check BACKEND_IMPLEMENTATION.md
