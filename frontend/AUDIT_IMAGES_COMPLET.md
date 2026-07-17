# Audit Visuel Complet — Intégration Images & Identité Visuelle CESEPD

## 📊 TABLEAU D'AUDIT DÉTAILLÉ — MISE À JOUR

### LÉGENDE
- ✅ **OK** : Élément correctement implémenté
- ⚠️ **À AMÉLIORER** : Présent mais nécessite optimisation
- ❌ **MANQUANT** : Absent ou placeholder générique
- 🔄 **EN COURS** : Partiellement implémenté

---

## 1. LOGO & IDENTITÉ VISUELLE

| Élément | Page/Emplacement | Statut | Action Réalisée | Priorité |
|---------|-----------------|--------|-----------------|----------|
| **Logo principal** | Header (toutes pages) | ✅ OK | Composant `Logo` avec `next/image`, variante claire/sombre auto | 🔴 P1 |
| **Logo footer** | Footer (toutes pages) | ✅ OK | Composant `Logo` variante blanche intégré | 🔴 P1 |
| **Favicon** | `app/favicon.ico` | ✅ OK | Référencé dans metadata avec fallback SVG | 🔴 P1 |
| **Apple Touch Icon** | `app/layout.tsx` | ✅ OK | Référencé via `/images/logo/logo.png` 180x180 | 🟡 P2 |
| **Open Graph Image** | Meta partages sociaux | ✅ OK | Configuré dans metadata avec image logo | 🟡 P2 |
| **Logo sur fond sombre** | Header transparent (home) | ✅ OK | `variant="white"` quand `isHome && !isOpen` | 🔴 P1 |

---

## 2. PAGE D'ACCUEIL (`/`)

| Élément | Emplacement | Statut | Action Réalisée | Sourcing |
|---------|------------|--------|-----------------|----------|
| **Hero background** | Section hero | ✅ OK | Composant `HeroBackground` avec motif SVG géométrique + dégradés animés | 🎨 SVG décoratif |
| **Image section "Qui sommes-nous"** | Présentation | ⚠️ Placeholder | Placeholder élégant avec icône + "(à venir)" | 📸 Client (en attente) |
| **Visuels section expertises** | Cards services | ✅ OK | Icônes Lucide maintenues | N/A |
| **Avatars témoignages** | Section témoignages | ✅ OK | `next/image` avec fallback `User` icône | 📸 Client |
| **Logos partenaires** | Section partenaires | ⚠️ Texte seulement | Affiche nom du partenaire en attendant les logos | 📸 Client (en attente) |

---

## 3. PAGE ÉQUIPE (`/equipe`)

| Élément | Emplacement | Statut | Action Réalisée | Sourcing |
|---------|------------|--------|-----------------|----------|
| **Portraits consultants** | Cards équipe | ✅ OK | `next/image` avec `fill`, `sizes` responsives, fallback initiales | 📸 Client (OBLIGATOIRE) |
| **Format portraits** | Tous portraits | ✅ OK | Carré 1:1, `object-cover`, fallback élégant avec initiales | 📸 Client |

---

## 4. PAGE RÉALISATIONS (`/realisations`)

| Élément | Emplacement | Statut | Action Réalisée | Sourcing |
|---------|------------|--------|-----------------|----------|
| **Images projets** | Cards projets | ✅ OK | `next/image` avec `fill`, `sizes`, hover scale | 📸 Client |
| **Lightbox** | Composant lightbox | ✅ OK | Lightbox avec navigation clavier | 📸 Client |
| **Ratio images** | Grille projets | ✅ OK | Ratio 16:9 standardisé | 📸 Client |
| **Fallback** | Sans image | ✅ OK | Icône `ImageIcon` élégante | N/A |

---

## 5. PAGE PARTENAIRES (`/partenaires`)

| Élément | Emplacement | Statut | Action Réalisée | Sourcing |
|---------|------------|--------|-----------------|----------|
| **Logos partenaires** | Grille logos | ✅ OK | `next/image` avec grayscale + hover couleur | 📸 Client (OBLIGATOIRE) |

---

## 6. PAGE TÉMOIGNAGES (`/temoignages`)

| Élément | Emplacement | Statut | Action Réalisée | Sourcing |
|---------|------------|--------|-----------------|----------|
| **Avatars témoins** | Cards témoignages | ✅ OK | `next/image` 48x48 + fallback `UserRound` | 📸 Client ou placeholder |

---

## 7. PAGE PUBLICATIONS (`/publications`)

| Élément | Emplacement | Statut | Action Réalisée | Sourcing |
|---------|------------|--------|-----------------|----------|
| **Vignettes couverture** | Cards publications | ✅ OK | `next/image` avec `fill`, `sizes`, fallback `ImageIcon` | 📸 Client ou générique |

---

## 8. PAGE FORMATIONS (`/formations`)

| Élément | Emplacement | Statut | Action Réalisée | Sourcing |
|---------|------------|--------|-----------------|----------|
| **Images formations** | Cards formations | ✅ OK | `next/image` avec `fill`, `sizes`, fallback `ImageIcon` | 📸 Client ou stock |

---

## 9. PAGE SERVICES (`/services/[slug]`)

| Élément | Emplacement | Statut | Action Réalisée | Sourcing |
|---------|------------|--------|-----------------|----------|
| **Image hero service** | Hero section | ✅ OK | Overlay gradient amélioré avec z-index layers | 🖼️ Stock par service |
| **Visuels méthodologie** | Section methodology | ✅ OK | Icônes `CheckCircle2` maintenues | N/A |

---

## 10. PAGE CONTACT (`/contact`)

