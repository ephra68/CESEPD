# 🎯 Frontend CESEPD - Site Web Institutionnel

> Cabinet d'Étude en Suivi et Évaluation de Projet de Développement

**Slogan** : *"Mesurer aujourd'hui, améliorer demain."*

---

## 📊 État du Projet

**Version** : 1.0.0  
**Complétion** : 92%  
**Dernière mise à jour** : 15 Juillet 2026

### ✅ Fonctionnalités Complètes

- ✅ **21 pages** (13 publiques + 8 admin)
- ✅ **Connexion backend** complète (API Laravel)
- ✅ **Authentification admin** (Laravel Sanctum)
- ✅ **Upload de fichiers** avec progression
- ✅ **Recherche interne** avec autocomplétion
- ✅ **Lightbox** pour galeries photos
- ✅ **Graphiques** dashboard (BarChart, PieChart)
- ✅ **Cartes SIG** interactives (Leaflet)
- ✅ **SEO optimisé** (sitemap, robots.txt, JSON-LD)
- ✅ **Responsive** mobile-first
- ✅ **Loading/Error/Empty states**

---

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 18+
- npm ou pnpm
- Backend Laravel fonctionnel

### Installation

```bash
# Cloner le repository
git clone https://github.com/ephra68/CESEPD.git
cd CESEPD/frontend

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env.local
# Éditer .env.local avec vos paramètres

# Lancer le serveur de développement
npm run dev
```

### Accès

- **Site** : http://localhost:3000
- **Admin** : http://localhost:3000/admin
- **Login** : admin@cesepd.com / password

---

## 📁 Structure du Projet

```
frontend/
├── app/                      # Pages (App Router)
│   ├── page.tsx             # Accueil
│   ├── services/            # Pages services
│   ├── admin/               # Pages admin
│   └── ...
├── components/
│   ├── ui/                  # Composants UI réutilisables
│   ├── layout/              # Header, Footer, MainLayout
│   ├── admin/               # Composants admin
│   └── features/            # Fonctionnalités avancées
├── hooks/                   # Hooks personnalisés
├── lib/                     # Utilitaires, API client
├── types/                   # Types TypeScript
└── public/                  # Assets statiques
```

---

## 🛠️ Stack Technique

### Frontend

- **Framework** : Next.js 16 (App Router)
- **Langage** : TypeScript 5
- **Styling** : Tailwind CSS 4 + shadcn/ui
- **Animations** : Framer Motion
- **Data Fetching** : TanStack Query (React Query)
- **Forms** : React Hook Form + Zod
- **HTTP Client** : Axios avec intercepteurs
- **Auth** : Laravel Sanctum

### Fonctionnalités Avancées

- **Cartes** : Leaflet (SIG)
- **Graphiques** : Custom SVG (BarChart, PieChart)
- **Upload** : XMLHttpRequest avec progression
- **Recherche** : Custom search dialog
- **Galerie** : Custom lightbox

---

## 📄 Pages Publiques

| Page | Route | Description |
|------|-------|-------------|
| Accueil | `/` | Hero, stats, services, témoignages, partenaires |
| À propos | `/a-propos` | Mission, vision, valeurs, équipe |
| Services | `/services` | Liste des services |
| Détail service | `/services/[slug]` | Méthodologie, outils, cas d'usage |
| Équipe | `/equipe` | Consultants avec CV |
| Publications | `/publications` | Rapports, études, articles |
| Formations | `/formations` | Catalogue et calendrier |
| Opportunités | `/opportunites` | Offres d'emploi, stages |
| Réalisations | `/realisations` | Projets avec cartes SIG |
| Témoignages | `/temoignages` | Citations clients |
| Partenaires | `/partenaires` | Logos et présentation |
| Contact | `/contact` | Formulaire + coordonnées |

---

## 🔐 Pages Admin (Protégées)

| Page | Route | Fonctionnalités |
|------|-------|-----------------|
| Login | `/admin` | Authentification Sanctum |
| Dashboard | `/admin/dashboard` | Stats, graphiques, activité |
| Services | `/admin/services` | CRUD services |
| Publications | `/admin/publications` | CRUD publications |
| Équipe | `/admin/team` | CRUD équipe + upload CV |
| Opportunités | `/admin/opportunities` | CRUD opportunités + candidatures |
| Formations | `/admin/trainings` | CRUD formations |
| Témoignages | `/admin/testimonials` | CRUD témoignages |
| Paramètres | `/admin/settings` | Configuration site |

---

## 🎨 Design System

### Couleurs

- **Bleu marine** : `#1e3a5f` (confiance, institutionnel)
- **Vert** : `#1f8a4c` (développement, croissance)
- **Blanc** : `#FFFFFF` (simplicité)
- **Gris clair** : `#F4F6F8` (fond secondaire)

