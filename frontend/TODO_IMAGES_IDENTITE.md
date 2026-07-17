# TODO — Intégration Images, Logo & Identité Visuelle (CESEPD)

## Priorité 1 — Crédibilité
- [x] Partenaires : afficher `partner.logo` au lieu du nom texte
- [x] Témoignages : afficher `testimonial.image` (avatar) sinon fallback silhouette
- [ ] Services/[slug] : ajouter `service.image` dans le hero

## Priorité 2 — Performance & qualité
- [ ] Équipe : remplacer `<img>` brut par `next/image`
- [ ] Réalisations : remplacer `<img>` brut par `next/image`
- [ ] Lightbox : remplacer `motion.img`/`<img>` brut par `next/image` (wrapper motion si besoin)
- [ ] Publications : remplacer `<img>` brut par `next/image`
- [ ] Formations : remplacer `<img>` brut par `next/image`

## Priorité 3 — Branding
- [ ] Header/Footer : intégrer logo image + variantes si nécessaire
- [ ] Favicon/icons set + apple-touch-icon
- [ ] OpenGraph : ajouter `openGraph.images`
- [ ] Créer `opengraph-image.png` (1200x630)

## Validation finale
- [ ] Re-check Lighthouse Performance (LCP/CLS images)
- [ ] Vérifier accessibilité (`alt`, images décoratives, focus clavier sur lightbox)

