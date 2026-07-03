# Development Setup Guide

Guide complet pour configurer l'environnement de développement.

## 📋 Prérequis

### Système d'Exploitation
- **Windows** : Windows 10/11 (PowerShell recommandé)
- **macOS** : macOS 10.14+
- **Linux** : Ubuntu 20.04+ ou toute autre distribution moderne

### Logiciels Obligatoires

1. **Docker & Docker Compose**
   - [Download Docker Desktop](https://www.docker.com/products/docker-desktop)
   - Vérifier : `docker --version` et `docker-compose --version`

2. **Git**
   - [Download Git](https://git-scm.com/downloads)
   - Vérifier : `git --version`

3. **Node.js** (pour développement local sans Docker)
   - [Download Node.js 20+ LTS](https://nodejs.org/)
   - Vérifier : `node --version` et `npm --version`

4. **PHP 8.4** (optionnel si utilisant Docker)
   - [PHP 8.4](https://www.php.net/downloads.php)

### Logiciels Recommandés

- **VS Code** : [Download](https://code.visualstudio.com/)
  - Extensions recommandées :
    - Laravel Extension Pack
    - Vscode-icons
    - Prettier
    - ESLint
    - Thunder Client ou REST Client
    
- **Postman ou Insomnia** : Pour tester l'API
- **TablePlus ou DBeaver** : Pour gérer PostgreSQL
- **GitHub Desktop** : Pour versionner (optionnel)

---

## 🚀 Installation Étape par Étape

### Étape 1 : Cloner le Repository

```bash
# HTTPS
git clone https://github.com/CESEPD/cesepd-website.git
cd cesepd

# Ou SSH
git clone git@github.com:CESEPD/cesepd-website.git
cd cesepd
```

### Étape 2 : Configurer les Variables d'Environnement

#### Backend

```bash
# Copier le fichier exemple
cp backend/.env.example backend/.env

# Éditer backend/.env
```

**backend/.env** (configuration locale):

```env
APP_NAME=CESEPD
APP_ENV=local
APP_KEY=base64:xxxxx (sera généré automatiquement)
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=pgsql
DB_HOST=postgres
DB_PORT=5432
DB_DATABASE=cesepd
DB_USERNAME=cesepd
DB_PASSWORD=password

CACHE_DRIVER=redis
SESSION_DRIVER=cookie
QUEUE_DRIVER=redis
REDIS_HOST=redis
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=log
MAIL_FROM_ADDRESS="admin@cesepd.com"
MAIL_FROM_NAME="CESEPD"

JWT_SECRET=your-secret-key-here
SANCTUM_STATEFUL_DOMAINS=localhost:5173,127.0.0.1:5173

CORS_ALLOWED_ORIGINS="http://localhost:5173,http://localhost:3000"
```

#### Frontend

```bash
# Copier le fichier exemple
cp frontend/.env.example frontend/.env

# Éditer frontend/.env
```

**frontend/.env** (configuration locale):

```env
VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=CESEPD
VITE_APP_ENVIRONMENT=development
```

### Étape 3 : Démarrer les Services Docker

```bash
# Démarrer tous les services en arrière-plan
docker-compose up -d

# Ou avec logs en direct
docker-compose up

# Vérifier l'état des services
docker-compose ps
```

**Services disponibles :**
- Backend API : http://localhost:8000
- Frontend : http://localhost:5173
- PostgreSQL : localhost:5432
- Redis : localhost:6379
- Nginx : http://localhost

### Étape 4 : Configurer le Backend

```bash
# 1. Installer les dépendances PHP
docker-compose exec backend composer install

# 2. Générer la clé d'application
docker-compose exec backend php artisan key:generate

# 3. Créer les liens symboliques
docker-compose exec backend php artisan storage:link

# 4. Exécuter les migrations
docker-compose exec backend php artisan migrate

# 5. Seeder la base de données
docker-compose exec backend php artisan db:seed

# 6. Publier les configs Sanctum
docker-compose exec backend php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

# 7. Vérifier le statut
docker-compose exec backend php artisan tinker
```

### Étape 5 : Configurer le Frontend

```bash
# 1. Installer les dépendances Node.js
docker-compose exec frontend npm install

# 2. Vérifier que Vite fonctionne
# Le service se met automatiquement en marche avec npm run dev
```

### Étape 6 : Accéder aux Services

| Service | URL | Identifiants |
|---------|-----|---|
| Frontend | http://localhost:5173 | - |
| Backend API | http://localhost:8000/api/v1 | - |
| Admin Panel | http://localhost:5173/admin | user@example.com / password |
| PostgreSQL | localhost:5432 | cesepd / password |
| Redis CLI | `docker-compose exec redis redis-cli` | - |
| Mailhog | http://localhost:1025 | (pour emails) |

---

## 🛠️ Commandes Utiles

### Backend (Laravel)

```bash
# Générer une migration
docker-compose exec backend php artisan make:migration create_table_name

# Exécuter les migrations
docker-compose exec backend php artisan migrate

# Rollback migrations
docker-compose exec backend php artisan migrate:rollback

# Seeder la DB
docker-compose exec backend php artisan db:seed

# Créer un Super Admin
docker-compose exec backend php artisan tinker
# Dans tinker :
# >>> App\Domains\Auth\Models\User::create(['name' => 'Admin', 'email' => 'admin@cesepd.com', 'password' => bcrypt('password')])

# Exécuter les tests
docker-compose exec backend php artisan test

# Linter
docker-compose exec backend ./vendor/bin/phpstan analyse

# Format
docker-compose exec backend ./vendor/bin/pint
```

### Frontend (React)

```bash
# Démarrer le serveur de développement
docker-compose exec frontend npm run dev

# Build pour production
docker-compose exec frontend npm run build

# Exécuter les tests
docker-compose exec frontend npm run test

# Linter
docker-compose exec frontend npm run lint

# Format
docker-compose exec frontend npm run format

# Analyser le bundle
docker-compose exec frontend npm run analyze
```

### Docker

```bash
# Voir les logs
docker-compose logs -f backend      # Backend logs
docker-compose logs -f frontend     # Frontend logs
docker-compose logs -f postgres     # Database logs

# Accéder au bash d'un conteneur
docker-compose exec backend sh
docker-compose exec frontend sh
docker-compose exec postgres psql -U cesepd -d cesepd

# Arrêter les services
docker-compose down

# Reconstruire les images
docker-compose up --build

# Nettoyer tout (volumes inclus) - ATTENTION !
docker-compose down -v
```

### Database

```bash
# Accéder à PostgreSQL
docker-compose exec postgres psql -U cesepd -d cesepd

# Commandes SQL utiles
\dt              # Lister les tables
\d table_name    # Décrire une table
SELECT * FROM services;
```

---

## 📝 Workflow de Développement

### 1. Créer une Branche

```bash
git checkout -b feature/your-feature-name
```

Convention de nommage :
- `feature/description` - Nouvelle fonctionnalité
- `fix/description` - Correction de bug
- `refactor/description` - Refactorisation
- `chore/description` - Maintenance

### 2. Développer Localement

```bash
# Backend : Les changements se réfléchissent en temps réel
# Les tests échouent ? Tester en utilisant :
docker-compose exec backend php artisan test

# Frontend : Vite hot-reload automatique
# Les changements s'affichent en temps réel à http://localhost:5173
```

### 3. Linting & Formatting

```bash
# Avant de commiter, formater le code
docker-compose exec backend ./vendor/bin/pint
docker-compose exec frontend npm run format

# Vérifier pas d'erreurs
docker-compose exec backend ./vendor/bin/phpstan analyse
docker-compose exec frontend npm run lint
```

### 4. Tester

```bash
# Backend tests
docker-compose exec backend php artisan test

# Frontend tests
docker-compose exec frontend npm run test

# Tests e2e (une fois implémentés)
docker-compose exec frontend npm run test:e2e
```

### 5. Commit

```bash
git add .
git commit -m "feat: descriptif court et clair"
git push origin feature/your-feature-name
```

Convention de commits (Conventional Commits) :
- `feat:` - Nouvelle fonctionnalité
- `fix:` - Correction
- `refactor:` - Refactorisation
- `test:` - Ajout/modification tests
- `docs:` - Documentation
- `style:` - Formatage
- `chore:` - Maintenance

### 6. Pull Request

- Créer une PR sur GitHub
- Description détaillée du changement
- Joindre issues liées
- Attendre la review
- Répondre aux commentaires

### 7. Merge

Une fois approuvé :
```bash
git checkout main
git pull origin main
git merge feature/your-feature-name
git push origin main
```

---

## 🐛 Troubleshooting

### Docker ne démarre pas

```bash
# Vérifier Docker est lancé
docker --version

# Killer tous les conteneurs et recommencer
docker-compose down -v
docker-compose up -d

# Vérifier les logs
docker-compose logs
```

### Erreur de connexion à la base de données

```bash
# Vérifier que postgres démarre bien
docker-compose logs postgres

# Attendre quelques secondes que postgres soit prêt
sleep 10
docker-compose exec backend php artisan migrate
```

### Port déjà utilisé

```bash
# Identifier le process
lsof -i :8000  # Port backend
lsof -i :5173  # Port frontend

# Ou changer les ports dans docker-compose.yml
```

### Problèmes de permissions

```bash
# Sur Linux/Mac
sudo chown -R $USER:$USER backend frontend

# Puis redémarrer Docker
docker-compose restart
```

### Cache Redis plein

```bash
docker-compose exec redis redis-cli FLUSHALL
```

---

## 🔐 Sécurité Locale

### Ne JAMAIS commiter :
- `.env` avec secrets réels
- `storage/logs/*`
- `node_modules/`
- `vendor/`
- Clés privées

### Ce qui doit être commité :
- `.env.example` (template)
- `.gitignore`
- Configurations de base

---

## 📚 Ressources Utiles

### Documentation
- [Laravel Documentation](https://laravel.com/docs)
- [React Documentation](https://react.dev)
- [Docker Documentation](https://docs.docker.com)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)

### Tutoriels
- [Laravel Best Practices](https://laravel.com/docs/practices)
- [React Patterns](https://react.dev/learn)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices)

### Outils
- [Postman](https://www.postman.com/) - API Testing
- [VS Code](https://code.visualstudio.com/) - Editor
- [TablePlus](https://tableplus.com/) - Database Client
- [GitHub Desktop](https://desktop.github.com/) - Git Client

---

## ✅ Checklist Post-Installation

- [ ] Docker lancé et services running
- [ ] Backend migrations exécutées
- [ ] Frontend dépendances installées
- [ ] Accès à http://localhost:5173 ✅
- [ ] Accès à http://localhost:8000/api/v1/services ✅
- [ ] Can login avec user@example.com
- [ ] Database visible dans TablePlus
- [ ] Tests passent (`npm run test` et `php artisan test`)
- [ ] Linting pass (`npm run lint` et `phpstan analyse`)

---

## 🆘 Support

Si vous rencontrez des problèmes :

1. Consulter [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
2. Checker les logs : `docker-compose logs`
3. Ouvrir une issue GitHub
4. Contacter l'équipe dev

---

**Last Updated: 2026-07-03**
