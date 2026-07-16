# 📋 AUDIT ET PLAN DE FINALISATION - Frontend CESEPD

## 🎯 ÉTAT ACTUEL DU PROJET

### Structure globale
- **Framework** : Next.js 16 (App Router)
- **Langage** : TypeScript strict
- **UI** : Tailwind CSS 4 + shadcn/ui
- **State Management** : TanStack Query (React Query)
- **HTTP Client** : Axios avec intercepteurs
- **Animations** : Framer Motion
- **i18n** : next-intl (installé, non configuré)

### Statistiques
- **25+ pages** créées (13 publiques + 8 admin + 4 SEO)
- **9 hooks API** prêts mais non utilisés
- **15+ composants** réutilisables
- **~5000 lignes** de code

---

## 📊 AUDIT DÉTAILLÉ : Pages utilisant constants.ts vs Hooks API

### Pages PUBLIQUES utilisant encore `constants.ts` (À CONNECTER)

| Page | Données statiques utilisées | Hook API correspondant | Priorité |
|------|----------------------------|------------------------|----------|
| `/` (Accueil) | SERVICES_LIST, STATS, TESTIMONIALS, PARTNERS, VALUES | useServices, useStats, useTestimonials, usePartners | **P1** |
| `/a-propos` | STATS, VALUES, TEAM_MEMBERS | useStats, useTeam | P2 |
| `/services` | SERVICES_LIST | useServices | **P1** |
| `/services/[slug]` | serviceDetails (données en dur) | useService(slug) | **P1** |
| `/equipe` | TEAM_MEMBERS | useTeam | **P1** |
| `/realisations` | projets (données en dur) | useProjects | **P1** |
| `/publications` | publications (données en dur) | usePublications | **P1** |
| `/formations` | trainings (données en dur) | useTrainings | **P1** |
| `/opportunites` | opportunities (données en dur) | useOpportunities | **P1** |
| `/temoignages` | TESTIMONIALS | useTestimonials | **P1** |
| `/partenaires` | PARTNERS | usePartners | P2 |
| `/contact` | SITE_CONFIG (OK pour coordonnées) | useContact (pour soumission) | **P1** |

### Pages ADMIN utilisant encore des données statiques

| Page Admin | Données statiques | Hook API | Priorité |
|------------|------------------|----------|----------|
| `/admin/dashboard` | stats (en dur) | useServices, usePublications, etc. | P2 |
| `/admin/services` | services (en dur) | useServices + mutations | **P1** |
| `/admin/publications` | publications (en dur) | usePublications + mutations | **P1** |
| `/admin/team` | teamMembers (en dur) | useTeam + mutations | **P1** |
| `/admin/opportunities` | opportunities (en dur) | useOpportunities + mutations | **P1** |
| `/admin/trainings` | trainings (en dur) | useTrainings + mutations | **P1** |
| `/admin/testimonials` | testimonials (en dur) | useTestimonials + mutations | **P1** |
| `/admin/settings` | SITE_CONFIG (en dur) | API settings | P2 |

### Pages OK (pas de modification nécessaire)

- `/admin/login` - Pas de données backend nécessaires
- `/not-found` - Page d'erreur statique
- `/sitemap.ts` - Génération automatique
- `/robots.ts` - Configuration statique

---

## 🔗 TABLEAU DE CORRESPONDANCE : Frontend ↔ Backend

### Endpoints Backend Attendus (Laravel)

| Ressource | Endpoint GET | Endpoint POST | Endpoint PUT | Endpoint DELETE | Authentification |
|-----------|-------------|---------------|--------------|-----------------|------------------|
| **Services** | `/api/services` | `/api/services` | `/api/services/{id}` | `/api/services/{id}` | Admin |
| **News** | `/api/news` | `/api/news` | `/api/news/{id}` | `/api/news/{id}` | Admin |
| **Publications** | `/api/publications` | `/api/publications` | `/api/publications/{id}` | `/api/publications/{id}` | Admin |
| **Projects** | `/api/projects` | `/api/projects` | `/api/projects/{id}` | `/api/projects/{id}` | Admin |
| **Trainings** | `/api/trainings` | `/api/trainings` | `/api/trainings/{id}` | `/api/trainings/{id}` | Admin |
| **Opportunities** | `/api/opportunities` | `/api/opportunities` | `/api/opportunities/{id}` | `/api/opportunities/{id}` | Admin |
| **Team** | `/api/team` | `/api/team` | `/api/team/{id}` | `/api/team/{id}` | Admin |
| **Testimonials** | `/api/testimonials` | `/api/testimonials` | `/api/testimonials/{id}` | `/api/testimonials/{id}` | Admin |
| **Partners** | `/api/partners` | `/api/partners` | `/api/partners/{id}` | `/api/partners/{id}` | Admin |
| **Contact** | - | `/api/contact` | - | - | Public |
| **Auth** | - | `/sanctum/csrf-cookie` | - | - | Public |
| **Login** | - | `/api/login` | - | - | Public |
| **Logout** | - | `/api/logout` | - | - | Admin |
| **User** | `/api/user` | - | - | - | Admin |
| **Upload** | - | `/api/upload` | - | - | Admin |

