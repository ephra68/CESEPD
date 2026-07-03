# CESEPD - Web Institutionnel

Architecture professionnelle pour le site web du Cabinet d'Étude en Suivi et Évaluation de Projet de Développement.

## 📋 Structure du Projet

```
CESEPD/
├── backend/                    # Laravel API
│   ├── app/
│   │   ├── Domains/           # Feature-based architecture
│   │   └── Shared/            # Shared utilities
│   ├── config/                # Configuration files
│   ├── database/              # Migrations & Seeders
│   ├── routes/                # API routes
│   ├── tests/                 # Unit & Feature tests
│   └── composer.json
│
├── frontend/                   # React SPA
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/             # Page components
│   │   ├── hooks/             # Custom hooks
│   │   ├── services/          # API services
│   │   ├── routes/            # Route definitions
│   │   ├── types/             # TypeScript types
│   │   └── utils/             # Utilities
│   ├── public/                # Static assets
│   ├── tests/                 # Unit tests
│   └── package.json
│
├── docker/                     # Docker configurations
│   ├── backend/               # Laravel Dockerfile
│   ├── frontend/              # React Dockerfile
│   └── nginx/                 # Nginx configuration
│
├── .github/
│   └── workflows/             # GitHub Actions CI/CD
│
├── docker-compose.yml         # Docker composition
├── .env.example              # Environment template
└── .gitignore                # Git ignore rules
```

## 🚀 Quick Start

```bash
# Clone repository
git clone <repo>
cd CESEPD

# Setup environment
cp .env.example .env

# Start Docker services
docker-compose up -d

# Create database
docker-compose exec backend php artisan migrate --seed

# Access services
- API: http://localhost:8000/api/v1
- Frontend: http://localhost:5173
- Nginx: http://localhost
- MailHog: http://localhost:8025
```

## 📖 Documentation

- [Architecture complète](./ARCHITECTURE.md)
- [Setup guide](./SETUP.md)
- [Implementation checklist](./IMPLEMENTATION_CHECKLIST.md)
- [Code examples](./CODE_EXAMPLES.md)

## 🛠️ Tech Stack

**Backend:** Laravel 12, PHP 8.4+, PostgreSQL, Redis  
**Frontend:** React 18+, TypeScript, Vite, Tailwind CSS  
**Infrastructure:** Docker, Nginx, GitHub Actions  

## 📞 Support

Consultez la [documentation d'index](./DOCUMENTATION_INDEX.md) pour la navigation.
