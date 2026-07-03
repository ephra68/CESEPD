# Design System & UI/UX — CESEPD

> **Cabinet d'Étude en Suivi et Évaluation de Projet de Développement**
> Document de conception complet — Version 1.0

---

## Table des matières

1. [Identité visuelle & Direction artistique](#1-identité-visuelle--direction-artistique)
2. [Palette de couleurs](#2-palette-de-couleurs)
3. [Typographie](#3-typographie)
4. [Grille & Espacements](#4-grille--espacements)
5. [Design System complet](#5-design-system-complet)
6. [Page d'accueil](#6-page-daccueil)
7. [Pages internes](#7-pages-internes)
8. [Animations & Micro-interactions](#8-animations--micro-interactions)
9. [Stratégie Responsive](#9-stratégie-responsive)
10. [Stratégie SEO](#10-stratégie-seo)
11. [Stratégie d'Accessibilité](#11-stratégie-daccessibilité)
12. [Stratégie de Performance](#12-stratégie-de-performance)

---

## 1. Identité visuelle & Direction artistique

### 1.1 Concept créatif

**"L'expertise au service du développement"**

Le design du CESEPD doit incarner trois piliers fondamentaux :

| Pilier | Traduction visuelle |
|--------|---------------------|
| **Crédibilité** | Design sobre, structuré, typographie élégante, palette bleu marine |
| **Expertise** | Data visualisation, cartographie, chiffres clés, certifications |
| **Impact** | Témoignages, réalisations, partenariats internationaux |

### 1.2 Ton & voix

- **Professionnel** mais pas froid
- **Autoritaire** mais pas arrogant
- **Accessible** mais pas familier
- **International** (français/anglais)

### 1.3 Principes directeurs

1. **La sobriété** — chaque élément a une raison d'être
2. **La hiérarchie** — l'information la plus importante est la plus visible
3. **La cohérence** — un design system unique sur toutes les pages
4. **La respiration** — des espaces généreux entre chaque section
5. **La crédibilité** — des données, des chiffres, des preuves sociales

---

## 2. Palette de couleurs

### 2.1 Couleurs principales

```css
/* Bleu Marine — Confiance, Stabilité, Crédibilité */
--color-primary-50:  #eef2ff;
--color-primary-100: #e0e7ff;
--color-primary-200: #c7d2fe;
--color-primary-300: #a5b4fc;
--color-primary-400: #818cf8;
--color-primary-500: #1e3a5f;  /* Couleur principale */
--color-primary-600: #15294a;
--color-primary-700: #0f1f3a;
--color-primary-800: #0a1528;
--color-primary-900: #050d1a;

/* Vert — Développement durable, Croissance, Impact */
--color-secondary-50:  #f0fdf4;
--color-secondary-100: #dcfce7;
--color-secondary-200: #bbf7d0;
--color-secondary-300: #86efac;
--color-secondary-400: #4ade80;
--color-secondary-500: #2d6a4f;  /* Couleur secondaire */
--color-secondary-600: #1b4332;
--color-secondary-700: #14532d;
--color-secondary-800: #0f3d21;
--color-secondary-900: #082f15;
```

### 2.2 Couleurs neutres

```css
--color-neutral-50:  #fafafa;
--color-neutral-100: #f5f5f5;
--color-neutral-200: #e5e5e5;
--color-neutral-300: #d4d4d4;
--color-neutral-400: #a3a3a3;
--color-neutral-500: #737373;
--color-neutral-600: #525252;
--color-neutral-700: #404040;
--color-neutral-800: #262626;
--color-neutral-900: #171717;
```

### 2.3 Couleurs d'état

```css
--color-success: #16a34a;
--color-error:   #dc2626;
--color-warning: #f59e0b;
--color-info:    #0284c7;
```

### 2.4 Application

| Élément | Couleur |
|---------|---------|
| Arrière-plan principal | `#ffffff` |
| Arrière-plan section alternée | `#f8fafc` |
| Texte principal | `#1e293b` |
| Texte secondaire | `#64748b` |
| Liens | `--color-primary-500` |
| Accents & CTA | `--color-secondary-500` |
| Bordures légères | `#e2e8f0` |

---

## 3. Typographie

### 3.1 Choix typographique

**Titres :** `Inter` — Google Fonts
- Géométrique, lisible, très utilisé par les institutions modernes
- Excellent en affichage (display) et en lecture
- Pairs parfaitement avec une sérif pour le contraste

**Corps de texte :** `Inter` également
- Cohérence parfaite
- Performance (une seule police à charger)
- Lisibilité optimale sur écran

**Fallback :** `system-ui, -apple-system, sans-serif`

### 3.2 Hiérarchie typographique

```css
/* Desktop */
--text-h1: 3.5rem;    /* 56px — Hero title */
--text-h2: 2.5rem;    /* 40px — Section titles */
--text-h3: 1.75rem;   /* 28px — Card titles */
--text-h4: 1.25rem;   /* 20px — Subsection titles */
--text-body-lg: 1.125rem; /* 18px — Lead text */
--text-body: 1rem;     /* 16px — Body text */
--text-body-sm: 0.875rem; /* 14px — Small text */
--text-caption: 0.75rem;  /* 12px — Captions */

/* Mobile */
--text-h1-mobile: 2rem;     /* 32px */
--text-h2-mobile: 1.75rem;  /* 28px */
--text-h3-mobile: 1.375rem; /* 22px */
```

### 3.3 Poids

| Usage | Weight |
|-------|--------|
| Titres h1 | `700` (Bold) |
| Titres h2 | `700` (Bold) |
| Titres h3 | `600` (Semi-Bold) |
| Corps de texte | `400` (Regular) |
| Liens & boutons | `500` (Medium) |
| Chiffres clés | `700` (Bold) |

### 3.4 Interlignage

```css
--leading-tight: 1.15;    /* Titres */
--leading-normal: 1.5;    /* Corps */
--leading-relaxed: 1.75;  /* Textes longs */
```

---

## 4. Grille & Espacements

### 4.1 Grille responsive

```css
/* Breakpoints */
--screen-sm: 640px;
--screen-md: 768px;
--screen-lg: 1024px;
--screen-xl: 1280px;
--screen-2xl: 1536px;

/* Container max-widths */
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1200px;  /* Contenu principal */
--container-2xl: 1400px; /* Full width sections */
```

### 4.2 Espacements (spacing scale)

```css
--space-0:   0px;
--space-1:   0.25rem;  /* 4px */
--space-2:   0.5rem;   /* 8px */
--space-3:   0.75rem;  /* 12px */
--space-4:   1rem;     /* 16px */
--space-5:   1.25rem;  /* 20px */
--space-6:   1.5rem;   /* 24px */
--space-8:   2rem;     /* 32px */
--space-10:  2.5rem;   /* 40px */
--space-12:  3rem;     /* 48px */
--space-16:  4rem;     /* 64px */
--space-20:  5rem;     /* 80px */
--space-24:  6rem;     /* 96px */
--space-32:  8rem;     /* 128px */
```

### 4.3 Section spacing

| Contexte | Desktop | Mobile |
|----------|---------|--------|
| Section padding top/bottom | `--space-24` (96px) | `--space-16` (64px) |
| Entre les blocs d'une section | `--space-12` (48px) | `--space-8` (32px) |
| Entre les cartes | `--space-6` (24px) | `--space-4` (16px) |
| Padding latéral page | `--space-8` (32px) | `--space-4` (16px) |

---

## 5. Design System complet

### 5.1 Boutons

#### Bouton primaire
```css
/* Default */
background: var(--color-primary-500);
color: white;
padding: 12px 28px;
border-radius: 8px;
font-weight: 500;
font-size: 1rem;
transition: all 0.2s ease;

/* Hover */
background: var(--color-primary-600);
transform: translateY(-1px);
box-shadow: 0 4px 12px rgba(30, 58, 95, 0.3);

/* Active */
transform: translateY(0);
```

#### Bouton secondaire
```css
/* Default */
background: transparent;
border: 2px solid var(--color-primary-500);
color: var(--color-primary-500);

/* Hover */
background: var(--color-primary-500);
color: white;
```

#### Bouton vert (CTA)
```css
/* Default */
background: var(--color-secondary-500);
color: white;

/* Hover */
background: var(--color-secondary-600);
box-shadow: 0 4px 12px rgba(45, 106, 79, 0.3);
```

#### Bouton ghost
```css
/* Default */
background: transparent;
color: var(--color-primary-500);

/* Hover */
background: var(--color-primary-50);
```

### 5.2 Cartes

#### Carte standard
```css
background: white;
border-radius: 12px;
padding: 24px;
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
border: 1px solid var(--color-neutral-200);
transition: all 0.3s ease;

/* Hover */
box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08), 0 4px 10px rgba(0, 0, 0, 0.04);
transform: translateY(-4px);
```

#### Carte expertise (mise en avant)
```css
/* Même base + accent supérieur */
border-top: 4px solid var(--color-secondary-500);
```

#### Carte témoignage
```css
background: var(--color-primary-50);
border-left: 4px solid var(--color-primary-500);
border-radius: 0 12px 12px 0;
```

### 5.3 Formulaires

```css
/* Input */
border: 1.5px solid var(--color-neutral-300);
border-radius: 8px;
padding: 12px 16px;
font-size: 1rem;
transition: border-color 0.2s ease;

/* Focus */
border-color: var(--color-primary-500);
box-shadow: 0 0 0 3px rgba(30, 58, 95, 0.1);
outline: none;

/* Error */
border-color: var(--color-error);
box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);

/* Label */
font-weight: 500;
margin-bottom: 6px;
color: var(--color-neutral-800);
```

### 5.4 Badges & Tags

```css
/* Badge standard */
display: inline-flex;
align-items: center;
padding: 4px 12px;
border-radius: 9999px;
font-size: 0.75rem;
font-weight: 500;

/* Badge primary */
background: var(--color-primary-100);
color: var(--color-primary-700);

/* Badge secondary */
background: var(--color-secondary-100);
color: var(--color-secondary-700);

/* Badge outline */
background: transparent;
border: 1px solid var(--color-neutral-300);
color: var(--color-neutral-600);
```

### 5.5 Alertes

```css
/* Alerte info */
background: #eff6ff;
border: 1px solid #bfdbfe;
color: #1e40af;
border-radius: 8px;
padding: 16px;

/* Alerte succès */
background: #f0fdf4;
border: 1px solid #bbf7d0;
color: #166534;

/* Alerte erreur */
background: #fef2f2;
border: 1px solid #fecaca;
color: #991b1b;

/* Alerte warning */
background: #fffbeb;
border: 1px solid #fde68a;
color: #92400e;
```

### 5.6 Tableaux

```css
/* En-tête */
background: var(--color-primary-50);
font-weight: 600;
color: var(--color-primary-800);

/* Lignes alternées */
tr:nth-child(even) {
  background: var(--color-neutral-50);
}

/* Hover row */
tr:hover {
  background: var(--color-primary-50);
}

/* Cellules */
padding: 12px 16px;
border-bottom: 1px solid var(--color-neutral-200);
```

### 5.7 Navigation

```css
/* Header */
background: rgba(255, 255, 255, 0.95);
backdrop-filter: blur(12px);
border-bottom: 1px solid var(--color-neutral-200);
height: 72px;
position: sticky;
top: 0;
z-index: 50;

/* Nav link */
color: var(--color-neutral-700);
font-weight: 500;
padding: 8px 16px;
border-radius: 6px;
transition: all 0.2s;

/* Nav link hover */
color: var(--color-primary-500);
background: var(--color-primary-50);

/* Nav link active */
color: var(--color-primary-500);
font-weight: 600;
```

### 5.8 Footer

```css
background: var(--color-primary-900);
color: var(--color-neutral-300);
padding: 64px 0 32px;

/* Titres footer */
color: white;
font-weight: 600;
margin-bottom: 16px;

/* Liens footer */
color: var(--color-neutral-400);
transition: color 0.2s;

/* Liens footer hover */
color: white;

/* Barre du bas */
border-top: 1px solid rgba(255, 255, 255, 0.1);
padding-top: 24px;
margin-top: 48px;
```

### 5.9 Ombres

```css
--shadow-sm:   0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md:   0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.04);
--shadow-lg:   0 10px 25px rgba(0, 0, 0, 0.08), 0 4px 10px rgba(0, 0, 0, 0.04);
--shadow-xl:   0 20px 50px rgba(0, 0, 0, 0.1), 0 8px 20px rgba(0, 0, 0, 0.06);
--shadow-card: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
```

### 5.10 Rayons de bordure

```css
--radius-sm:   4px;
--radius-md:   8px;
--radius-lg:   12px;
--radius-xl:   16px;
--radius-2xl:  24px;
--radius-full: 9999px;
```

---

## 6. Page d'accueil

### 6.1 Structure complète

```
┌─────────────────────────────────────────────────┐
│  HEADER (sticky, transparent → white on scroll) │
├─────────────────────────────────────────────────┤
│  1. HERO SECTION                                │
│     - Image de fond institutionnelle            │
│     - Overlay gradient                          │
│     - Slogan principal                          │
│     - Sous-titre                                │
│     - Double CTA                                │
│     - Indicateur scroll vers le bas             │
├─────────────────────────────────────────────────┤
│  2. CHIFFRES CLÉS (compteurs animés)            │
│     4 colonnes : années, projets, consultants,  │
│     pays d'intervention                         │
├─────────────────────────────────────────────────┤
│  3. PRÉSENTATION DU CABINET                     │
│     - Titre : "Qui sommes-nous ?"               │
│     - Texte de présentation                     │
│     - Image institutionnelle                    │
│     - Lien "En savoir plus"                     │
├─────────────────────────────────────────────────┤
│  4. NOS EXPERTISES (grille 3×2)                 │
│     6 cartes d'expertise avec icône             │
│     - Suivi-évaluation                          │
│     - Études & Recherches                       │
│     - Analyse de données                        │
│     - Enquêtes numériques                       │
│     - SIG & Cartographie                        │
│     - Formation & Renforcement                  │
├─────────────────────────────────────────────────┤
│  5. POURQUOI CHOISIR CESEPD (3 colonnes)        │
│     - Expertise reconnue                        │
│     - Approche sur mesure                       │
│     - Impact mesurable                          │
├─────────────────────────────────────────────────┤
│  6. RÉALISATIONS MARQUANTES                     │
│     - Grille de projets avec images             │
│     - Filtres par catégorie                     │
│     - Lien "Voir toutes nos réalisations"       │
├─────────────────────────────────────────────────┤
│  7. CARTE DES INTERVENTIONS                     │
│     - Carte interactive (Afrique, Europe)       │
│     - Points d'impact                           │
├─────────────────────────────────────────────────┤
│  8. TÉMOIGNAGES (carousel)                      │
│     - 3 témoignages avec photo, nom, titre      │
│     - Navigation dots                           │
├─────────────────────────────────────────────────┤
│  9. PARTENAIRES (logo bar)                      │
│     - Logos en grille horizontale               │
│     - Hover : léger zoom + filtre gris → couleur│
├─────────────────────────────────────────────────┤
│  10. DERNIÈRES PUBLICATIONS (grille 3)          │
│      - Cartes avec image, date, catégorie       │
│      - Lien "Voir toutes les publications"      │
├─────────────────────────────────────────────────┤
│  11. DERNIÈRES ACTUALITÉS (grille 3)            │
│      - Cartes avec image, date, titre           │
│      - Lien "Voir toutes les actualités"        │
├─────────────────────────────────────────────────┤
│  12. CTA FINAL                                  │
│      - Fond bleu marine                         │
│      - Titre : "Prêt à collaborer ?"            │
│      - Sous-titre                               │
│      - Bouton "Contactez-nous"                  │
├─────────────────────────────────────────────────┤
│  FOOTER PREMIUM                                 │
│  - Logo + description                           │
│  - Liens rapides                                │
│  - Contact                                      │
│  - Newsletter                                   │
│  - Réseaux sociaux                              │
│  - Copyright                                    │
└─────────────────────────────────────────────────┘
```

### 6.2 Détail des sections

#### 6.2.1 Hero Section

**Objectif :** Captiver l'attention en moins de 3 secondes. Donner envie de découvrir le cabinet.

**Structure :**
- Image de fond : photo institutionnelle (bureau moderne, équipe en réunion, terrain en Afrique)
- Overlay : dégradé `var(--color-primary-900)` → transparent, opacité 60%
- Titre h1 : "L'expertise au service du développement durable"
- Sous-titre : "Cabinet de conseil en suivi-évaluation, études et recherche"
- CTA primaire : "Découvrir nos services" (bouton vert)
- CTA secondaire : "Nous contacter" (bouton outline blanc)
- Indicateur de scroll : flèche animée vers le bas

**Animations :**
- Titre : fade-in + slide-up (0.6s)
- Sous-titre : fade-in + slide-up (0.8s)
- CTA : fade-in + slide-up (1.0s)
- Image de fond : zoom lent (parallax subtil)

**UX :**
- Hauteur : 100vh (full screen)
- CTA primaire ancre vers section expertises
- CTA secondaire ancre vers page contact

#### 6.2.2 Chiffres Clés

**Objectif :** Prouver instantanément la crédibilité par des données chiffrées.

**Structure :**
- 4 colonnes sur desktop, 2×2 sur tablette, 1×4 sur mobile
- Chaque chiffre : nombre animé + label

| Chiffre | Label |
|---------|-------|
| 15+ | Années d'expérience |
| 200+ | Projets réalisés |
| 50+ | Experts consultants |
| 20+ | Pays d'intervention |

**Animation :**
- Compteur animé (0 → valeur finale, 2s, easing ease-out)
- Apparition au scroll (Intersection Observer)

#### 6.2.3 Présentation du Cabinet

**Objectif :** Humaniser le cabinet, raconter son histoire.

**Structure :**
- 2 colonnes (texte | image) sur desktop
- Titre h2 : "Qui sommes-nous ?"
- Texte : 2-3 paragraphes présentant la mission, la vision, les valeurs
- Image : photo d'équipe ou bureau
- Lien : "En savoir plus sur le CESEPD" → page À propos

#### 6.2.4 Nos Expertises

**Objectif :** Montrer l'étendue des compétences.

**Structure :**
- Grille 3×2 sur desktop, 2×3 sur tablette, 1×6 sur mobile
- Chaque carte :
  - Icône (SVG personnalisé, 48×48)
  - Titre h3
  - Description courte (1-2 phrases)
  - Lien "En savoir plus" → page service dédiée

**Expertises :**
1. **Suivi-Évaluation** — Conception de systèmes de suivi, évaluations de projets
2. **Études & Recherches** — Études de base, enquêtes, analyses approfondies
3. **Analyse de Données** — Traitement statistique, data visualisation
4. **Enquêtes Numériques** — Collecte mobile, CAPI, CAWI, CATI
5. **SIG & Cartographie** — Systèmes d'information géographique
6. **Formation & Renforcement** — Renforcement des capacités, assistance technique

**Animation :**
- Cartes : fade-in + slide-up staggered (décalage 100ms)
- Hover : élévation + icône légèrement colorée

#### 6.2.5 Pourquoi Choisir CESEPD

**Objectif :** Différencier le cabinet de ses concurrents.

**Structure :**
- 3 colonnes avec icônes
- Chaque bloc : icône + titre + description

1. **Expertise Reconnue** — "Une équipe de consultants seniors issus des meilleures institutions"
2. **Approche Sur Mesure** — "Des solutions adaptées à chaque contexte et chaque budget"
3. **Impact Mesurable** — "Des résultats concrets, documentés et vérifiables"

#### 6.2.6 Réalisations Marquantes

**Objectif :** Prouver par l'exemple.

**Structure :**
- Grille 3×2 de projets
- Chaque carte :
  - Image du projet (16:9)
  - Badge catégorie
  - Titre du projet
  - Pays + année
- Filtres : "Tous", "Suivi-Évaluation", "Études", "SIG", "Formation"
- Lien : "Voir toutes nos réalisations" → page Réalisations

**Animation :**
- Filtres : transition fluide des cartes
- Hover : overlay avec titre + bouton "Voir le projet"

#### 6.2.7 Carte des Interventions

**Objectif :** Montrer la dimension internationale.

**Structure :**
- Carte du monde (SVG ou Leaflet)
- Points d'impact avec tooltip
- Pays clés : Tchad, Cameroun, RCA, Niger, Burkina Faso, Côte d'Ivoire, Sénégal, RDC

#### 6.2.8 Témoignages

**Objectif :** Preuve sociale.

**Structure :**
- Carousel horizontal
- Chaque slide :
  - Photo de la personne (cercle, 64×64)
  - Citation
  - Nom + titre + organisation
- Dots de navigation
- Auto-play (5s) + pause au hover

#### 6.2.9 Partenaires

**Objectif :** Crédibilité institutionnelle.

**Structure :**
- Logos en grille horizontale
- Hover : filtre gris → couleur, scale(1.05)

#### 6.2.10 Dernières Publications

**Objectif :** Montrer l'expertise intellectuelle.

**Structure :**
- 3 cartes (dernières publications)
- Image + date + catégorie + titre + extrait
- Lien "Lire la suite"

#### 6.2.11 Dernières Actualités

**Objectif :** Montrer que le cabinet est actif.

**Structure :**
- 3 cartes (dernières actualités)
- Image + date + titre + extrait
- Lien "Lire l'article"

#### 6.2.12 CTA Final

**Objectif :** Convertir le visiteur en prospect.

**Structure :**
- Fond : `var(--color-primary-800)`
- Titre h2 : "Prêt à collaborer avec le CESEPD ?"
- Sous-titre : "Contactez-nous pour discuter de votre projet"
- Bouton : "Contactez-nous" (vert, large)
- Bouton secondaire : "Demander une consultation"

---

## 7. Pages internes

### 7.1 À Propos

**Objectif :** Présenter l'histoire, la mission, l'équipe.

**Structure :**
```
- Hero page (titre + image)
- Mission & Vision (2 colonnes)
- Histoire (timeline)
- Équipe dirigeante (grille de portraits)
- Valeurs (4 cartes)
- Chiffres clés
- CTA Contact
```

**Composants :**
- Timeline verticale avec points
- Cartes de portrait (photo, nom, titre, bio courte)
- Cartes de valeurs avec icône

### 7.2 Services

**Objectif :** Présenter l'offre complète.

**Structure :**
```
- Hero page
- Grille des 6 expertises (cartes cliquables)
- Pour chaque service : description détaillée
- Méthodologie (process en 4 étapes)
- CTA Demande de devis
```

### 7.3 Détail d'un Service

**Objectif :** Présenter un service en profondeur.

**Structure :**
```
- Hero avec titre + image
- Description détaillée
- Méthodologie (timeline)
- Réalisations associées (grille)
- Équipe associée
- CTA spécifique
```

### 7.4 Réalisations (Projets)

**Objectif :** Portfolio des projets.

**Structure :**
```
- Hero page
- Filtres (catégorie, pays, année)
- Grille de projets
- Pagination ou "Load more"
- CTA
```

### 7.5 Publications

**Objectif :** Bibliothèque de rapports et études.

**Structure :**
```
- Hero page
- Filtres (catégorie, année)
- Grille de publications
- Chaque carte : image, titre, date, résumé, bouton téléchargement PDF
- Pagination
```

### 7.6 Actualités

**Objectif :** Blog / actualités du cabinet.

**Structure :**
```
- Hero page
- Grille d'articles
- Pagination
- Sidebar : catégories, articles récents
```

### 7.7 Équipe (Consultants)

**Objectif :** Présenter les experts.

**Structure :**
```
- Hero page
- Grille de consultants
- Chaque carte : photo, nom, titre, expertises (badges)
- Modal ou page dédiée : bio complète, CV, publications
```

### 7.8 Opportunités

**Objectif :** Recrutement / appels d'offres.

**Structure :**
```
- Hero page
- Liste des offres
- Chaque offre : titre, type, date limite, description
- Bouton "Postuler" ou "Télécharger les TDR"
```

### 7.9 Formations

**Objectif :** Catalogue de formations.

**Structure :**
```
- Hero page
- Grille de formations
- Chaque carte : titre, durée, modalité, public cible
- Page dédiée : programme, objectifs, prérequis, inscription
```

### 7.10 Contact

**Objectif :** Permettre aux visiteurs de contacter le cabinet.

**Structure :**
```
- Hero page (petit)
- Formulaire de contact (nom, email, sujet, message)
- Coordonnées (adresse, téléphone, email)
- Carte Google Maps
- Réseaux sociaux
- Formulaire de demande de consultation (nom, email, téléphone, service, message)
```

---

## 8. Animations & Micro-interactions

### 8.1 Principes

- **Discrètes** — jamais agressives ou distrayantes
- **Utiles** — guident l'attention, ne sont pas décoratives
- **Performantes** — utilisent `transform` et `opacity` uniquement
- **Respectueuses** — `prefers-reduced-motion: reduce`

### 8.2 Catalogue d'animations

| Animation | Usage | Durée | Easing |
|-----------|-------|-------|--------|
| **Fade In** | Apparition d'éléments au scroll | 0.5s | ease-out |
| **Slide Up** | Cartes, titres, sections | 0.6s | ease-out |
| **Scale In** | Images, icônes | 0.3s | ease-out |
| **Counter** | Chiffres clés | 2s | ease-out |
| **Parallax** | Hero, images de fond | — | linear |
| **Hover Elevate** | Cartes, boutons | 0.3s | ease |
| **Stagger** | Grilles (décalage 100ms) | 0.5s | ease-out |
| **Smooth Scroll** | Ancres internes | 0.8s | ease-in-out |

### 8.3 Implémentation (Framer Motion)

```typescript
// Variant standard pour apparition au scroll
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

// Stagger pour les grilles
const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 }
  }
};
```

### 8.4 Micro-interactions

- **Boutons** : scale(0.98) au clic
- **Liens** : underline animation au hover
- **Cartes** : élévation + shadow au hover
- **Images** : zoom subtil (scale 1.05) au hover
- **Navigation** : indicateur de page active
- **Formulaires** : focus avec glow, validation en temps réel
- **Toasts** : slide-in depuis le haut

---

## 9. Stratégie Responsive

### 9.1 Mobile First

Tous les composants sont conçus d'abord pour mobile, puis enrichis pour les écrans plus larges.

### 9.2 Breakpoints

| Breakpoint | Nom | Cible |
|------------|-----|-------|
| 0–639px | Mobile | Smartphones |
| 640–1023px | Tablette | iPad, Galaxy Tab |
| 1024–1279px | Laptop | Écrans 13"–14" |
| 1280px+ | Desktop | Écrans 15"+ |

### 9.3 Adaptations clés

#### Navigation
- **Desktop** : menu horizontal complet
- **Tablette** : menu horizontal + hamburger pour les liens secondaires
- **Mobile** : hamburger menu avec overlay full screen

#### Grilles
- **Desktop** : 3–4 colonnes
- **Tablette** : 2 colonnes
- **Mobile** : 1 colonne

#### Hero
- **Desktop** : 100vh, texte à gauche, image à droite
- **Mobile** : 80vh, texte centré, image en fond

#### Chiffres clés
- **Desktop** : 4 colonnes
- **Tablette** : 2×2
- **Mobile** : 1×4 (stack vertical)

#### Images
- **Desktop** : taille originale
- **Mobile** : full width, hauteur adaptative

#### Typographie
- **Desktop** : h1 = 56px
- **Mobile** : h1 = 32px

#### Espacements
- **Desktop** : padding section = 96px
- **Mobile** : padding section = 64px

---

## 10. Stratégie SEO

### 10.1 Technique

- **Balises title** : uniques par page, format "Titre | CESEPD"
- **Meta descriptions** : 150–160 caractères, uniques
- **Balises OG** : Open Graph complètes (title, description, image, url)
- **Balises Twitter Card** : summary_large_image
- **Heading hierarchy** : un seul h1 par page, hiérarchie logique h1→h2→h3
- **URLs** : propres, en français, avec tirets (ex: `/nos-services`)
- **Sitemap XML** : généré dynamiquement
- **Robots.txt** : configuré
- **Schema.org** : JSON-LD pour Organisation, Service, Article, Person, FAQ
- **Canonical URLs** : pour éviter le duplicate content
- **Breadcrumbs** : fil d'Ariane sur toutes les pages internes

### 10.2 Contenu

- **Mots-clés principaux** : suivi-évaluation, cabinet conseil, études développement, Tchad, Afrique
- **Mots-clés secondaires** : SIG, enquêtes, formation, renforcement capacités
- **Internal linking** : maillage interne entre pages services, réalisations, équipe
- **Alt texts** : toutes les images avec description pertinente
- **Anchor texts** : descriptifs, pas de "cliquez ici"

### 10.3 Core Web Vitals

- **LCP** (Largest Contentful Paint) : < 2.5s
  - Images optimisées, préchargement du hero
- **FID** (First Input Delay) : < 100ms
  - Code splitting, lazy loading des scripts
- **CLS** (Cumulative Layout Shift) : < 0.1
  - Dimensions explicites pour images, polices préchargées

---

## 11. Stratégie d'Accessibilité

### 11.1 Standards

Respect des critères **WCAG 2.1 AA** (minimum) et viser **AAA** pour le contraste.

### 11.2 Checklist

- [ ] **Contraste** : ratio minimum 4.5:1 pour le texte normal, 3:1 pour le grand texte
- [ ] **Navigation clavier** : tous les éléments interactifs accessibles au clavier (Tab, Enter, Escape)
- [ ] **Focus visible** : outline 2px solid sur tous les éléments focusables
- [ ] **ARIA labels** : pour les icônes, boutons sans texte, navigation
- [ ] **Landmarks** : `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- [ ] **Skip to content** : lien "Aller au contenu" en premier élément focusable
- [ ] **Images** : alt text sur toutes les images
- [ ] **Formulaires** : labels associés aux inputs, messages d'erreur explicites
- [ ] **Animations** : `prefers-reduced-motion: reduce` désactive les animations
- [ ] **Titres** : structure hiérarchique logique
- [ ] **Liens** : textes descriptifs (pas de "lire la suite" seul)
- [ ] **Tableaux** : `<th>` avec scope, caption si nécessaire
- [ ] **Lecteurs d'écran** : test avec NVDA / VoiceOver

### 11.3 Implémentation

```css
/* Focus visible */
:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 12. Stratégie de Performance

### 12.1 Objectif

Score Lighthouse > 95 sur toutes les métriques.

### 12.2 Optimisations

#### Images
- **Format** : WebP (avec fallback JPEG/PNG)
- **AVIF** : pour les navigateurs compatibles
- **Lazy loading** : `loading="lazy"` sur toutes les images non-critical
- **Dimensions** : width/height explicites pour éviter le CLS
- **Responsive** : `srcset` avec différentes tailles
- **Compression** : qualité 80% pour les photos, PNG-8 pour les icônes

#### Polices
- **Préchargement** : `<link rel="preload" href="Inter.woff2" as="font" crossorigin>`
- **Subset** : latin uniquement
- **Display** : `font-display: swap` (ou `optional` pour éviter FOIT)
- **Variable font** : Inter en format variable pour réduire le poids

#### Code
- **Code splitting** : lazy loading des pages avec `React.lazy()` + `Suspense`
- **Tree shaking** : élimination du code mort par Vite
- **Minification** : Terser / esbuild en production
- **Gzip/Brotli** : compression côté serveur (Nginx)

#### Cache
- **Static assets** : Cache-Control: public, max-age=31536000, immutable
- **HTML** : Cache-Control: no-cache
- **Service Worker** : pour la mise en cache des ressources statiques

#### Réseau
- **CDN** : déploiement via Vercel / Netlify / Cloudflare Pages
- **HTTP/2** : multiplexage des requêtes
- **Preconnect** : `<link rel="preconnect" href="https://fonts.googleapis.com">`
- **Prefetch** : pages susceptibles d'être visitées

### 12.3 Métriques cibles

| Métrique | Cible |
|----------|-------|
| First Contentful Paint (FCP) | < 1.5s |
| Largest Contentful Paint (LCP) | < 2.5s |
| First Input Delay (FID) | < 100ms |
| Cumulative Layout Shift (CLS) | < 0.1 |
| Time to Interactive (TTI) | < 3.5s |
| Total Blocking Time (TBT) | < 200ms |
| Speed Index | < 3.0s |

---

## Annexes

### A. Structure des fichiers recommandée

```
frontend/src/
├── app/
│   ├── router.tsx
│   └── queryClient.ts
├── components/
│   ├── ui/           # Composants atomiques (Button, Card, Badge...)
│   ├── common/       # Composants réutilisables (Header, Footer, Hero...)
│   └── sections/     # Sections de page (ExpertiseGrid, TestimonialCarousel...)
├── features/
│   ├── home/
│   ├── about/
│   ├── services/
│   ├── projects/
│   ├── publications/
│   ├── news/
│   ├── consultants/
│   ├── trainings/
│   ├── opportunities/
│   ├── contact/
│   └── admin/
├── hooks/            # Custom hooks
├── lib/              # Utilitaires
├── styles/           # Styles globaux, design tokens
├── types/            # TypeScript types
└── assets/           # Images, icônes, polices
```

### B. Composants UI à créer

| Composant | Statut |
|-----------|--------|
| Button | À créer |
| Card | À créer |
| Badge | À créer |
| Input | À créer |
| Textarea | À créer |
| Select | À créer |
| Alert | À créer |
| Modal | À créer |
| Toast | À créer |
| Table | À créer |
| Tabs | À créer |
| Accordion | À créer |
| Carousel | À créer |
| Breadcrumb | À créer |
| Pagination | À créer |
| Skeleton | À créer |
| Spinner | À créer |
| Avatar | À créer |
| Icon | À créer |
| Section | À créer |
| Container | À créer |
| Grid | À créer |

### C. Checklist de lancement

- [ ] Lighthouse > 95 sur mobile et desktop
- [ ] WCAG 2.1 AA validé
- [ ] Testé sur Chrome, Firefox, Safari, Edge
- [ ] Testé sur iOS Safari et Android Chrome
- [ ] Sitemap XML généré et soumis à Google
- [ ] Google Analytics / Plausible configuré
- [ ] Meta tags OG et Twitter Card vérifiés
- [ ] 404 page personnalisée
- [ ] Redirections 301 configurées
- [ ] HTTPS activé
- [ ] Certificat SSL valide
- [ ] Backup automatisé

---

> **Document créé le 3 juillet 2026**
> **Dernière mise à jour : 3 juillet 2026**
> **Version : 1.0**