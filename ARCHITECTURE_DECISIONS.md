# Architecture Decision Records (ADRs)

Documentation des décisions architecturales majeures et justifications.

---

## ADR-001 : Feature-Based Architecture vs Layer-Based

**Date** : 2026-07-03  
**Status** : Accepté  
**Affects** : Backend structure

### Decision

Utiliser une architecture **Feature-Based (par domaines métier)** plutôt que **Layer-Based (par type de fichiers)**.

### Justification

#### ✅ Feature-Based (CHOISI)

Structure :
```
app/Domains/
├── Auth/
│   ├── Controllers/
│   ├── Models/
│   ├── Services/
│   ├── Repositories/
│   ├── Requests/
│   ├── Resources/
│   ├── Policies/
│   ├── Events/
│   ├── Listeners/
│   └── Tests/
├── Services/
│   ├── Controllers/
│   ├── Models/
│   └── ...
```

**Avantages** :
- 🎯 Cohésion maximale : toute la logique d'une feature dans un seul endroit
- 🔒 Isolement : moins de dépendances entre features
- 📈 Scalabilité : ajouter une feature = ajouter un domaine
- 👥 Équipes autonomes : chaque équipe travaille sur son domaine
- ✅ Testabilité : chaque domaine peut être testé indépendamment
- 🧹 Maintenance : changements localisés à un seul domaine

#### ❌ Layer-Based (rejeté)

Structure :
```
app/
├── Models/
│   ├── User.php
│   ├── Service.php
│   └── ...
├── Controllers/
│   ├── AuthController.php
│   ├── ServiceController.php
│   └── ...
├── Services/
│   ├── AuthService.php
│   ├── ServiceService.php
│   └── ...
```

**Inconvénients** :
- ❌ Faible cohésion : logique d'une feature dispersée
- ❌ Dépendances croisées : risque de spaghetti code
- ❌ Maintenance difficile : modification = toucher plusieurs dossiers
- ❌ Équipes limitées : conflits sur les dossiers partagés

### Conclusion

Feature-Based est plus adapté pour un projet évolutif avec plusieurs équipes.

---

## ADR-002 : SPA React vs SSR/Next.js

**Date** : 2026-07-03  
**Status** : Accepté (SPA pour MVP)  
**Affects** : Frontend architecture

### Decision

Démarrer avec une **SPA React pure** (avec Vite), avec option de migration vers Next.js plus tard si needed.

### Justification

#### ✅ SPA React (CHOISI pour MVP)

**Avantages** :
- ⚡ Développement rapide
- 🔄 Hot reload avec Vite
- 📦 Bundle léger (< 500KB)
- 🎯 UX fluide (pas de rechargement page)
- 💰 Moins coûteux à maintenir
- 🔀 Découplage total backend/frontend

**Inconvénients** :
- ❌ SEO moins optimal (mitigation : voir ADR-003)
- ❌ Pas de SSR (peut être ajouté plus tard)
- ❌ Première charge un peu lente

#### ⚠️ Next.js SSR (rejeté pour MVP)

**Avantages** :
- ✅ SSR = SEO optimal
- ✅ Static generation possible
- ✅ Framework complet

**Inconvénients** :
- ❌ Complexité accrue
- ❌ Node.js backend obligatoire
- ❌ Déploiement plus complexe
- ❌ Apprentissage steeper curve

### Conclusion

SPA React est optimal pour MVP. Si SEO critique, migrer vers Next.js dans phase 2.

---

## ADR-003 : SEO pour SPA React

**Date** : 2026-07-03  
**Status** : Accepté  
**Affects** : Frontend SEO strategy

### Decision

Implémenter SEO pour SPA via :
1. Meta tags dynamiques (React Helmet)
2. Structured data (JSON-LD)
3. Sitemap statique
4. robots.txt
5. Prerendering des pages critiques (optionnel)

### Justification

**Problème** : SPA = JS exécuté côté client = Google peut crawler mais pas optimal.

**Solutions** :
1. **React Helmet** : Meta tags dynamiques
   ```tsx
   <Helmet>
     <title>{service.name} - CESEPD</title>
     <meta name="description" content={service.description} />
   </Helmet>
   ```

2. **JSON-LD Structured Data**
   ```tsx
   <script type="application/ld+json">
     {JSON.stringify({ "@type": "Organization", ... })}
   </script>
   ```

