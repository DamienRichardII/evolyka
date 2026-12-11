# EVOLYKA — boutique en ligne (frontend)

Boutique de sportswear pour femmes : Next.js (App Router), React, TypeScript strict, Tailwind CSS v4, thèmes clair/nuit par variables CSS. Catalogue et panier fonctionnent localement, sans clé API.

## Lancer le projet

```bash
npm install
npm run dev          # développement : http://localhost:3000
npm run typecheck    # contrôle TypeScript
npm run lint         # ESLint
npm run build        # build de production
npm start            # sert le build de production
```

Le site est à la racine du dossier. Le fichier source du logo reste dans `assets/logo.jpeg`.

## Organisation

- `src/data/catalog.ts` : catalogue typé (produits, catégories, coloris, tailles, prix, chemins d’images). À remplacer par les données de la future plateforme e-commerce, sans toucher aux composants.
- `src/data/site.ts` : tous les textes à valider par la marque (réassurance, bannières, newsletter, guide des tailles, À propos), URL Instagram/TikTok, e-mail de contact, états des services.
- `src/components/` : composants (`home/` pour l’accueil, `shop/` pour catalogue, fiche produit, panier, recherche).
- `src/app/` : pages (`/`, `/collection`, `/produit/[slug]`, `/a-propos`, `/contact`, `/compte`).
- `public/brand/` : logo recadré, fond transparent (`logo-vertical.png`, `monogram.png`, `wordmark.png`).
- `public/images/` : photos (produits, catégories, hero, bannières).

Panier, favoris et thème sont mémorisés dans le navigateur (`localStorage`). Les filtres de la collection vivent dans l’URL.

## Médias à remplacer

Aucune photo n’est livrée : les illustrations sont les 7 vidéos Evolyka fournies (`public/videos/m1.mp4` à `m7.mp4`, muettes, en boucle, lues seulement quand elles sont visibles).

- Chaque produit pointe vers une ou deux de ces vidéos (table `VIDEOS` dans `src/data/catalog.ts`). Tous les coloris d’un produit partagent donc les mêmes vidéos pour l’instant.
- Les vignettes de catégories, les bannières et la page À propos utilisent aussi ces vidéos.
- Pour mettre les médias définitifs : déposez les fichiers dans `public/` et changez les chemins dans `catalog.ts`. Le composant `Media` accepte des vidéos ; pour des photos, utilisez `next/image`.

## Services restant à connecter

- Paiement et commande : le bouton « Commander » affiche l’état de démonstration (`paymentConfig` dans `site.ts`).
- Newsletter et formulaire de contact : validation côté client, mais aucun envoi (`newsletter.connected`, `contactConfig.connected`).
- Compte client / connexion : page `/compte` limitée aux favoris locaux.
- URL officielles Instagram et TikTok, e-mail de contact, mentions légales / CGV : à renseigner dans `site.ts`.
- Conditions commerciales (livraison, retours 14 jours), guide des tailles et prix hors sets : valeurs de démonstration à valider.