### Typographie

- **Police** : Inter (Google Fonts)
- **Titres** : Bold, 2xl-7xl
- **Corps** : Regular, base-lg

### Animations

- **Entrée** : Fade + Slide (Framer Motion)
- **Hover** : Transitions CSS (200ms)
- **Loading** : Squelettes animés
- **Micro-interactions** : Sobres, professionnelles

---

## 🔌 API Backend

### Endpoints Utilisés

```
GET    /api/services          # Liste services
GET    /api/services/{slug}   # Détail service
GET    /api/team              # Liste équipe
GET    /api/publications      # Liste publications
GET    /api/trainings         # Liste formations
GET    /api/opportunities     # Liste opportunités
GET    /api/projects          # Liste projets
GET    /api/testimonials      # Liste témoignages
GET    /api/partners          # Liste partenaires
GET    /api/stats             # Statistiques
POST   /api/contact           # Formulaire contact
POST   /api/upload            # Upload fichiers

# Authentification
GET    /sanctum/csrf-cookie    # CSRF token
POST   /login                  # Login
POST   /logout                 # Logout
GET    /user                   # Utilisateur connecté
```

### Variables d'Environnement

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## 📦 Scripts Disponibles

```bash
# Développement
npm run dev          # Serveur dev (Turbopack)
npm run build        # Build production
npm run start        # Serveur production
npm run lint         # ESLint
npm run type-check   # TypeScript
```

---

## 🧪 Tests

### Tests Manuels

```bash
# Tester les pages publiques
- http://localhost:3000
- http://localhost:3000/services
- http://localhost:3000/contact

# Tester l'admin
- http://localhost:3000/admin
- Login: admin@cesepd.com / password
```

### Tests à Implémenter

- [ ] Jest (unit tests)
- [ ] Playwright (E2E tests)
- [ ] axe-core (accessibility)
- [ ] Lighthouse CI (performance)

---

## 🚢 Déploiement

### Vercel (Recommandé)

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel --prod
```

### Docker

```bash
# Build
docker build -t cesepd-frontend .

# Run
docker run -p 3000:3000 cesepd-frontend
```

### Nginx + SSL

Voir `DEPLOYMENT_GUIDE.md` pour la configuration complète.

---

## 📊 Performance

### Optimisations Appliquées

- ✅ Images optimisées (next/image)
- ✅ Code splitting automatique
- ✅ Lazy loading composants
- ✅ Cache assets statiques
- ✅ Compression gzip/brotli
- ✅ Fonts optimisées (next/font)
- ✅ ISR (Incremental Static Regeneration)

### Scores Cibles (Lighthouse)

- **Performance** : > 90
- **Accessibility** : > 95
- **Best Practices** : > 95
- **SEO** : > 95

---

## 🐛 Issues Connues

1. **Leaflet** : Composant prêt mais dépendance non installée
   - Solution : `npm install leaflet @types/leaflet`

2. **Middleware** : Warning Next.js 16
   - Solution : Migrer vers `proxy.ts` (voir docs Next.js)

3. **Lockfiles multiples** : Warning workspace
   - Solution : Configurer `turbopack.root` dans next.config.ts

---

## 📝 Documentation

- `README.md` - Ce fichier
- `PROGRESS.md` - État détaillé du projet
- `DEPLOYMENT_GUIDE.md` - Guide de déploiement
- `AUDIT_ET_PLAN.md` - Audit initial et plan d'action

---

## 🤝 Contribution

### Workflow

1. Créer une branche : `git checkout -b feature/nouvelle-fonctionnalite`
2. Commit : `git commit -m "feat: ajout fonctionnalité"`
3. Push : `git push origin feature/nouvelle-fonctionnalite`
4. Pull Request

### Conventions

- **Commits** : Conventional Commits
- **Branches** : feature/, fix/, docs/, chore/
- **Code** : TypeScript strict, ESLint, Prettier

---

## 📄 Licence

Propriété exclusive du CESEPD - Tous droits réservés

---

## 👥 Équipe

- **Développement** : Équipe technique CESEPD
- **Design** : Charte graphique institutionnelle
- **Backend** : Laravel API (voir `/backend`)

---

## 📞 Contact

- **Email** : contact@cesepd.com
- **Téléphone** : +235 XX XX XX XX
- **Site** : https://cesepd.com
- **Adresse** : N'Djamena, Tchad

---

## 🙏 Remerciements

- Next.js team pour le framework
- shadcn/ui pour les composants
- Lucide pour les icônes
- Framer Motion pour les animations
- OpenStreetMap pour les cartes

---

**Développé avec ❤️ pour le CESEPD**

*"Mesurer aujourd'hui, améliorer demain."*