# 📋 ÉTAPE 0 - Vérification ciblée de la cohérence API

## 🔍 Analyse des hooks API

### 1. Cohérence du contrat API (`ApiResponse<T>`)

| Hook | Retour typé | Accès aux données | Cohérence |
|------|-------------|-------------------|-----------|
| `useServices` | `apiClient.get<Service[]>` | `response.data` | ⚠️ **Incohérent** - devrait être `response.data.data` |
| `useService` | `apiClient.get<Service>` | `response.data` | ⚠️ **Incohérent** - devrait être `response.data.data` |
| `useStats` | `apiClient.get<Stats>` | `response.data` | ⚠️ **Incohérent** - devrait être `response.data.data` |
| `useTeam` | `apiClient.get<Consultant[]>` | `response.data` | ⚠️ **Incohérent** - devrait être `response.data.data` |
| `useTeamMember` | `apiClient.get<Consultant>` | `response.data` | ⚠️ **Incohérent** - devrait être `response.data.data` |
| `useOpportunities` | `apiClient.get<Opportunity[]>` | `response.data` | ⚠️ **Incohérent** - devrait être `response.data.data` |
| `useOpportunity` | `apiClient.get<Opportunity>` | `response.data` | ⚠️ **Incohérent** - devrait être `response.data.data` |
| `useProjects` | `apiClient.get<ApiResponse<Project>>` | `response.data` | ⚠️ **Double data** - utilise `ApiResponse` interne + `apiClient` |
| `useProject` | `apiClient.get<Project>` | `response.data` | ⚠️ **Incohérent** - devrait être `response.data.data` |
| `usePartners` | `apiClient.get<Partner[]>` | `response.data` | ⚠️ **Incohérent** - devrait être `response.data.data` |
| `useContact` | `apiClient.post<ContactMessage>` | `response.data` | ⚠️ **Incohérent** - devrait être `response.data.data` |
| `useAuth` | `apiClient.get<User>` | `response.data` | ⚠️ **Incohérent** - devrait être `response.data.data` |

### 2. Problème identifié

L'`api-client.ts` retourne déjà `ApiResponse<T>` avec la structure :
```typescript
{
  success: boolean;
  data: T;
  message: string;
  pagination?: {...};
}
```

Mais les hooks accèdent directement à `response.data` au lieu de `response.data.data`, ce qui signifie :
- **Soit** l'API backend renvoie `{ data: T }` (Laravel standard)
- **Soit** les hooks court-circuitent le wrapper

**Risque** : Si le backend change le format de réponse, les hooks planteront.

---

## 📄 Pages publiques - Statut de connexion

| Page | Hook utilisé | Données statiques | Statut |
|------|--------------|-------------------|--------|
| `/` (Accueil) | `useServices`, `useStats`, `useTestimonials`, `usePartners` | `SERVICES_LIST`, `STATS`, `TESTIMONIALS`, `PARTNERS` | ✅ **Connecté** (hooks utilisés) |
| `/services` | `useServices` | - | ✅ **Connecté** |
| `/services/[slug]` | `useService` | - | ✅ **Connecté** |
| `/equipe` | `useTeam` | - | ✅ **Connecté** |
| `/publications` | `usePublications` | - | ✅ **Connecté** |
| `/formations` | `useTrainings` | - | ✅ **Connecté** |
| `/opportunites` | `useOpportunities` | - | ✅ **Connecté** |
| `/realisations` | `useProjects` | - | ✅ **Connecté** |
| `/temoignages` | `useTestimonials` | - | ✅ **Connecté** |
| `/partenaires` | `usePartners` | - | ✅ **Connecté** |
| `/a-propos` | `useStats`, `useTeam` | - | ✅ **Connecté** |
| `/contact` | `useContact` (mutation) | `SITE_CONFIG` (coordonnées) | ✅ **Connecté** |

---

## 🔐 Pages admin - Statut CRUD