3. **Sitemap dynamique** : Généré depuis l'API

4. **Prerendering** : Pour pages publiques critiques (optionnel)

### Mitigation

- Google peut crawler JavaScript (depuis 2019)
- Tester avec Google Search Console
- Monitoring des rankings
- Migration vers Next.js si SEO insuffisant

### Conclusion

SEO via meta tags + structured data est suffisant pour site institutionnel.

---

## ADR-004 : PostgreSQL vs MySQL

**Date** : 2026-07-03  
**Status** : Accepté (PostgreSQL)  
**Affects** : Database choice

### Decision

Utiliser **PostgreSQL** plutôt que MySQL.

### Justification

| Critère | PostgreSQL | MySQL |
|---------|-----------|-------|
| **ACID** | ✅ Complet | ❌ Selon le moteur |
| **JSON** | ✅ Natif | ❌ Basique |
| **Scalabilité** | ✅ Excellente | ✅ Bonne |
| **Performance** | ✅ Complexes queries | ✅ Simples queries |
| **Fiabilité** | ✅ Enterprise-grade | ✅ Bonne |
| **Coût** | ✅ Open source | ✅ Open source |
| **Communauté** | ✅ Excellente | ✅ Excellente |

**Choix PostgreSQL** :
- JSONB pour données flexibles (settings, metadata)
- UUID natif (ne pas dépendre d'AUTO_INCREMENT)
- Transactions robustes
- Array type utile
- Full-text search natif

### Conclusion

PostgreSQL = meilleur choix pour stabilité long-terme et features avancées.

---

## ADR-005 : Sanctum vs Passport JWT

**Date** : 2026-07-03  
**Status** : Accepté (Sanctum)  
**Affects** : Authentication method

### Decision

Utiliser **Laravel Sanctum** pour l'authentification API.

### Justification

#### ✅ Sanctum (CHOISI)

**Avantages** :
- 🎯 Spécifique aux SPAs
- 📱 Support mobile tokens
- 🔐 CSRF token intégré
- 🚀 Léger et rapide
- ✅ Sessions gérées automatiquement
- 💼 Sanctum tokens = simples (pas JWT complex)

**Utilisation** :
```php
// Backend génère un token
$token = $user->createToken('app')->plainTextToken;

// Frontend envoie dans Authorization header
Authorization: Bearer {token}
```

#### ❌ Passport (rejeté)

**Inconvénients** :
- ❌ Plus complexe (OAuth2)
- ❌ Overhead si pas besoin d'OAuth
- ❌ Courbe d'apprentissage steeper
- ❌ Over-engineered pour SPA simple

#### ❌ Custom JWT (rejeté)

**Inconvénients** :
- ❌ Réinventer la roue
- ❌ Risques de sécurité
- ❌ Maintenance plus complexe

### Conclusion

Sanctum = solution optimale pour SPA Laravel + React.

---

## ADR-006 : TanStack Query vs Redux

**Date** : 2026-07-03  
**Status** : Accepté (TanStack Query)  
**Affects** : Frontend state management

### Decision

Utiliser **TanStack Query** pour l'état serveur et gestion du cache.

### Justification

#### ✅ TanStack Query (CHOISI)

**Avantages** :
- 🎯 Spécifique au server state
- 🔄 Caching intelligent
- 🔃 Refetch automatique
- 📊 DevTools inclus
- 💪 Moins de boilerplate vs Redux
- ⚡ Performance optimale

**Problème qu'il résout** :
```tsx
// Sans TanStack Query = beaucoup de boilerplate
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  setLoading(true);
  fetch(...)
    .then(setData)
    .catch(setError)
    .finally(() => setLoading(false));
}, []);

// Avec TanStack Query = simple
const { data, isLoading, error } = useQuery({
  queryKey: ['services'],
  queryFn: () => serviceService.list(),
});
```

#### ❌ Redux (rejeté)

**Inconvénients** :
- ❌ Overkill pour serveur state
- ❌ Beaucoup de boilerplate
- ❌ Synchronisation serveur difficile
- ❌ Cache complexe à implémenter

### Conclusion

TanStack Query = perfect fit pour gérer server state dans une SPA.

---

## ADR-007 : Tailwind CSS vs Styled Components

**Date** : 2026-07-03  
**Status** : Accepté (Tailwind)  
**Affects** : Frontend styling

### Decision

Utiliser **Tailwind CSS** pour le styling, pas de CSS-in-JS.

### Justification

#### ✅ Tailwind CSS (CHOISI)

**Avantages** :
- ⚡ Performance (PurgeCSS = CSS très léger)
- 📱 Utility-first = responsive facile
- 🎨 Design system intégré
- 🚀 Buildtime compilation
- 📦 Bundle très léger
- 🔍 Autocomplete IDE
- 👥 Grande communauté

**Exemple** :
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Responsive sans media queries ! */}
</div>
```

#### ❌ Styled Components (rejeté)

**Inconvénients** :
- ❌ Runtime CSS-in-JS
- ❌ Bundle JavaScript + CSS
- ❌ Performance dégradée
- ❌ Moins prévisible
- ❌ Plus de dépendances

### Conclusion

Tailwind CSS = choix modern pour performance et productivité.

---

## ADR-008 : Zod vs Joi pour Validation Frontend

**Date** : 2026-07-03  
**Status** : Accepté (Zod)  
**Affects** : Frontend form validation

### Decision

Utiliser **Zod** pour la validation frontend (avec React Hook Form).

### Justification

#### ✅ Zod (CHOISI)

**Avantages** :
- 🔤 TypeScript native
- 🎯 DX excellente
- 📦 Très léger (8KB gzipped)
- 🔗 Parfait avec React Hook Form
- 🧩 Composable
- 📝 Messages personnalisables

**Exemple** :
```typescript
const schema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
});
```

#### ❌ Joi (rejeté)

**Inconvénients** :
- ❌ Plus volumineux
- ❌ Moins adapté au frontend
- ❌ Courbe d'apprentissage steeper
- ❌ Plus conçu pour backend

### Conclusion

Zod = choix optimal pour TypeScript + Frontend.

---

## ADR-009 : Repository Pattern Backend

**Date** : 2026-07-03  
**Status** : Accepté  
**Affects** : Backend data layer

### Decision

Implémenter le **Repository Pattern** pour l'accès aux données.

### Justification

**Bénéfices** :
1. **Abstraction** : Service ne connaît pas Eloquent
2. **Testabilité** : Mock Repository facilement
3. **Réutilisabilité** : Repository utilisé par plusieurs Services
4. **Maintenabilité** : Changements DB localisés
5. **Flexibilité** : Changer de DB sans toucher à la logique

**Exemple** :
```php
// Service utilitise Repository (abstrait)
class ServiceService {
    public function __construct(private ServiceRepository $repo) {}
}

