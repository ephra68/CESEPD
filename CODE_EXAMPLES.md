# Code Examples & Templates

Exemples de code prêt à copier-coller pour accélérer le développement.

## 📋 Table des Matières

1. [Backend Laravel](#backend-laravel)
2. [Frontend React](#frontend-react)
3. [Database Migrations](#database-migrations)
4. [Docker & Deployment](#docker--deployment)

---

## Backend Laravel

### 1. Base Controller with Helper Methods

**File: `app/Http/Controllers/BaseController.php`**

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Pagination\LengthAwarePaginator;

abstract class BaseController extends Controller
{
    /**
     * Success response
     */
    protected function success(
        mixed $data = null,
        string $message = 'Success',
        int $code = 200
    ): JsonResponse {
        return response()->json([
            'success' => true,
            'data' => $data,
            'message' => $message,
        ], $code);
    }

    /**
     * Success with pagination
     */
    protected function successPaginated(
        LengthAwarePaginator $paginator,
        string $message = 'Success'
    ): JsonResponse {
        return response()->json([
            'success' => true,
            'data' => $paginator->items(),
            'message' => $message,
            'pagination' => [
                'total' => $paginator->total(),
                'per_page' => $paginator->perPage(),
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'from' => $paginator->firstItem(),
                'to' => $paginator->lastItem(),
            ],
        ], 200);
    }

    /**
     * Created response
     */
    protected function created(
        mixed $data,
        string $message = 'Created successfully'
    ): JsonResponse {
        return response()->json([
            'success' => true,
            'data' => $data,
            'message' => $message,
        ], 201);
    }

    /**
     * Error response
     */
    protected function error(
        string $message,
        int $code = 400,
        ?array $details = null
    ): JsonResponse {
        return response()->json([
            'success' => false,
            'error' => [
                'message' => $message,
                'details' => $details,
            ],
        ], $code);
    }

    /**
     * Unauthorized response
     */
    protected function unauthorized(string $message = 'Unauthorized'): JsonResponse
    {
        return $this->error($message, 401);
    }

    /**
     * Forbidden response
     */
    protected function forbidden(string $message = 'Forbidden'): JsonResponse
    {
        return $this->error($message, 403);
    }

    /**
     * Not found response
     */
    protected function notFound(string $message = 'Not found'): JsonResponse
    {
        return $this->error($message, 404);
    }
}
```

### 2. UUID Trait

**File: `app/Shared/Traits/Uuid.php`**

```php
<?php

namespace App\Shared\Traits;

use Illuminate\Database\Eloquent\Model;
use Ramsey\Uuid\Uuid as RamseyUuid;

trait Uuid
{
    protected static function boot(): void
    {
        parent::boot();

        static::creating(function (Model $model) {
            $model->id = RamseyUuid::uuid4()->toString();
        });
    }

    public function getIncrementing(): bool
    {
        return false;
    }

    public function getKeyType(): string
    {
        return 'string';
    }
}
```

### 3. Generic CRUD Service Template

**File: `app/Domains/Services/Services/ServiceService.php`**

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

    public function getAllPaginated(
        int $perPage = 15,
        ?string $search = null,
        string $sort = '-created_at'
    ): LengthAwarePaginator {
        return $this->repository->getAllPaginated($perPage, $search, $sort);
    }

    public function getById(string $id): Service
    {
        $service = $this->repository->findById($id);

        if (!$service) {
            throw new NotFoundException('Service not found');
        }

        return $service;
    }

    public function create(array $data): Service
    {
        $service = $this->repository->create($data);
        event(new ServiceCreated($service));

        return $service;
    }

    public function update(string $id, array $data): Service
    {
        $service = $this->getById($id);
        $updated = $this->repository->update($id, $data);
        event(new ServiceUpdated($updated));

        return $updated;
    }

    public function delete(string $id): void
    {
        $this->getById($id);
        $this->repository->delete($id);
    }
}
```

### 4. Generic CRUD Repository Template

**File: `app/Domains/Services/Repositories/ServiceRepository.php`**

```php
<?php

namespace App\Domains\Services\Repositories;

use App\Domains\Services\Models\Service;
use Illuminate\Pagination\LengthAwarePaginator;

class ServiceRepository
{
    public function getAllPaginated(
        int $perPage = 15,
        ?string $search = null,
        string $sort = '-created_at'
    ): LengthAwarePaginator {
        $query = Service::query();

        if ($search) {
            $query->where('name', 'ilike', "%{$search}%")
                  ->orWhere('description', 'ilike', "%{$search}%");
        }

        $sortField = ltrim($sort, '-');
        $direction = str_starts_with($sort, '-') ? 'desc' : 'asc';
        $query->orderBy($sortField, $direction);

        return $query->paginate($perPage);
    }

    public function findById(string $id): ?Service
    {
        return Service::find($id);
    }

    public function create(array $data): Service
    {
        return Service::create($data);
    }

    public function update(string $id, array $data): Service
    {
        $service = Service::findOrFail($id);
        $service->update($data);

        return $service->fresh();
    }

    public function delete(string $id): bool
    {
        return Service::destroy($id) > 0;
    }
}
```

### 5. Generic CRUD Controller Template

**File: `app/Domains/Services/Controllers/ServiceController.php`**

```php
<?php

namespace App\Domains\Services\Controllers;

use App\Domains\Services\Models\Service;
use App\Domains\Services\Requests\StoreServiceRequest;
use App\Domains\Services\Requests\UpdateServiceRequest;
use App\Domains\Services\Resources\ServiceResource;
use App\Domains\Services\Services\ServiceService;
use App\Http\Controllers\BaseController;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ServiceController extends BaseController
{
    public function __construct(private ServiceService $serviceService) {}

    public function index(Request $request): JsonResponse
    {
        $services = $this->serviceService->getAllPaginated(
            perPage: $request->get('per_page', 15),
            search: $request->get('search'),
            sort: $request->get('sort', '-created_at')
        );

        return $this->successPaginated($services, 'Services retrieved successfully');
    }

    public function show(string $id): JsonResponse
    {
        $service = $this->serviceService->getById($id);

        return $this->success(
            new ServiceResource($service),
            'Service retrieved successfully'
        );
    }

    public function store(StoreServiceRequest $request): JsonResponse
    {
        $this->authorize('create', Service::class);

        $service = $this->serviceService->create($request->validated());

        return $this->created(
            new ServiceResource($service),
            'Service created successfully'
        );
    }

    public function update(string $id, UpdateServiceRequest $request): JsonResponse
    {
        $service = $this->serviceService->getById($id);
        $this->authorize('update', $service);

        $updated = $this->serviceService->update($id, $request->validated());

        return $this->success(
            new ServiceResource($updated),
            'Service updated successfully'
        );
    }

    public function destroy(string $id): JsonResponse
    {
        $service = $this->serviceService->getById($id);
        $this->authorize('delete', $service);

        $this->serviceService->delete($id);

        return $this->success(null, 'Service deleted successfully');
    }
}
```

### 6. Form Request Template

**File: `app/Domains/Services/Requests/StoreServiceRequest.php`**

```php
<?php

namespace App\Domains\Services\Requests;

use App\Domains\Services\Models\Service;
use Illuminate\Foundation\Http\FormRequest;

class StoreServiceRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('create', Service::class);
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255', 'unique:services,name'],
            'slug' => ['required', 'string', 'max:255', 'unique:services,slug'],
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
            'description.min' => 'La description doit faire au moins 10 caractères',
        ];
    }
}
```

### 7. Resource Template

**File: `app/Domains/Services/Resources/ServiceResource.php`**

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
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
```

### 8. Policy Template

**File: `app/Domains/Services/Policies/ServicePolicy.php`**

```php
<?php

namespace App\Domains\Services\Policies;

use App\Domains\Auth\Models\User;
use App\Domains\Services\Models\Service;

class ServicePolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Service $service): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo('create-services');
    }

    public function update(User $user, Service $service): bool
    {
        return $user->hasPermissionTo('update-services')
            || $user->hasRole('admin');
    }

    public function delete(User $user, Service $service): bool
    {
        return $user->hasPermissionTo('delete-services')
            || $user->hasRole('admin');
    }
}
```

### 9. Database Seeder Template

**File: `database/seeders/ServiceSeeder.php`**

```php
<?php

namespace Database\Seeders;

use App\Domains\Services\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        Service::factory(5)->create();

        // Create specific services
        Service::create([
            'name' => 'Suivi-Évaluation',
            'slug' => 'suivi-evaluation',
            'description' => 'Services de suivi et évaluation de projets de développement',
            'icon' => 'icon-chart',
            'is_featured' => true,
            'order' => 1,
        ]);

        Service::create([
            'name' => 'Études et Recherches',
            'slug' => 'etudes-recherches',
            'description' => 'Études et recherches approfondies pour vos projets',
            'icon' => 'icon-book',
            'is_featured' => true,
            'order' => 2,
        ]);
    }
}
```

### 10. Migration Template

**File: `database/migrations/2024_01_01_000001_create_services_table.php`**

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
            $table->string('name')->unique();
            $table->string('slug')->unique();
            $table->text('description');
            $table->string('icon')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->integer('order')->default(0);
            $table->timestamps();
            $table->softDeletes();

            // Indexes
            $table->index('is_featured');
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
```

