# 📋 DIAGNOSTIC COMPLET — ÉTAPE 0
## Audit du site CESEPD vs Cahier des Charges

> Date : 20/07/2026 | Projet : CESEPD (Cabinet d'Étude en Suivi et Évaluation)

---

## INVENTAIRE DES PAGES EXISTANTES

### Pages Publiques (13)

| # | Route | Fichier | Existe | Rôle actuel |
|---|-------|---------|--------|-------------|
| 1 | `/` (Accueil) | `[locale]/page.tsx` | ✅ | Hero + stats + services + valeurs + témoignages + partenaires + CTA |
| 2 | `/a-propos` | `[locale]/a-propos/page.tsx` | ✅ | Mission, vision, stats, valeurs (4/6), équipe dirigeante |
| 3 | `/services` | `[locale]/services/page.tsx` | ✅ | Liste des 7 services du cabinet |
| 4 | `/services/[slug]` | `[locale]/services/[slug]/page.tsx` | ✅ | Détail générique d'un service |
| 5 | `/realisations` | `[locale]/realisations/page.tsx` | ✅ | Galerie de projets avec lightbox |
| 6 | `/equipe` | `[locale]/equipe/page.tsx` | ✅ | Liste des consultants (nom, poste, expertise, email) |
| 7 | `/publications` | `[locale]/publications/page.tsx` | ✅ | Liste des publications (type, date, titre) |
| 8 | `/formations` | `[locale]/formations/page.tsx` | ✅ | Liste des formations (titre, date, lieu, places) |
| 9 | `/opportunites` | `[locale]/opportunites/page.tsx` | ✅ | Liste des opportunités (type, titre, lieu, deadline) |
| 10 | `/temoignages` | `[locale]/temoignages/page.tsx` | ✅ | Avis clients |
| 11 | `/partenaires` | `[locale]/partenaires/page.tsx` | ✅ | Logos partenaires |
| 12 | `/contact` | `[locale]/contact/page.tsx` | ✅ | Formulaire + coordonnées |
| 13 | `/not-found` | `[locale]/not-found.tsx` | ✅ | Page 404 |

### Pages Admin (9)

| # | Route | Fichier | Existe | Rôle |
|---|-------|---------|--------|------|
| 1 | `/admin` | `admin/page.tsx` | ✅ | Login |
| 2 | `/admin/dashboard` | `admin/dashboard/page.tsx` | ✅ | Tableau de bord |
| 3 | `/admin/services` | `admin/services/page.tsx` | ✅ | CRUD services |
| 4 | `/admin/publications` | `admin/publications/page.tsx` | ✅ | CRUD publications |
| 5 | `/admin/team` | `admin/team/page.tsx` | ✅ | CRUD équipe |
| 6 | `/admin/opportunities` | `admin/opportunities/page.tsx` | ✅ | CRUD opportunités |
| 7 | `/admin/trainings` | `admin/trainings/page.tsx` | ✅ | CRUD formations |
| 8 | `/admin/testimonials` | `admin/testimonials/page.tsx` | ✅ | CRUD témoignages |
| 9 | `/admin/settings` | `admin/settings/page.tsx` | ✅ | Paramètres site |

### Composants Structurels

| Composant | Existe | Rôle |
|-----------|--------|------|
| `Header` (header.tsx) | ✅ | Navigation principale |
| `Footer` (footer.tsx) | ✅ | Pied de page avec liens et coordonnées |
| `HeroBackground` | ✅ | Hero animé pour accueil |
| `LanguageSwitcher` | ✅ | Sélecteur de langue |
| `SearchDialog` | ✅ | Barre de recherche interne |
| `PageHero` | ✅ | Hero standard pour pages internes |
| `SectionWrapper` | ✅ | Wrapper de section réutilisable |
| `Logo` | ✅ | Logo du cabinet |
| `MainLayout` | ✅ | Layout principal |

---

## ANALYSE PAGE PAR PAGE

### 1. ACCUEIL (`/`)

| Critère | Statut | Problème |
|---------|--------|----------|
| Slogan "Mesurer aujourd'hui, améliorer demain." | ⚠️ PARTIEL | Utilisé via `SITE_CONFIG.slogan` mais formaté en `<p>` au lieu d'être mis en évidence |
| Image principale | ❌ MANQUANT | Pas d'image de fond autre que le motif décoratif `HeroBackground` |
| Bouton "Nos services" | ✅ OK | Présent |
| Bouton "Nous contacter" | ✅ OK | Présent |
| Chiffres clés (4 indicateurs) | ⚠️ PARTIEL | Les libellés ne sont pas exactement "projets accompagnés, consultants, formations réalisées, années d'expérience" mais "Années d'expérience, Projets réalisés, Experts consultants, Pays d'intervention" |
| Section "Pourquoi choisir CESEPD" | ⚠️ PARTIEL | 3 items seulement, pourrait être enrichi |
| Section valeurs | ✅ OK | Reprend VALUES de constants.ts |

### 2. À PROPOS (`/a-propos`)

| Critère | Statut | Problème |
|---------|--------|----------|
| Historique | ❌ MANQUANT | Aucune section historique du cabinet |
| Mission | ✅ OK | Présente |
| Vision | ✅ OK | Présente |
| Valeurs (6 requises) | ⚠️ PARTIEL | Seulement 4 affichées (Intégrité, Excellence, Innovation, Professionnalisme, Transparence, Redevabilité) → page en montre 6 dont 2 en doublon d'icônes |
| Stats | ✅ OK | Reprend les 4 mêmes qu'à l'accueil |
| Équipe dirigeante | ✅ OK | Aperçu des 4 premiers membres |

### 3. SERVICES (`/services`)

| Critère | Statut | Problème |
|---------|--------|----------|
| Liste des 7 services | ✅ OK | Tous présents |
| Description par service | ⚠️ PARTIEL | Les descriptions sont génériques vs détaillées |
| Lien vers détails | ⚠️ BUG | Les liens utilisent `/services/${service.slug}` au lieu de `/${locale}/services/${service.slug}` → casse l'i18n |

### 4. SERVICE DÉTAIL (`/services/[slug]`)

| Critère | Statut | Problème |
|---------|--------|----------|
| Contenu détaillé | ❌ INSUFFISANT | Texte générique "Notre service de X vous accompagne..." identique pour tous |
| Méthodologie | ❌ MANQUANT | Pas de sous-section méthodologie |
| Outils utilisés | ❌ MANQUANT | Pas de liste d'outils spécifiques |
| Cas d'usage | ❌ MANQUANT | Pas d'exemples concrets |
| CTA contact | ✅ OK | Bouton présent |

### 5. RÉALISATIONS (`/realisations`)

| Critère | Statut | Problème |
|---------|--------|----------|
| Galerie projets | ✅ OK | Présente avec lightbox |
| Filtres (catégorie/statut) | ❌ MANQUANT | Aucun filtre |
| Téléchargement documents | ❌ MANQUANT | Pas de lien vers documents associés |

### 6. ÉQUIPE (`/equipe`)

| Critère | Statut | Problème |
|---------|--------|----------|
| Photo, nom, fonction | ✅ OK | Présents |
| Expertise | ✅ OK | Présente |
| CV téléchargeable | ❌ MANQUANT | Pas de lien de téléchargement (pourtant prévu dans le type Consultant) |
| LinkedIn | ❌ MANQUANT | Pas de lien LinkedIn individuel |
| Email | ✅ OK | Mailto présent |

### 7. PUBLICATIONS (`/publications`)

| Critère | Statut | Problème |
|---------|--------|----------|
| Liste publications | ✅ OK | Type, date, titre |
| Téléchargement PDF | ❌ MANQUANT | `file_path` existe dans le type mais pas d'UI pour le téléchargement |
| Filtres par type | ❌ MANQUANT | Aucun filtre |
| Catégorisation | ❌ MANQUANT | Pas de catégories |

### 8. FORMATIONS (`/formations`)

| Critère | Statut | Problème |
|---------|--------|----------|
| Liste formations | ✅ OK | Titre, description, date, lieu, places |
| Calendrier | ❌ MANQUANT | Pas de vue calendrier |
| Catalogue | ❌ MANQUANT | Pas de catalogue téléchargeable |
| Inscription en ligne | ❌ MANQUANT | Pas de formulaire d'inscription |
| Paiement | ⏸️ REPORTÉ | Prévu plus tard |

### 9. OPPORTUNITÉS (`/opportunites`)

| Critère | Statut | Problème |
|---------|--------|----------|
| Liste opportunités | ✅ OK | Type, titre, lieu, deadline |
| Détail offre | ❌ MANQUANT | Pas de page détail par opportunité |
| Candidature en ligne | ❌ MANQUANT | Pas de formulaire de candidature |
| Upload CV | ❌ MANQUANT | Pas d'upload possible |

### 10. TÉMOIGNAGES (`/temoignages`)

| Critère | Statut | Problème |
|---------|--------|----------|
| Témoignages | ✅ OK | Nom, position, organisation, contenu |
| Design | ✅ OK | Cartes élégantes |

### 11. PARTENAIRES (`/partenaires`)

| Critère | Statut | Problème |
|---------|--------|----------|
| Logos partenaires | ✅ OK | Affichés avec effet de gris |
| Lien vers site partenaire | ❌ MANQUANT | `website` existe dans le type mais pas cliquable |
| Description partenaire | ❌ MANQUANT | `description` existe dans le type mais pas affichée |

### 12. CONTACT (`/contact`)

| Critère | Statut | Problème |
|---------|--------|----------|
| Formulaire de contact | ✅ OK | Nom, email, téléphone, service, sujet, message |
| Adresse | ✅ OK | Depuis SITE_CONFIG |
| Téléphone | ✅ OK | Depuis SITE_CONFIG |
| Email | ✅ OK | Depuis SITE_CONFIG |
| WhatsApp | ❌ MANQUANT | `whatsapp` existe dans SITE_CONFIG mais pas affiché |
| Google Maps | ❌ MANQUANT | Pas d'intégration carte |
| Réseaux sociaux | ❌ MANQUANT | Pas de liens sociaux dans la page contact |
| Heures d'ouverture | ✅ OK | Lun-Ven 8h-17h |

### 13. NAVIGATION HEADER

| Critère | Statut | Problème |
|---------|--------|----------|
| Desktop : 6 liens | ⚠️ INCOMPLET | Accueil, À propos, Services, Réalisations, Équipe, Publications |
| Mobile : 10 liens | ⚠️ INCOMPLET | Manque Partenaires |
| Partenaires | ❠ ABSENT | Pas dans le menu du tout ! |
| Témoignages | ⚠️ MOBILE ONLY | Pas accessible depuis le desktop |
| Formations | ⚠️ MOBILE ONLY | Pas accessible depuis le desktop |
| Opportunités | ⚠️ MOBILE ONLY | Pas accessible depuis le desktop |

**Problème majeur** : Incohérence totale entre menu mobile et desktop. L'utilisateur desktop ne voit pas 5 pages importantes.

### 14. FOOTER

| Critère | Statut | Problème |
|---------|--------|----------|
| Liens rapides (6) | ⚠️ INCOMPLET | Accueil, À propos, Services, Réalisations, Équipe. Manque : Formations, Opportunités, Publications, Témoignages, Partenaires, Contact |
| Services (6) | ⚠️ PARTIEL | Seulement 6/7 affichés (manque Enquêtes ?) |
| Coordonnées | ✅ OK | Adresse, téléphone, email |
| Réseaux sociaux | ⚠️ PARTIEL | LinkedIn, Facebook, YouTube. Manque : X (Twitter) |

### 15. CHARTE GRAPHIQUE

| Critère | Statut | Problème |
|---------|--------|----------|
| Bleu marine (#1e3a5f) | ✅ OK | Utilisé comme `--primary` |
| Vert (#1f8a4c) | ✅ OK | Utilisé comme `--cesepd-green` |
| Blanc | ✅ OK | Utilisé |
| Gris clair | ✅ OK | Utilisé comme `--secondary` |
| Cohérence typographique | ✅ OK | Inter + Geist Mono |
| Responsive | ✅ OK | Classes responsive présentes |

### 16. SEO

| Critère | Statut | Problème |
|---------|--------|----------|
| Meta title global | ✅ OK | SITE_CONFIG.name |
| Meta description globale | ✅ OK | SITE_CONFIG.description |
| Meta title par page | ❌ MANQUANT | Aucune page n'a de `metadata` export spécifique |
| Meta description par page | ❌ MANQUANT | Même constat |
| Keywords | ⚠️ PARTIEL | Présents dans layout.tsx mais pas de mots-clés comme "cabinet suivi-évaluation Tchad", "Monitoring and Evaluation Chad", "consultant M&E" |
| Open Graph | ✅ OK | Configuré dans layout.tsx |
| Sitemap | ✅ OK | Routes + locales bien générés |
| Robots.txt | ✅ OK | Indexation autorisée |
| Json-LD | ✅ OK | Présent |

### 17. CONSTANTES & VALEURS

| Élément | Statut | Problème |
|---------|--------|----------|
| `SITE_CONFIG.stats` | ✅ OK | 4 stats |
| `VALUES` | ⚠️ INCOMPLET | Seulement 4 valeurs (Intégrité, Excellence, Innovation, Transparence). **Manque Professionnalisme et Redevabilité** (pourtant demandés dans le cahier des charges) |
| `SERVICES_LIST` | ✅ OK | 7 services |
| `NAV_LINKS` | ⚠️ INCOMPLET | 10 liens, manque Partenaires |

### 18. DONNÉES & BACKEND

| Critère | Statut | Problème |
|---------|--------|----------|
| Hooks API créés | ✅ OK | 13 hooks (useServices, useTeam, etc.) |
| Pages connectées aux hooks | ❌ NON | Toutes les pages utilisent encore les données statiques de `constants.ts` et `mock-data.ts` au lieu des hooks API |
| Backend Laravel | ⚠️ STRUCTURE | Dossiers créés mais code à implémenter |
| Authentification Sanctum | ⚠️ PARTIEL | Structure prête, pas encore testée |

---

## TABLEAU RÉCAPITULATIF : Actions par Page

| Page | Statut | Action |
|------|--------|--------|
| **Accueil** | ⚠️ MODIFIER | Ajouter image principale, corriger slogan, harmoniser chiffres clés |
| **À propos** | ⚠️ MODIFIER | Ajouter historique, corriger les 6 valeurs complètes |
| **Services (liste)** | ⚠️ MODIFIER | Corriger bug i18n sur les liens |
| **Services (détail)** | ⚠️ MODIFIER | Contenu spécifique par service (méthodologie, outils, cas d'usage) |
| **Réalisations** | ⚠️ MODIFIER | Ajouter filtres, téléchargement documents |
| **Équipe** | ⚠️ MODIFIER | Ajouter CV téléchargeable, LinkedIn |
| **Publications** | ⚠️ MODIFIER | Ajouter téléchargement PDF, filtres |
| **Formations** | ⚠️ MODIFIER | Ajouter calendrier, catalogue, formulaire d'inscription |
| **Opportunités** | ⚠️ MODIFIER | Ajouter page détail, formulaire candidature, upload CV |
| **Témoignages** | ✅ CONSERVER | Structure OK |
| **Partenaires** | ✅ CONSERVER | Structure OK (ajouter liens cliquables) |
| **Contact** | ⚠️ MODIFIER | Ajouter WhatsApp, Google Maps, réseaux sociaux |
| **Navigation Header** | ⚠️ MODIFIER | Harmoniser desktop/mobile, ajouter Partenaires, Témoignages |
| **Footer** | ⚠️ MODIFIER | Ajouter liens manquants, réseaux sociaux complets |
| **Sitemap** | ✅ CONSERVER | Mettre à jour si nouvelles pages créées |
| **Valeurs (constants.ts)** | ⚠️ MODIFIER | Ajouter Professionnalisme et Redevabilité |

| Action | Nombre | Pages concernées |
|--------|--------|-----------------|
| ✅ **À conserver** | 2 | Témoignages, Partenaires |
| ⚠️ **À modifier** | 14 | Accueil, À propos, Services (×2), Réalisations, Équipe, Publications, Formations, Opportunités, Contact, Header, Footer, constants.ts, sitemap |
| ❌ **À supprimer** | 0 | Aucune |
| ➕ **À créer** | 0 | Toutes les pages du cahier des charges existent déjà |

**Note :** Aucune page à supprimer, mais toutes nécessitent des modifications de contenu, de structure ou de connexion API pour être conformes au cahier des charges.

---

## PROBLÈMES TRANSVERSAUX (toutes pages)

1. **Connexion API** : Toutes les pages utilisent des données statiques au lieu des hooks API
2. **Localisation des liens** : Plusieurs pages utilisent des routes sans le préfixe `/${locale}` (services/[slug].tsx notamment)
3. **Meta SEO par page** : Aucune page n'a de meta title/description spécifique
4. **Navigation Desktop vs Mobile** : Incohérence totale
5. **Valeurs incomplètes** : 4/6 dans constants.ts
6. **CV et téléchargements** : Types prévus mais UI non implémentée

---

## POINTS À VALIDER AVEC VOUS

- [ ] Chiffres clés : libellés exacts souhaités ? "Projets accompagnés" vs "Projets réalisés"
- [ ] "Formations réalisées" doit-il remplacer "Pays d'intervention" dans les stats ?
- [ ] Témoignages : Avez-vous de vrais témoignages à intégrer ou on garde les placeholders ?
- [ ] Partenaires : Logos réels disponibles ?
- [ ] WhatsApp : Numéro réel à afficher ?
- [ ] CV des consultants : Sont-ils prêts à être mis en ligne ?
- [ ] Équipe : Photos réelles disponibles ?
- [ ] Instagram / X (Twitter) : Faut-il ajouter ces réseaux ?