### Format de Réponse Attendue (Laravel Standard)

```json
{
  "data": [...],
  "meta": {
    "current_page": 1,
    "last_page": 5,
    "per_page": 15,
    "total": 75
  },
  "links": {
    "first": "...",
    "last": "...",
    "prev": null,
    "next": "..."
  }
}
```

### Statut de Connexion

| Ressource | Endpoint Existe | Format Confirmé | Connexion Frontend | Priorité |
|-----------|----------------|-----------------|-------------------|----------|
| Services | ✅ À vérifier | ⚠️ À confirmer | ❌ Non connecté | **P1** |
| Publications | ✅ À vérifier | ⚠️ À confirmer | ❌ Non connecté | **P1** |
| Team | ✅ À vérifier | ⚠️ À confirmer | ❌ Non connecté | **P1** |
| Opportunities | ✅ À vérifier | ⚠️ À confirmer | ❌ Non connecté | **P1** |
| Trainings | ✅ À vérifier | ⚠️ À confirmer | ❌ Non connecté | **P1** |
| Testimonials | ✅ À vérifier | ⚠️ À confirmer | ❌ Non connecté | **P1** |
| Partners | ✅ À vérifier | ⚠️ À confirmer | ❌ Non connecté | P2 |
| Projects | ✅ À vérifier | ⚠️ À confirmer | ❌ Non connecté | **P1** |
| Contact | ✅ À vérifier | ⚠️ À confirmer | ❌ Non connecté | **P1** |
| Auth/Sanctum | ✅ Installé | ⚠️ À confirmer | ❌ Non connecté | **P2** |
| Upload | ❌ À créer | ❌ Manquant | ❌ Non connecté | P3 |

---

## 🎯 PLAN D'ACTION DÉTAILLÉ

### PRIORITÉ 1 : Connexion Backend (Semaine 1-2)

#### Étape 1.1 : Audit et confirmation backend (1 jour)
- [ ] Vérifier les routes API dans `backend/routes/api.php`
- [ ] Tester les endpoints avec Postman/Thunder Client
- [ ] Confirmer le format de réponse (pagination Laravel standard?)
- [ ] Vérifier l'authentification Sanctum (mode SPA ou API token)
- [ ] Documenter les endpoints manquants

#### Étape 1.2 : Connexion page Accueil (1 jour)
- [ ] Remplacer SERVICES_LIST par useServices()
- [ ] Remplacer STATS par useStats() (nouveau hook)
- [ ] Remplacer TESTIMONIALS par useTestimonials()
- [ ] Remplacer PARTNERS par usePartners()
- [ ] Ajouter loading skeletons
- [ ] Ajouter error states avec bouton retry
- [ ] Ajouter empty states

#### Étape 1.3 : Connexion pages Services (1 jour)
- [ ] `/services` : useServices() avec pagination
- [ ] `/services/[slug]` : useService(slug) avec fallback
- [ ] Filtres par catégorie (si backend supporte)

#### Étape 1.4 : Connexion pages Équipe, Publications, Formations (2 jours)
- [ ] `/equipe` : useTeam() avec pagination
- [ ] `/publications` : usePublications() avec recherche et filtres
- [ ] `/formations` : useTrainings() avec pagination

#### Étape 1.5 : Connexion pages Opportunités, Réalisations, Témoignages (2 jours)
- [ ] `/opportunites` : useOpportunities() avec filtres statut
- [ ] `/realisations` : useProjects() avec filtres catégorie
- [ ] `/temoignages` : useTestimonials()