| Page Admin | Hook lecture | Mutations (create/update/delete) | Feedback utilisateur | Confirmation suppression |
|------------|--------------|--------------------------------|---------------------|------------------------|
| `/admin/dashboard` | ❌ Données en dur | ❌ | ❌ | ❌ |
| `/admin/services` | ❌ Données en dur | ❌ | ❌ | ❌ |
| `/admin/publications` | ❌ Données en dur | ❌ | ❌ | ❌ |
| `/admin/team` | ❌ Données en dur | ❌ (upload CV simulé) | ❌ | ❌ |
| `/admin/opportunities` | ❌ Données en dur | ❌ (upload candidature simulé) | ❌ | ❌ |
| `/admin/trainings` | ❌ Données en dur | ❌ | ❌ | ❌ |
| `/admin/testimonials` | ❌ Données en dur | ❌ | ❌ | ❌ |
| `/admin/settings` | ❌ Données en dur | ❌ | ❌ | ❌ |

---

## 🌍 next-intl - État

| Élément | Statut |
|---------|--------|
| Package installé | ✅ (`next-intl` dans package.json) |
| Fichiers de config | ❌ Aucun fichier `i18n.config.ts` ou `messages/` |
| Provider monté | ❌ Pas de `NextIntlClientProvider` dans `providers.tsx` |
| Pages traduites | ❌ Aucune |

---

## 📊 Tableau de cohérence API

| Ressource | Hook | Endpoint | Cohérence contrat | Pagination | Statut |
|-----------|------|----------|-------------------|------------|--------|
| Services | `useServices` | `/services` | ⚠️ `response.data` au lieu de `response.data.data` | ❌ | À corriger |
| Services (détail) | `useService` | `/services/{slug}` | ⚠️ `response.data` au lieu de `response.data.data` | ❌ | À corriger |
| Team | `useTeam` | `/team` | ⚠️ `response.data` au lieu de `response.data.data` | ❌ | À corriger |
| Team (membre) | `useTeamMember` | `/team/{id}` | ⚠️ `response.data` au lieu de `response.data.data` | ❌ | À corriger |
| Publications | `usePublications` | `/publications` | ⚠️ `response.data` au lieu de `response.data.data` | ❌ | À corriger |
| Trainings | `useTrainings` | `/trainings` | ⚠️ `response.data` au lieu de `response.data.data` | ❌ | À corriger |
| Opportunities | `useOpportunities` | `/opportunities` | ⚠️ `response.data` au lieu de `response.data.data` | ❌ | À corriger |
| Projects | `useProjects` | `/projects` | ⚠️ Double wrapper `ApiResponse` | ❌ | À corriger |
| Testimonials | `useTestimonials` | `/testimonials` | ⚠️ `response.data` au lieu de `response.data.data` | ❌ | À corriger |
| Partners | `usePartners` | `/partners` | ⚠️ `response.data` au lieu de `response.data.data` | ❌ | À corriger |
| Stats | `useStats` | `/stats` | ⚠️ `response.data` au lieu de `response.data.data` | ❌ | À corriger |
| Contact | `useContact` | `/contact` (POST) | ⚠️ `response.data` au lieu de `response.data.data` | ❌ | À corriger |
| Auth | `useAuth` | `/user`, `/login`, `/logout` | ⚠️ `response.data` au lieu de `response.data.data` | ❌ | À corriger |

---

## 🎯 Actions prioritaires

### À faire en ÉTAPE 1 (Harmoniser le contrat API)

1. **Corriger tous les hooks** pour utiliser `response.data.data` au lieu de `response.data`
2. **Supprimer le double wrapper** dans `useProjects`
3. **Ajouter une méthode utilitaire** `unwrapApiResponse<T>()` pour centraliser la logique
4. **Vérifier le format de réponse** du backend Laravel (test API réel)

### À faire en ÉTAPE 2 (Dashboard admin)

1. Créer `useAdminStats()` hook
2. Connecter le dashboard aux données réelles
3. Utiliser `charts.tsx` pour les graphiques

### À faire en ÉTAPE 3 (CRUD admin)

1. Ajouter mutations TanStack Query pour chaque ressource
2. Ajouter feedback toast
3. Ajouter confirmation suppression

### À faire en ÉTAPE 5 (next-intl)

**Question à se poser** : L'anglais est-il prioritaire maintenant ?
- Si oui → configurer next-intl
- Si non → documenter comme dette technique