---

## Frontend React

### 1. API Service Template

**File: `src/features/services/services/serviceService.ts`**

```typescript
import { apiClient } from '@/services/api';
import { Service, CreateServiceDTO, UpdateServiceDTO } from '@/types/models';
import { ApiResponse, PaginationParams } from '@/types';

export const serviceService = {
  async list(params?: PaginationParams): Promise<ApiResponse<Service[]>> {
    return apiClient.get('/services', { params });
  },

  async getById(id: string): Promise<ApiResponse<Service>> {
    return apiClient.get(`/services/${id}`);
  },

  async create(data: CreateServiceDTO): Promise<ApiResponse<Service>> {
    return apiClient.post('/services', data);
  },

  async update(id: string, data: UpdateServiceDTO): Promise<ApiResponse<Service>> {
    return apiClient.put(`/services/${id}`, data);
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/services/${id}`);
  },
};
```

### 2. Custom Hook for Data Fetching

**File: `src/features/services/hooks/useServices.ts`**

```typescript
import { useQuery } from '@tanstack/react-query';
import { serviceService } from '../services/serviceService';
import { Service } from '@/types/models';
import { PaginationParams } from '@/types';

export const useServices = (params?: PaginationParams) => {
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

### 3. Mutation Hook for Creating/Updating

**File: `src/features/services/hooks/useCreateService.ts`**

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceService } from '../services/serviceService';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createServiceSchema } from '../validations';
import { CreateServiceFormData } from '../validations';

