# 🚀 Backend Implementation - Phase 1 Foundation

## ⚡ Quick Start: Laravel 12 Installation

### Option 1: Installation Locale (Recommandé pour Développement Rapide)

#### Prérequis

```bash
# PHP 8.4+
php --version

# Composer
composer --version

# PostgreSQL client
psql --version

# Node.js (pour les assets)
node --version
npm --version
```

#### Étape 1: Initialiser Laravel dans le dossier backend

```bash
cd /home/ephraim68/Documents/Dev\'sApps/CESEPD

# Créer une nouvelle application Laravel 12
composer create-project laravel/laravel backend "12.*"

# Ou si vous avez Laravel Installer
laravel new backend --stack=none
```

#### Étape 2: Configurer l'Environnement

```bash
cd backend

# Copier le fichier env
cp .env.example .env

# Générer la clé APP
php artisan key:generate
```

#### Étape 3: Configurer la Database

Éditez `.env` :

```env
APP_NAME=CESEPD
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

# Database PostgreSQL
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=cesepd
DB_USERNAME=postgres
DB_PASSWORD=your_password

# Cache
CACHE_DRIVER=redis
SESSION_DRIVER=redis
REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379
```

#### Étape 4: Installer les Dépendances Requises

```bash
# Spatie Laravel Permissions
composer require spatie/laravel-permission

# Laravel Sanctum (Auth)
composer require laravel/sanctum

# Publish les configs
php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider"
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
```

---

### Option 2: Installation avec Docker

#### Prérequis

```bash
docker --version
docker-compose --version
```

#### Étape 1: Démarrer les Services

```bash
cd /home/ephraim68/Documents/Dev\'sApps/CESEPD
docker-compose up -d
```

#### Étape 2: Initialiser Laravel dans le Conteneur

```bash
# Entrer dans le conteneur backend
docker-compose exec backend bash

# À l'intérieur du conteneur:
cd /app
composer create-project laravel/laravel . "12.*"
php artisan key:generate
```

#### Étape 3: Configurer la Database

```bash
# Créer la base de données
docker-compose exec postgres createdb -U cesepd_user cesepd

# Migrer
docker-compose exec backend php artisan migrate
```

---

## 📊 Structure Backend à Mettre en Place

### Dossiers Clés

```
backend/
├── app/
│   ├── Domains/                          ← Feature-based modules
│   │   ├── Auth/
│   │   │   ├── Controllers/AuthController.php
│   │   │   ├── Services/AuthService.php
│   │   │   ├── Repositories/UserRepository.php
│   │   │   ├── Models/User.php
│   │   │   ├── Requests/LoginRequest.php
│   │   │   └── Resources/UserResource.php
│   │   ├── Services/                     ← First Feature Module
│   │   │   ├── Controllers/ServiceController.php
│   │   │   ├── Services/ServiceService.php
│   │   │   ├── Repositories/ServiceRepository.php
│   │   │   ├── Models/Service.php
│   │   │   ├── Requests/StoreServiceRequest.php
│   │   │   └── Resources/ServiceResource.php
│   │   └── [Other 7 domains...]
│   ├── Shared/
│   │   ├── Traits/Uuid.php              ← UUID Generator
│   │   ├── Services/BaseService.php
│   │   └── Exceptions/ApiException.php
│   └── Models/
├── config/
│   ├── database.php
│   └── sanctum.php
├── database/
│   ├── migrations/
│   │   ├── 2024_01_01_000000_create_users_table.php
│   │   ├── 2024_01_01_000001_create_services_table.php
│   │   └── [All 12+ tables]
│   └── seeders/
│       ├── DatabaseSeeder.php
│       └── PermissionSeeder.php
├── routes/
│   └── api.php                          ← API Routes
├── tests/
│   ├── Feature/
│   └── Unit/
└── storage/logs/
```

---

## 🔧 Étape 1: Créer la Trait UUID

Créez `app/Shared/Traits/Uuid.php`:

```php
<?php

namespace App\Shared\Traits;

use Illuminate\Support\Str;

trait Uuid
{
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (! $model->id) {
                $model->id = Str::uuid();
            }
        });
    }
}
```

---

## 🔧 Étape 2: Configurer les Modèles de Base

### User Model avec UUID

Éditez `app/Models/User.php`:

```php
<?php

namespace App\Models;

use App\Shared\Traits\Uuid;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    use HasApiTokens, HasRoles, Notifiable, Uuid;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}
```

---

## 🔧 Étape 3: Créer la First Feature - Services

### Migration pour Services Table

Créez `database/migrations/2024_01_01_000001_create_services_table.php`:

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->text('content')->nullable();
            $table->string('icon')->nullable();
            $table->string('image')->nullable();
            $table->integer('order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->uuid('created_by')->nullable();
            $table->uuid('updated_by')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->foreign('created_by')->references('id')->on('users')->nullOnDelete();
            $table->foreign('updated_by')->references('id')->on('users')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
```

### Service Model

Créez `app/Domains/Services/Models/Service.php`:

```php
<?php

namespace App\Domains\Services\Models;

use App\Shared\Traits\Uuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Service extends Model
{
    use SoftDeletes, Uuid;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'name',
        'slug',
        'description',
        'content',
        'icon',
        'image',
        'order',
        'is_active',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (! $model->slug) {
                $model->slug = Str::slug($model->name);
            }
        });
    }
}
```

---

## 🔧 Étape 4: Créer Service & Repository

### Service Layer

Créez `app/Domains/Services/Services/ServiceService.php`:

```php
<?php