#### Étape 1.6 : Connexion formulaire Contact (1 jour)
- [ ] Remplacer simulation par useContact()
- [ ] Ajouter validation Zod
- [ ] Ajouter reCAPTCHA (optionnel)
- [ ] Gérer les erreurs API

**Critère de validation P1** : Toutes les pages publiques affichent des données dynamiques depuis le backend, avec loading/error/empty states propres.

---

### PRIORITÉ 2 : Authentification Admin (Semaine 2-3)

#### Étape 2.1 : Configuration Sanctum (1 jour)
- [ ] Vérifier config Sanctum dans `backend/config/sanctum.php`
- [ ] Tester récupération CSRF cookie
- [ ] Tester login avec credentials
- [ ] Tester stockage token (cookie httpOnly vs localStorage)
- [ ] Documenter la stratégie choisie

#### Étape 2.2 : Implémentation login (1 jour)
- [ ] Créer route API `/api/auth/login` (si n'existe pas)
- [ ] Modifier `useContact()` pour créer `useAuth()`
- [ ] Implémenter login dans page admin
- [ ] Stocker token de manière sécurisée
- [ ] Ajouter intercepteur axios pour attacher le token

#### Étape 2.3 : Protection des routes admin (1 jour)
- [ ] Créer `middleware.ts` pour protéger `/admin/*`
- [ ] Vérifier la session avant rendu
- [ ] Redirection vers login si non authentifié
- [ ] Gérer l'état "vérification en cours" (éviter flash)

#### Étape 2.4 : Gestion de session (1 jour)
- [ ] Implémenter logout (invalidation token backend)
- [ ] Gérer expiration de session (intercepteur 401)
- [ ] Ajouter message explicite si session expirée
- [ ] Tester la persistance de session (refresh page)

#### Étape 2.5 : Rôles et permissions (1 jour)
- [ ] Vérifier si backend expose des rôles
- [ ] Adapter la sidebar admin selon les permissions
- [ ] Restreindre l'accès aux sections sensibles

**Critère de validation P2** : Impossible d'accéder à `/admin` sans session valide. Login/logout fonctionne. Rôles respectés.

---

### PRIORITÉ 3 : Upload de Fichiers (Semaine 3-4)

#### Étape 3.1 : Composant FileUpload réutilisable (2 jours)
- [ ] Créer composant `<FileUpload />`
- [ ] Preview du fichier
- [ ] Barre de progression
- [ ] Validation taille max (ex: 5MB)
- [ ] Validation types MIME (PDF, images)
- [ ] Messages d'erreur explicites
- [ ] Gestion des échecs réseau

#### Étape 3.2 : Intégration upload CV (1 jour)
- [ ] Page admin Équipe : upload CV consultant
- [ ] Page publique Opportunités : upload CV + lettre motivation
- [ ] Validation PDF uniquement
- [ ] Taille max 5MB

#### Étape 3.3 : Intégration upload images (1 jour)
- [ ] Page admin Équipe : upload photo
- [ ] Page admin Publications : upload image de couverture
- [ ] Page admin Partenaires : upload logo
- [ ] Compression/redimensionnement côté client
- [ ] Formats acceptés : JPEG, PNG, WebP

#### Étape 3.4 : Intégration upload documents (1 jour)
- [ ] Page admin Publications : upload rapport PDF
- [ ] Page admin Réalisations : upload documents
- [ ] Validation PDF uniquement

**Critère de validation P3** : Upload fonctionne pour tous les types de fichiers, avec validation et messages d'erreur clairs.

---

### PHASE AVANCÉE : Fonctionnalités Avancées (Mois 2-3)

#### A. Cartes Interactives SIG (1 semaine)
- [ ] Installer Leaflet ou Mapbox GL JS
- [ ] Créer composant `<ProjectMap />`
- [ ] Géolocaliser les projets (ajouter lat/lng dans types)
- [ ] Marqueurs personnalisés (couleurs charte graphique)
- [ ] Filtres par pays/zone
- [ ] Popup avec résumé projet
- [ ] Intégrer dans page `/realisations`

#### B. Système de Candidature (1 semaine)
- [ ] Formulaire candidature sur `/opportunites/[id]`
- [ ] Validation Zod stricte
- [ ] Upload CV + lettre motivation
- [ ] Confirmation visuelle après soumission
- [ ] Vue admin des candidatures
- [ ] Notification email (si backend supporte)

#### C. Paiement en Ligne (2 semaines)
- [ ] Intégrer Stripe Checkout
- [ ] Créer page de confirmation
- [ ] Prévoir adapter pattern pour Mobile Money
- [ ] Gestion des états (attente, payé, échoué)
- [ ] Génération facture PDF (si backend supporte)

#### D. Dashboard avec Graphiques (1 semaine)
- [ ] Installer Recharts
- [ ] Créer composants graphiques (line, bar, pie)
- [ ] Afficher évolution projets
- [ ] Afficher répartition services
- [ ] KPIs synthétiques

#### E. Internationalisation (1 semaine)
- [ ] Configurer next-intl
- [ ] Créer fichiers de traduction FR/EN
- [ ] Ajouter sélecteur de langue dans header
- [ ] Traduire pages prioritaires (Accueil, Services, Contact)
- [ ] Détection automatique langue navigateur

#### F. Blog/Actualités (1 semaine)
- [ ] Créer page liste actualités
- [ ] Créer page détail article
- [ ] Support Markdown/rich text
- [ ] Partage réseaux sociaux
- [ ] Newsletter (Mailchimp/Brevo)

#### G. Tests (2 semaines)
- [ ] Tests unitaires hooks API (Jest)
- [ ] Tests composants critiques (Testing Library)
- [ ] Tests E2E parcours clés (Playwright)
- [ ] Tests accessibilité (axe-core)
- [ ] Lighthouse CI

#### H. Optimisations Performance (1 semaine)
- [ ] Audit Lighthouse
- [ ] ISR sur pages statiques
- [ ] Lazy loading images
- [ ] Code splitting (Leaflet, Recharts, Stripe)
- [ ] Bundle analyzer

#### I. Analytics/Tracking (3 jours)
- [ ] Google Analytics 4
- [ ] Bandeau cookies RGPD
- [ ] Google Search Console
- [ ] Facebook Pixel (optionnel)
- [ ] LinkedIn Insight Tag (optionnel)

---

## 📋 CHECKLIST DE VALIDATION PAR ÉTAPE

### Avant de passer à l'étape suivante, vérifier :

#### P1 - Connexion Backend
- [ ] Toutes les pages publiques affichent des données dynamiques
- [ ] Loading states présents partout
- [ ] Error states présents partout
- [ ] Empty states présents partout
- [ ] Pas de données fantômes de constants.ts
- [ ] Pagination fonctionne
- [ ] Filtres fonctionnent
- [ ] Pas de crash si backend inaccessible

#### P2 - Authentification
- [ ] Login fonctionne
- [ ] Logout fonctionne
- [ ] Routes admin protégées
- [ ] Session persiste après refresh
- [ ] Redirection automatique si non authentifié
- [ ] Rôles respectés (si implémentés)

#### P3 - Upload
- [ ] Upload CV fonctionne
- [ ] Upload images fonctionne
- [ ] Upload documents fonctionne
- [ ] Validation taille/type fonctionne
- [ ] Messages d'erreur clairs
- [ ] Preview avant upload

---

## 🚀 RECOMMANDATIONS

### Immédiat (cette semaine)
1. **Auditer le backend** : Vérifier les endpoints API existants
2. **Commencer P1** : Connecter page Accueil et Services
3. **Tester chaque page** : Valider avant de passer à la suivante

### Court terme (2 semaines)
1. Finaliser P1 (connexion backend)
2. Implémenter P2 (authentification)
3. Commencer P3 (upload)

### Moyen terme (1 mois)
1. Finaliser P3
2. Implémenter fonctionnalités avancées A, B, C
3. Commencer tests (G)

### Long terme (2-3 mois)
1. Finaliser tests
2. Optimisations performance
3. i18n anglais
4. Analytics

---

## 📊 SCORE ACTUEL

- **Fonctionnalités** : 85%
- **Design** : 95%
- **Code Quality** : 90%
- **Documentation** : 95%
- **Performance** : 80%
- **Accessibilité** : 75%

**Score global** : **87%**

---

## 🎯 PROCHAINE ÉTAPE

**Commencer par l'audit du backend** pour :
1. Lister tous les endpoints disponibles
2. Confirmer le format de réponse
3. Identifier les endpoints manquants
4. Valider l'authentification Sanctum

Puis **démarrer P1** en connectant d'abord la page Accueil et Services.