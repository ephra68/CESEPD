#!/bin/bash

# CESEPD Backend Initialization Script
# This script sets up Laravel 12 backend

set -e

echo "🚀 CESEPD Backend Initialization"
echo "=================================="
echo ""

# Check PHP version
if ! command -v php &> /dev/null; then
    echo "❌ PHP is not installed"
    echo "Please install PHP 8.4+ first"
    exit 1
fi

PHP_VERSION=$(php -r 'echo PHP_VERSION;')
echo "✅ PHP Version: $PHP_VERSION"

# Check Composer
if ! command -v composer &> /dev/null; then
    echo "❌ Composer is not installed"
    echo "Please install Composer first"
    exit 1
fi

echo "✅ Composer installed"
echo ""

# Navigate to backend directory
if [ ! -d "$(dirname "$0")/backend" ]; then
    mkdir -p "$(dirname "$0")/backend"
fi
cd "$(dirname "$0")/backend"

echo "📁 Working directory: $(pwd)"
echo ""

# Check if Laravel already exists
if [ -f "artisan" ]; then
    echo "⚠️  Laravel already initialized"
    read -p "Continue anyway? (y/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Aborted"
        exit 0
    fi
else
    echo "📦 Creating Laravel 12 project..."
    # Remove .gitkeep if exists
    if [ -f ".gitkeep" ]; then
        rm .gitkeep
    fi
    composer create-project laravel/laravel . "12.*" --quiet
    echo "✅ Laravel created"
fi

echo ""
echo "⚙️  Configuring Laravel..."

# Generate key
php artisan key:generate --quiet
echo "✅ App key generated"

# Install required packages
echo ""
echo "📦 Installing required packages..."

# Sanctum
echo "  Installing Sanctum..."
composer require laravel/sanctum --quiet
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider" --quiet
echo "  ✅ Sanctum"

# Spatie Permission
echo "  Installing Spatie Permission..."
composer require spatie/laravel-permission --quiet
php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider" --quiet
echo "  ✅ Spatie Permission"

echo ""
echo "📝 Creating environment file..."

# Create .env if not exists
if [ ! -f ".env" ]; then
    cat > .env << 'EOF'
APP_NAME=CESEPD
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=cesepd
DB_USERNAME=postgres
DB_PASSWORD=

CACHE_DRIVER=array
SESSION_DRIVER=file
QUEUE_CONNECTION=sync

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=log
MAIL_FROM_ADDRESS=noreply@cesepd.local
MAIL_FROM_NAME="${APP_NAME}"

SANCTUM_STATEFUL_DOMAINS=localhost:3000,127.0.0.1:3000
SANCTUM_EXPIRATION=525600
EOF
    echo "✅ .env created (Configure database manually)"
else
    echo "✅ .env already exists"
fi

echo ""
echo "🔧 Creating directories..."

# Create domain directories
mkdir -p app/Domains/{Auth,Services,Consultants,Publications,News,Projects,Trainings,Opportunities,Contact}/{Controllers,Services,Repositories,Models,Requests,Resources,Policies}
mkdir -p app/Shared/{Traits,Services,Exceptions}
echo "✅ Directory structure created"

echo ""
echo "📝 Creating base traits..."

# Create UUID Trait
mkdir -p app/Shared/Traits
cat > app/Shared/Traits/Uuid.php << 'EOF'
<?php

namespace App\Shared\Traits;

use Illuminate\Support\Str;

trait Uuid
{
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (!$model->id) {
                $model->id = Str::uuid();
            }
        });
    }
}
EOF
echo "✅ UUID trait created"

echo ""
echo "✅ Backend initialization complete!"
echo ""
echo "📋 Next steps:"
echo "  1. Configure database in .env"
echo "  2. Run: php artisan migrate"
echo "  3. Run: php artisan serve"
echo "  4. Create your domain models and controllers"
echo ""
echo "📖 For more details, see BACKEND_IMPLEMENTATION.md"
echo ""