namespace App\Domains\Services\Services;

use App\Domains\Services\Models\Service;
use App\Domains\Services\Repositories\ServiceRepository;

class ServiceService
{
    public function __construct(
        private ServiceRepository $repository
    ) {}

    public function all($paginate = true)
    {
        if ($paginate) {
            return $this->repository->paginate();
        }
        return $this->repository->all();
    }

    public function find($id)
    {
        return $this->repository->findById($id);
    }

    public function create(array $data)
    {
        $data['created_by'] = auth()->id();
        return $this->repository->create($data);
    }

    public function update($id, array $data)
    {
        $data['updated_by'] = auth()->id();
        return $this->repository->update($id, $data);
    }

    public function delete($id)
    {
        return $this->repository->delete($id);
    }

    public function restore($id)
    {
        return $this->repository->restore($id);
    }
}
```

### Repository Pattern

Créez `app/Domains/Services/Repositories/ServiceRepository.php`:

```php
<?php

namespace App\Domains\Services\Repositories;

use App\Domains\Services\Models\Service;

class ServiceRepository
{
    public function __construct(
        private Service $model
    ) {}

    public function all()
    {
        return $this->model->get();
    }

    public function paginate($perPage = 15)
    {
        return $this->model->paginate($perPage);
    }

    public function findById($id)
    {
        return $this->model->findOrFail($id);
    }

    public function create(array $data)
    {
        return $this->model->create($data);
    }

    public function update($id, array $data)
    {
        $model = $this->findById($id);
        $model->update($data);
        return $model;
    }

    public function delete($id)
    {
        return $this->findById($id)->delete();
    }

    public function restore($id)
    {
        return $this->model->withTrashed()
            ->where('id', $id)
            ->restore();
    }
}
```

---

## 🔧 Étape 5: Créer le Controller

Créez `app/Domains/Services/Controllers/ServiceController.php`:

```php
<?php

namespace App\Domains\Services\Controllers;

use App\Domains\Services\Requests\StoreServiceRequest;
use App\Domains\Services\Requests\UpdateServiceRequest;
use App\Domains\Services\Resources\ServiceResource;
use App\Domains\Services\Services\ServiceService;

class ServiceController
{
    public function __construct(
        private ServiceService $service
    ) {}

    public function index()
    {
        return ServiceResource::collection($this->service->all());
    }

    public function store(StoreServiceRequest $request)
    {
        $service = $this->service->create($request->validated());
        return new ServiceResource($service);
    }

    public function show($id)
    {
        $service = $this->service->find($id);
        return new ServiceResource($service);
    }

    public function update(UpdateServiceRequest $request, $id)
    {
        $service = $this->service->update($id, $request->validated());
        return new ServiceResource($service);
    }

    public function destroy($id)
    {
        $this->service->delete($id);
        return response()->noContent();
    }
}
```

---

## 🔧 Étape 6: Créer les Requests

Créez `app/Domains/Services/Requests/StoreServiceRequest.php`:

```php
<?php

namespace App\Domains\Services\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreServiceRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'content' => ['nullable', 'string'],
            'icon' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'max:2048'],
            'order' => ['nullable', 'integer'],
            'is_active' => ['nullable', 'boolean'],
        ];
    }
}
```

---

## 🔧 Étape 7: Créer la Resource

Créez `app/Domains/Services/Resources/ServiceResource.php`:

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
            'content' => $this->content,
            'icon' => $this->icon,
            'image' => $this->image,
            'order' => $this->order,
            'is_active' => $this->is_active,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
```

---

## 🔧 Étape 8: Configurer les Routes API

Éditez `routes/api.php`:

```php
<?php

use App\Domains\Services\Controllers\ServiceController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {
    // Services endpoints
    Route::apiResource('services', ServiceController::class);
});

// Public endpoints can be added here
```

---

## 🚀 Commandes à Exécuter

```bash
# 1. Créer la migration pour users (si Laravel ne l'a pas fait)
php artisan make:migration create_users_table

# 2. Exécuter les migrations
php artisan migrate

# 3. Seeder les rôles et permissions
php artisan db:seed

# 4. Démarrer le serveur
php artisan serve

# 5. Tester l'API
curl http://localhost:8000/api/services
```

---

## ✅ Checklist Phase 1 - Backend Foundation

- [ ] Laravel 12 initialisé
- [ ] `.env` configuré avec PostgreSQL
- [ ] Sanctum installé et configuré
- [ ] Spatie Permission installé
- [ ] UUID Trait créé
- [ ] User Model modifié
- [ ] Services Feature module créé
  - [ ] Migration
  - [ ] Model
  - [ ] Service
  - [ ] Repository
  - [ ] Controller
  - [ ] Requests
  - [ ] Resources
  - [ ] Routes
- [ ] Tests écrits
- [ ] Migrations exécutées
- [ ] API testée

---

## 📝 Prochaines Étapes

1. **Répéter pour les 8 autres domaines**
   - Consultants
   - Publications
   - News
   - Projects
   - Trainings
   - Opportunities
   - Contact

2. **Implémenter l'authentification**
   - Login endpoint
   - Register endpoint
   - Logout endpoint

3. **Ajouter les permissions RBAC**
   - Super Admin
   - Admin
   - Éditeur
   - Gestionnaire
   - Visiteur

---

**Architecture Laravel Ready! 🚀**