// Repository gère Eloquent
class ServiceRepository {
    public function findById($id) {
        return Service::find($id);
    }
}
```

**Alternative rejetée** : Pas de Repository (Service directement avec Models)
- ❌ Plus difficile à tester
- ❌ Couplage fort Service-Eloquent

### Conclusion

Repository Pattern = investissement pour long-terme.

---

## ADR-010 : Docker pour Development

**Date** : 2026-07-03  
**Status** : Accepté  
**Affects** : Development workflow

### Decision

Utiliser **Docker & Docker Compose** pour l'environnement local.

### Justification

**Bénéfices** :
1. **Consistency** : Dev = Staging = Production (même image)
2. **Onboarding** : Nouveau dev = `docker-compose up`
3. **Isolation** : Pas de conflits avec système
4. **Scaling** : Facile de tester multi-instance
5. **CI/CD** : Même images dans pipelines

**Alternative rejetée** : Installation locale (PHP, Node, PostgreSQL)
- ❌ Setup complexe et long
- ❌ Risques de dépendances système
- ❌ Pas de reproduction d'erreurs prod

### Conclusion

Docker = essential pour modern development.

---

## ADR-011 : GitHub Actions pour CI/CD

**Date** : 2026-07-03  
**Status** : Accepté  
**Affects** : CI/CD pipeline

### Decision

Utiliser **GitHub Actions** pour l'intégration et déploiement continu.

### Justification

**Avantages** :
- 🔗 Intégration native GitHub
- 💰 Gratuit pour public repos
- 🚀 Déploiement simple
- 📊 UI intuitive
- 🔐 Secrets management intégré

**Pipelines** :
1. **CI Pipeline** :
   - Tests backend
   - Linting backend
   - Tests frontend
   - Linting frontend
   - Build Docker

2. **CD Pipeline** :
   - Push image Docker registry
   - Deploy à production
   - Health checks

### Conclusion

GitHub Actions = choix optimal pour notre stack.

---

## ADR-012 : Versioning API

**Date** : 2026-07-03  
**Status** : Accepté (URL versioning)  
**Affects** : API design

### Decision

Utiliser **URL-based versioning** : `/api/v1/`, `/api/v2/`, etc.

### Justification

**Options** :

1. ✅ **URL-based** (CHOISI)
   - `/api/v1/services`
   - Visible dans les logs
   - Facile à proxy/cache

2. ❌ **Header-based**
   - `Accept-Version: v1`
   - Moins visible

3. ❌ **No versioning**
   - Trop simple
   - Cassure des clients

**Raison du choix** :
- Clarté et simplicité
- Facilite la migration progressive
- Meilleure expérience développeur

### Conclusion

URL versioning = meilleure approche pour cette API.

---

## ADR-013 : Soft Deletes

**Date** : 2026-07-03  
**Status** : Accepté  
**Affects** : Database design

### Decision

Utiliser **Soft Deletes** (logical deletion) plutôt que physical deletion.

### Justification

**Avantages** :
- 📊 Audit trail : voir qui a supprimé quoi
- 🔄 Undo/Restore : récupérer les données
- 📈 Analytics : inclure les deleted dans stats
- 🔐 Compliance : garder l'historique légal

**Implémentation** :
```php
Schema::table('services', function ($table) {
    $table->softDeletes(); // Ajoute deleted_at
});