export const useCreateService = () => {
  const queryClient = useQueryClient();
  const form = useForm<CreateServiceFormData>({
    resolver: zodResolver(createServiceSchema),
  });

  const mutation = useMutation({
    mutationFn: (data: CreateServiceFormData) => serviceService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
      form.reset();
    },
    onError: (error: any) => {
      form.setError('root', { message: error.message });
    },
  });

  return {
    form,
    isPending: mutation.isPending,
    error: mutation.error,
    submit: form.handleSubmit((data) => mutation.mutate(data)),
  };
};
```

### 4. Presentational Component Template

**File: `src/features/services/components/ServiceCard.tsx`**

```typescript
import React from 'react';
import { Service } from '@/types/models';

interface ServiceCardProps {
  service: Service;
  onClick?: (id: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
  return (
    <div
      className="rounded-lg border border-gray-200 p-6 cursor-pointer hover:shadow-lg transition-shadow"
      onClick={() => onClick?.(service.id)}
    >
      <div className="mb-4">
        <i className={`text-3xl text-blue-600 ${service.icon}`} />
      </div>
      <h3 className="text-xl font-bold mb-2">{service.name}</h3>
      <p className="text-gray-600 line-clamp-3">{service.description}</p>
      {service.is_featured && (
        <span className="inline-block mt-3 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
          À la une
        </span>
      )}
    </div>
  );
};
```

### 5. Container Component Template

**File: `src/features/services/pages/ServicesListPage.tsx`**

```typescript
import React from 'react';
import { useServices } from '../hooks/useServices';
import { ServiceCard } from '../components/ServiceCard';
import { useNavigate } from 'react-router-dom';
import { Spinner, Alert } from '@/features/common/components';

export const ServicesListPage: React.FC = () => {
  const navigate = useNavigate();
  const { services, isLoading, error } = useServices();

  if (isLoading) return <Spinner />;
  if (error) return <Alert type="error" message={error} />;

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Nos Services</h1>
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

### 6. Form Validation with Zod

**File: `src/features/services/validations/index.ts`**

```typescript
import { z } from 'zod';

export const createServiceSchema = z.object({
  name: z.string()
    .min(3, 'Le nom doit faire au moins 3 caractères')
    .max(255, 'Le nom ne peut pas dépasser 255 caractères'),
  slug: z.string()
    .min(3, 'Le slug doit faire au moins 3 caractères')
    .max(255, 'Le slug ne peut pas dépasser 255 caractères'),
  description: z.string()
    .min(10, 'La description doit faire au moins 10 caractères')
    .max(1000, 'La description ne peut pas dépasser 1000 caractères'),
  icon: z.string().optional(),
  is_featured: z.boolean().default(false),
  order: z.number().int().min(0).optional(),
});

export type CreateServiceFormData = z.infer<typeof createServiceSchema>;
```

### 7. API Client Configuration

**File: `src/services/api.ts`**

```typescript
import axios, { AxiosInstance, AxiosError } from 'axios';

export const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.VITE_API_URL || 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - Handle errors
apiClient.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/auth/login';
    }
    return Promise.reject(error);
  }
);
```

### 8. Router Configuration

**File: `src/routes/index.tsx`**

```typescript
import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { AdminLayout } from '@/layouts/AdminLayout';
import { AuthLayout } from '@/layouts/AuthLayout';

// Pages
import { HomePage } from '@/pages/HomePage';
import { ServicesPage } from '@/pages/ServicesPage';
import { ContactPage } from '@/pages/ContactPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

// Admin
import { AdminDashboard } from '@/features/admin/pages/DashboardPage';
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute';
import { LoginPage } from '@/features/auth/pages/LoginPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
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

### 9. TanStack Query Configuration

**File: `src/app/store.ts`**

```typescript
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

### 10. Protected Route Component

**File: `src/features/auth/components/ProtectedRoute.tsx`**

```typescript
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>;

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  return <>{children}</>;
};
```

---

## Database Migrations

### 1. Users Table (Enhanced)

```php
Schema::create('users', function (Blueprint $table) {
    $table->uuid('id')->primary();
    $table->string('name');
    $table->string('email')->unique();
    $table->timestamp('email_verified_at')->nullable();
    $table->string('password');
    $table->boolean('is_active')->default(true);
    $table->rememberToken();
    $table->timestamps();
    $table->softDeletes();
    
    $table->index('email');
    $table->index('created_at');
});
```

### 2. Pivot Table Example

```php
Schema::create('consultant_service', function (Blueprint $table) {
    $table->uuid('id')->primary();
    $table->uuid('consultant_id');
    $table->uuid('service_id');
    $table->timestamps();
    
    $table->foreign('consultant_id')->references('id')->on('consultants')->onDelete('cascade');
    $table->foreign('service_id')->references('id')->on('services')->onDelete('cascade');
    $table->unique(['consultant_id', 'service_id']);
});
```

### 3. Media Table

```php
Schema::create('media', function (Blueprint $table) {
    $table->uuid('id')->primary();
    $table->string('mediaable_type');
    $table->uuid('mediaable_id');
    $table->string('name');
    $table->string('filename');
    $table->string('mime_type');
    $table->bigInteger('size');
    $table->string('path');
    $table->string('url');
    $table->json('metadata')->nullable();
    $table->timestamps();
    
    $table->index(['mediaable_type', 'mediaable_id']);
});
```

---

## Docker & Deployment

### 1. docker-compose.yml (Development)

```yaml
version: '3.9'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: cesepd_backend
    ports:
      - "8000:8000"
    volumes:
      - ./backend:/app
    environment:
      - APP_ENV=local
      - APP_DEBUG=true
      - DB_CONNECTION=pgsql
      - DB_HOST=postgres
      - DB_PORT=5432
      - DB_DATABASE=cesepd
      - DB_USERNAME=cesepd
      - DB_PASSWORD=password
    depends_on:
      - postgres
      - redis
    networks:
      - cesepd

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: cesepd_frontend
    ports:
      - "5173:5173"
    volumes:
      - ./frontend:/app
    environment:
      - VITE_API_URL=http://localhost:8000/api/v1
    networks:
      - cesepd

  postgres:
    image: postgres:16-alpine
    container_name: cesepd_postgres
    ports:
      - "5432:5432"
    environment:
      POSTGRES_DB: cesepd
      POSTGRES_USER: cesepd
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - cesepd

  redis:
    image: redis:7-alpine
    container_name: cesepd_redis
    ports:
      - "6379:6379"
    networks:
      - cesepd

  nginx:
    image: nginx:alpine
    container_name: cesepd_nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./docker/nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./docker/nginx/ssl:/etc/nginx/ssl
    depends_on:
      - backend
      - frontend
    networks:
      - cesepd

volumes:
  postgres_data:

networks:
  cesepd:
    driver: bridge
```

### 2. Dockerfile Backend

```dockerfile
FROM php:8.4-fpm-alpine

WORKDIR /app

# Install system dependencies
RUN apk add --no-cache \
    postgresql-dev \
    zip \
    unzip \
    git \
    curl

# Install PHP extensions
RUN docker-php-ext-install pdo_pgsql

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Copy application
COPY . .

# Install dependencies
RUN composer install --no-interaction --optimize-autoloader

# Permissions
RUN chown -R www-data:www-data .

EXPOSE 8000

CMD ["php-fpm"]
```

### 3. Dockerfile Frontend

```dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app/dist ./dist

RUN npm install -g serve

EXPOSE 5173

CMD ["serve", "-s", "dist", "-l", "5173"]
```

---

**These templates are production-ready and follow best practices. Adapt as needed for your specific requirements.**
