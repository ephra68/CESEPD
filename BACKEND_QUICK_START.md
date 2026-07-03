# ⚡ Backend Quick Start - Phase 1

## 🚀 Démarrer en 5 Minutes

### Option 1: Script Automatique (Recommandé)

```bash
cd /home/ephraim68/Documents/Dev\'sApps/CESEPD
./init-backend.sh
```

Le script va :
1. ✅ Vérifier PHP et Composer
2. ✅ Créer la structure Laravel
3. ✅ Installer Sanctum & Spatie
4. ✅ Créer les directories
5. ✅ Générer les traits

### Option 2: Commandes Manuelles

```bash
cd /home/ephraim68/Documents/Dev\'sApps/CESEPD

# Créer Laravel
composer create-project laravel/laravel backend "12.*"

# Installer packages
cd backend
composer require laravel/sanctum spatie/laravel-permission

# Générer key
php artisan key:generate

# Publier configs
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider"
```

---

## 🔧 Configuration Post-Installation

### 1. Configurer la Base de Données

Éditez `backend/.env` :

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=cesepd
DB_USERNAME=postgres
DB_PASSWORD=your_password
```

Pour PostgreSQL local :

```bash
# Créer la base de données
createdb -U postgres cesepd

# Ou avec psql
psql -U postgres
CREATE DATABASE cesepd;
```

### 2. Exécuter les Migrations

```bash
cd backend
php artisan migrate
```

### 3. Démarrer le Serveur

```bash
php artisan serve

# Serveur accessible sur http://localhost:8000
```

---

## 📊 Structure Créée

```
backend/
├── app/
│   ├── Domains/                    ← Feature modules
│   │   ├── Auth/
│   │   ├── Services/
│   │   ├── Consultants/
│   │   ├── Publications/
│   │   ├── News/
│   │   ├── Projects/
│   │   ├── Trainings/
│   │   ├── Opportunities/
│   │   └── Contact/
│   └── Shared/Traits/Uuid.php      ← UUID generator
├── database/
│   ├── migrations/
│   └── seeders/
├── routes/api.php
├── .env                            ← Configuration
└── artisan
```

---

## 🔌 Tester l'Installation

```bash
# Vérifier que Laravel marche
php artisan --version

# Vérifier les migrations
php artisan migrate:status

# Lister les routes
php artisan route:list

# Tester l'API
curl http://localhost:8000/api/services
```

---

## 📝 Prochaines Étapes

### Étape 1: Créer First Feature (Services)

Consulter [BACKEND_IMPLEMENTATION.md](./BACKEND_IMPLEMENTATION.md) pour :
- ✅ Migration
- ✅ Model
- ✅ Service & Repository
- ✅ Controller
- ✅ Requests & Resources
- ✅ Routes

### Étape 2: Répéter pour 8 autres domains

- Consultants
- Publications
- News
- Projects
- Trainings
- Opportunities
- Contact
- (Plus tard: Admin Panel)

### Étape 3: Implémenter Auth

- ✅ Login endpoint
- ✅ Register endpoint
- ✅ Refresh token
- ✅ Logout endpoint

### Étape 4: Permissions & Roles

- ✅ Super Admin (tous)
- ✅ Admin (gestion site)
- ✅ Éditeur (créer contenu)
- ✅ Gestionnaire (modérer)
- ✅ Visiteur (read-only)

---

## 🧪 Tests Simples

### Test 1: API Health Check

```bash
# Démarrer le serveur
php artisan serve

# Dans un autre terminal
curl http://localhost:8000/api/services

# Vous devriez voir une réponse JSON (vide pour le moment)
```

### Test 2: Database Connection

```bash
# Dans artisan tinker
php artisan tinker

# Test connection
DB::connection()->getPDO();
# Devrait afficher: PDO Object

# Exit
exit
```

### Test 3: Sanctum Token

```bash
# Créer un user pour tester
php artisan tinker
$user = User::create(['name' => 'Test', 'email' => 'test@cesepd.local', 'password' => Hash::make('password')]);
$token = $user->createToken('test')->plainTextToken;
echo $token;
exit
```

---

## 📦 Packages Essentiels Installés

| Package | Purpose |
|---------|---------|
| **laravel/sanctum** | API authentication |
| **spatie/laravel-permission** | Role & permission management |

### À Installer Plus Tard

```bash
# Testing
composer require --dev pestphp/pest

# API Documentation
composer require darkaonuk/l5-swagger

# Monitoring
composer require sentry/sentry-laravel

# Logging
composer require monolog/monolog
```

---

## ✅ Checklist Phase 1 Backend

- [ ] Laravel 12 installé
- [ ] Packages essentiels installés
- [ ] Database configurée
- [ ] Migrations exécutées
- [ ] API teste (health check)
- [ ] UUID Trait créé
- [ ] User Model modifié
- [ ] First feature (Services) créée
- [ ] Routes API configurées
- [ ] Tested avec curl/Postman

---

## 📞 Besoin d'Aide?

| Question | Réponse |
|----------|--------|
| PHP 8.4+ ? | Voir https://www.php.net/downloads |
| Composer ? | https://getcomposer.org/download |
| PostgreSQL ? | https://www.postgresql.org/download |
| Laravel 12 ? | https://laravel.com/docs/12.x |
| Sanctum ? | https://laravel.com/docs/12.x/sanctum |
| Spatie ? | https://spatie.be/docs/laravel-permission |

---

## 🚀 Ready?

```bash
cd /home/ephraim68/Documents/Dev\'sApps/CESEPD
./init-backend.sh
```

**Happy coding! 💻**