// Usage
$service->delete(); // deleted_at = now
Service::find($id); // Exclude soft-deleted
Service::withTrashed()->find($id); // Include
```

### Conclusion

Soft Deletes = best practice pour données critiques.

---

## ADR-014 : UUID vs Auto-increment IDs

**Date** : 2026-07-03  
**Status** : Accepté (UUID)  
**Affects** : Database design

### Decision

Utiliser **UUID** plutôt qu'auto-increment pour les IDs primaires.

### Justification

**Avantages UUID** :
- 🔐 Sécurité : IDs non-prévisibles
- 🌍 Distribution : pas de colision multi-DB
- 📱 Mobile : sync facile entre clients
- 🚀 Scalabilité : pas de bottleneck auto-increment
- 🔄 Merging : facilite merge de données

**Implémentation** :
```php
Schema::create('services', function ($table) {
    $table->uuid('id')->primary();
    // Au lieu de $table->id()
});

// Model
use App\Shared\Traits\Uuid;
class Service extends Model {
    use Uuid;
}
```

**Alternative** : Auto-increment (ulid, nanoid)
- ⚠️ Moins portable
- ⚠️ Dépend d'une librairie

### Conclusion

UUID = meilleur choix pour scalabilité et sécurité.

---

## ADR-015 : Feature-Based Routes

**Date** : 2026-07-03  
**Status** : Accepté  
**Affects** : Frontend routing

### Decision

Organiser les routes **par feature** dans le frontend React.

### Justification

**Structure** :
```
src/routes/
├── index.tsx           # Route de base
├── publicRoutes.tsx    # Routes publiques
├── adminRoutes.tsx     # Routes admin
```

**Alternative rejetée** : Routes dans un seul fichier
- ❌ Non-scalable
- ❌ Difficile à maintenir
- ❌ Risques de conflits

### Conclusion

Feature-based routes = cohésion avec backend architecture.

---

## À Venir (ADR-016+)

Pour les futures décisions architecturales :

- [ ] ADR-016 : Caching strategy (Redis vs HTTP cache)
- [ ] ADR-017 : Authentication flow (Refresh tokens)
- [ ] ADR-018 : Error handling strategy
- [ ] ADR-019 : Logging & Monitoring
- [ ] ADR-020 : Backup & Disaster recovery

---

## Template pour Nouvelles ADRs

```markdown
## ADR-XXX : [Titre de la décision]

**Date** : [Date]  
**Status** : [Pending|Accepted|Rejected|Deprecated]  
**Affects** : [Composant affecté]

### Decision

[Résumé court de la décision]

### Justification

[Pourquoi cette décision]

[Alternatives considerées et rejetées]

### Conclusion

[Résumé et impact]
```

---

**Last Updated:** 2026-07-03  
**Maintained by:** Tech Lead CESEPD  
**Version:** 1.0.0
