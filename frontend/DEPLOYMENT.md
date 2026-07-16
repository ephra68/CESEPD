# Guide de Déploiement - Frontend CESEPD

## 📋 Prérequis

- Node.js 18+ installé
- npm ou pnpm
- Accès au repository GitHub
- Variables d'environnement configurées

## 🚀 Déploiement sur Vercel (Recommandé)

### 1. Préparer le repository

```bash
# Assurez-vous que le code est à jour
git add .
git commit -m "feat: frontend CESEPD complet"
git push origin main
```

### 2. Connecter à Vercel

1. Aller sur [vercel.com](https://vercel.com)
2. Cliquer sur "New Project"
3. Importer le repository `CESEPD`
4. Sélectionner le dossier `frontend` comme root
5. Configurer les variables d'environnement :
   - `NEXT_PUBLIC_API_URL` : URL de l'API backend
   - `NEXT_PUBLIC_SITE_URL` : URL du site (ex: https://cesepd.com)
6. Cliquer sur "Deploy"

### 3. Configuration du domaine

1. Dans Vercel, aller dans "Settings" > "Domains"
2. Ajouter le domaine `cesepd.com` et `www.cesepd.com`
3. Configurer les DNS chez le registrar :
   ```
   Type A: @ → 76.76.21.21
   Type CNAME: www → cname.vercel-dns.com
   ```

## 🐳 Déploiement avec Docker

### 1. Build de l'image

```bash
cd frontend
docker build -t cesepd-frontend .
```

### 2. Run du conteneur

```bash
docker run -d \
  -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=http://localhost:8000/api \
  -e NEXT_PUBLIC_SITE_URL=https://cesepd.com \
  --name cesepd-frontend \
  cesepd-frontend
```

### 3. Docker Compose (avec Nginx)

```yaml
# docker-compose.yml (frontend)
version: '3.8'

services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
      - NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/conf.d:/etc/nginx/conf.d
      - ./nginx/ssl:/etc/nginx/ssl
    depends_on:
      - frontend
    restart: unless-stopped
```

## ⚙️ Variables d'Environnement

### Production (.env.production)

```env
# Backend API
NEXT_PUBLIC_API_URL=https://api.cesepd.com/api

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://cesepd.com

# Analytics (optionnel)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# reCAPTCHA (optionnel)
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your-site-key
```

## 🔍 SEO Post-Déploiement

### 1. Google Search Console

1. Aller sur [search.google.com/search-console](https://search.google.com/search-console)
2. Ajouter la propriété `cesepd.com`
3. Vérifier la propriété (via DNS ou fichier HTML)
4. Soumettre le sitemap : `https://cesepd.com/sitemap.xml`

### 2. Google Analytics

1. Créer un compte GA4
2. Ajouter le code de suivi dans `src/app/layout.tsx`
3. Configurer les objectifs de conversion

### 3. Vérifications SEO

```bash
# Tester le sitemap
curl https://cesepd.com/sitemap.xml

# Tester robots.txt
curl https://cesepd.com/robots.txt

# Tester les métadonnées
curl https://cesepd.com | grep "meta name=\"description\""
```

## ♿ Tests d'Accessibilité

### Lighthouse CI

```bash
# Installer Lighthouse CI
npm install -g @lhci/cli

# Lancer l'audit
lhci autorun
```

### Tests manuels

- [ ] Navigation au clavier (Tab, Entrée, Échap)
- [ ] Contrastes des couleurs (WCAG AA)
- [ ] Textes alternatifs sur les images
- [ ] Labels ARIA sur les formulaires
- [ ] Responsive mobile/tablette/desktop

## 📊 Performance

### Core Web Vitals Cibles

- **LCP** (Largest Contentful Paint) < 2.5s
- **FID** (First Input Delay) < 100ms
- **CLS** (Cumulative Layout Shift) < 0.1

### Optimisations appliquées

- ✅ Images optimisées avec `next/image`
- ✅ Fonts optimisées avec `next/font`
- ✅ Code splitting automatique
- ✅ Lazy loading des composants
- ✅ Cache avec TanStack Query
- ✅ ISR (Incremental Static Regeneration)

## 🔒 Sécurité

### Headers de sécurité (Nginx)

```nginx
add_header X-Frame-Options "SAMEORIGIN";
add_header X-Content-Type-Options "nosniff";
add_header X-XSS-Protection "1; mode=block";
add_header Referrer-Policy "strict-origin-when-cross-origin";
```

### HTTPS

- Certificat SSL automatique avec Let's Encrypt (via Vercel ou Nginx)
- Redirection HTTP → HTTPS
- HSTS activé

## 🔄 Mises à jour

### Workflow de déploiement

1. **Développement local**
   ```bash
   npm run dev
   ```

2. **Tests**
   ```bash
   npm run lint
   npm run type-check
   npm run build
   ```

3. **Commit et push**
   ```bash
   git add .
   git commit -m "feat: nouvelle fonctionnalité"
   git push origin main
   ```

4. **Déploiement automatique** (Vercel)
   - Le déploiement se fait automatiquement
   - Preview déployé pour chaque PR
   - Production déployé sur merge dans `main`

## 📞 Support

En cas de problème :
1. Vérifier les logs Vercel/Docker
2. Vérifier les variables d'environnement
3. Vérifier la connectivité avec le backend
4. Consulter les logs Next.js

## ✅ Checklist de Déploiement

- [ ] Variables d'environnement configurées
- [ ] Backend API accessible
- [ ] Build réussi (`npm run build`)
- [ ] Tests passés
- [ ] Domaine configuré
- [ ] SSL/HTTPS activé
- [ ] Sitemap soumis à Google
- [ ] Analytics configuré
- [ ] Lighthouse score > 90
- [ ] Tests responsive effectués