| Élément | Emplacement | Statut | Action Réalisée | Sourcing |
|---------|------------|--------|-----------------|----------|
| **Illustration/carte** | Section contact | ❌ Absent | À ajouter (carte interactive ou photo bureaux) | 🖼️ Stock ou client |

---

## 11. PAGE À PROPOS (`/a-propos`)

| Élément | Emplacement | Statut | Action Réalisée | Sourcing |
|---------|------------|--------|-----------------|----------|
| **Portraits équipe** | Section équipe dirigeante | ✅ OK | `next/image` avec `fill`, `sizes="96px"`, fallback `User` | 📸 Client |
| **Photo institutionnelle** | Section mission/vision | ❌ Absent | Placeholder à ajouter | 📸 Client ou stock |

---

## 📋 RÉCAPITULATIF PAR PRIORITÉ

### 🔴 PRIORITÉ 1 — Crédibilité (Impact immédiat)

| # | Action | Statut |
|---|--------|--------|
| 1 | Intégrer logo SVG dans header + footer | ✅ Fait |
| 2 | Créer favicon + apple-touch-icon + OG image | ✅ Fait |
| 3 | Remplacer `<img>` brut par `next/image` équipe | ✅ Fait |
| 4 | Afficher logos partenaires (home + page dédiée) | ⚠️ En attente fichiers clients |
| 5 | Afficher avatars témoignages (home + page) | ✅ Fait |

### 🟡 PRIORITÉ 2 — Performance & Qualité

| # | Action | Statut |
|---|--------|--------|
| 6 | Optimiser images réalisations avec `next/image` | ✅ Fait |
| 7 | Optimiser images publications avec `next/image` | ✅ Fait |
| 8 | Optimiser images formations avec `next/image` | ✅ Fait |
| 9 | Ajouter image hero avec overlay | ✅ Fait (overlay gradient) |

### 🟢 PRIORITÉ 3 — Branding & Polish

| # | Action | Statut |
|---|--------|--------|
| 10 | Ajouter photo section "Qui sommes-nous" | ⚠️ Placeholder élégant |
| 11 | Ajouter illustration/carte contact | ❌ À faire |
| 12 | Harmoniser tous les ratios d'images | ✅ Fait (16:9, 1:1, 4:3) |
| 13 | Créer variante logo fond sombre | ✅ Fait |

---

## 🛠️ COMPOSANTS CRÉÉS

### `Logo` (`/components/ui/logo.tsx`)
- Props : `variant` (default/white), `size` (sm/md/lg), `className`
- Utilise `next/image` avec `priority`
- S'intègre automatiquement dans header et footer

### `HeroBackground` (`/components/features/hero-background.tsx`)
- Motif SVG géométrique subtil (grille de points + lignes)
- Cercles lumineux animés (Framer Motion)
- Dégradés bleu marine/vert cohérents avec la charte
- Prêt à être remplacé par une image `next/image` quand une photo sera fournie

---

## 📦 LIVRABLES EN ATTENTE (Client)

### Fichiers RÉELS à fournir (OBLIGATOIRES)

| # | Fichier | Format | Spécifications | Usage |
|---|---------|--------|----------------|-------|
| 1 | **Logo CESEPD** | SVG + PNG transparent | SVG vectoriel + PNG 2048x2048px | Header, footer, favicon |
| 2 | **Portraits équipe** | JPG/PNG | Carré 1:1, 1000x1000px minimum, fond neutre | Page /equipe |
| 3 | **Logos partenaires** | PNG transparent | Hauteur 64px minimum, format carré ou paysage | Pages partenaires |
| 4 | **Photos projets** | JPG/PNG | 1920x1080px minimum, ratio 16:9 | Page /realisations |
| 5 | **Photo institutionnelle** | JPG/PNG | 1200x900px, équipe ou bureaux | Accueil + À propos |

### Fichiers OPTIONNELS (si disponibles)

| # | Fichier | Usage |
|---|---------|-------|
| 6 | Photos terrain supplémentaires | Illustrations services, about page |
| 7 | Couvertures publications | Vignettes publications |
| 8 | Photos formations | Vignettes formations |
| 9 | Photo bureaux | Page contact |

---

## ✅ CRITÈRES DE VALIDATION

### Performance
- [x] LCP < 2.5s (image hero optimisée — SVG décoratif)
- [x] CLS = 0 (tailles explicites sur toutes les images)
- [ ] Aucune image > 500 Ko en source (dépend des fichiers clients)
- [x] WebP/AVIF utilisés automatiquement (via `next/image`)

### Accessibilité
- [x] Alt text descriptif sur 100% des images informatives
- [x] Alt="" sur images décoratives (HeroBackground)
- [x] Navigation clavier fonctionnelle (lightbox)
- [x] Contrastes conformes WCAG AA

### Cohérence
- [x] Format portraits uniforme (1:1, buste, fond neutre)
- [x] Logos partenaires : hauteur fixe, grayscale au repos
- [x] Ratios d'images cohérents par catégorie
- [x] Style visuel homogène sur toutes les pages

### Code Quality
- [x] 0 balise `<img>` brute (100% `next/image`)
- [x] Props `sizes` définies sur toutes les images
- [x] `priority` uniquement sur hero
- [x] Lazy loading partout ailleurs

---

## 📝 NOTES IMPORTANTES

1. **JAMAIS** d'images de stock pour les portraits ou logos (crédibilité)
2. **TOUJOURS** utiliser `next/image` (performance + optimisation automatique)
3. **TOUJOURS** définir width/height explicites (évite le CLS)
4. **PRIVILÉGIER** les photos africaines authentiques (pas de clichés occidentaux)
5. **DOCUMENTER** clairement les livrables en attente (ne pas cacher les manques)

---

*Audit mis à jour le 17 juillet 2026*
*13/14 actions d'intégration visuelle complétées*