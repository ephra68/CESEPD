# 🚀 Guide de Déploiement - Frontend CESEPD

## 📋 Prérequis

- Node.js 18+ installé
- npm ou pnpm
- Accès au backend Laravel
- Domaine configuré (ex: cesepd.com)

## 🔧 Configuration

### 1. Variables d'environnement

Créer un fichier `.env.production` :

```env
# API Backend
NEXT_PUBLIC_API_URL=https://api.cesepd.com

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://cesepd.com
NEXT_PUBLIC_SITE_NAME=CESEPD
NEXT_PUBLIC_SITE_DESCRIPTION=Cabinet d'Étude en Suivi et Évaluation de Projet de Développement

# Analytics (optionnel)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```

### 2. Installation des dépendances

```bash
cd /home/ephraim68/Documents/Dev'sApps/CESEPD/frontend
npm install
```

### 3. Build de production

```bash
# Build
npm run build

# Vérifier le build
npm run start
```

## 📦 Déploiement sur Vercel

### Option 1 : Via Git (Recommandé)

1. **Pousser le code sur GitHub**
```bash
git add .
git commit -m "feat: frontend CESEPD v1.0"
git push origin main
```

2. **Connecter à Vercel**
   - Aller sur [vercel.com](https://vercel.com)
   - Importer le repository GitHub
   - Configurer les variables d'environnement
   - Déployer

### Option 2 : Via CLI Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel --prod
```

## 🐳 Déploiement avec Docker

### Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci

# Build
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Disable telemetry
ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=https://api.cesepd.com
    restart: unless-stopped
    networks:
      - cesepd

networks:
  cesepd:
    external: true
```

### Commandes Docker

```bash
# Build
docker-compose build frontend

# Start
docker-compose up -d frontend

# Logs
docker-compose logs -f frontend

# Stop
docker-compose stop frontend
```

## 🔒 Configuration Nginx (Production)

### /etc/nginx/sites-available/cesepd.conf

```nginx
server {
    listen 80;
    server_name cesepd.com www.cesepd.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name cesepd.com www.cesepd.com;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/cesepd.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/cesepd.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Proxy to Next.js
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Cache static assets
    location /_next/static {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript application/json;
}
```

### Activer le site

```bash
# Créer le lien symbolique
sudo ln -s /etc/nginx/sites-available/cesepd.conf /etc/nginx/sites-enabled/

# Tester la configuration
sudo nginx -t

# Recharger Nginx
sudo systemctl reload nginx
```

## 🔐 SSL avec Let's Encrypt

```bash
# Installer Certbot
sudo apt install certbot python3-certbot-nginx

# Obtenir le certificat
sudo certbot --nginx -d cesepd.com -d www.cesepd.com

# Renouvellement automatique
sudo certbot renew --dry-run
```

## 📊 Monitoring et Logs

### Vercel Analytics

Ajouter dans `app/layout.tsx` :

```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Google Analytics

Ajouter dans `app/layout.tsx` :

```typescript
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
```

## ✅ Checklist de Déploiement

- [ ] Variables d'environnement configurées
- [ ] Build de production réussi
- [ ] Tests manuels effectués
- [ ] SSL/HTTPS configuré
- [ ] Nginx configuré (si applicable)
- [ ] Analytics installés
- [ ] SEO vérifié (sitemap, robots.txt)
- [ ] Performance testée (Lighthouse)
- [ ] Backup automatique configuré
- [ ] Monitoring activé

## 🎯 Performance

### Optimisations appliquées

- ✅ Images optimisées (next/image)
- ✅ Code splitting automatique
- ✅ Lazy loading des composants
- ✅ Cache des assets statiques
- ✅ Compression gzip/brotli
- ✅ Fonts optimisées (next/font)

### Scores cibles (Lighthouse)

- Performance : > 90
- Accessibility : > 95
- Best Practices : > 95
- SEO : > 95

## 🔄 Mise à jour en production

```bash
# Pull les dernières modifications
git pull origin main

# Installer les dépendances
npm install

# Build et déploiement
npm run build

# Redémarrer le service (si Docker)
docker-compose restart frontend
```

## 📞 Support

En cas de problème :
1. Vérifier les logs : `docker-compose logs -f frontend`
2. Vérifier les variables d'environnement
3. Vérifier la connectivité avec le backend
4. Consulter les logs Nginx : `sudo tail -f /var/log/nginx/error.log`

---

Dernière mise à jour : 15 Juillet 2026