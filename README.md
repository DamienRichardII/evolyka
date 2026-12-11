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

## Photos à remplacer

Toutes les photos sont extraites des 7 vidéos Evolyka fournies (définition basse, 352×624 px) :

- Réelles : ensemble rose (Venus Set), ensemble sauge face et dos (Beast Set), ensemble framboise (Clama Set).
- **Recolorées numériquement** à partir du set framboise : Clama noir / kaki / ivoire, JMO bleu nuit / noir, hero « ensemble noir » et bannière sombre. Ce sont des visuels de démonstration.
- **Cadrages de démonstration** : brassières, leggings, hauts, vestes, shorts, vignettes de catégories (recadrés dans les mêmes vidéos, pièces à remplacer par les vraies photos produit).
- Le hero, les cartes et les bannières gagneront à être remplacés par des photos haute définition. Il suffit d’écraser les fichiers `.webp` du même nom dans `public/images/` (ou de modifier les chemins dans `catalog.ts`).

Les fonds studio beiges des vidéos diffèrent du fond gris clair de la maquette : à uniformiser avec les vraies photos.

## Services restant à connecter

- Paiement et commande : le bouton « Commander » affiche l’état de démonstration (`paymentConfig` dans `site.ts`).
- Newsletter et formulaire de contact : validation côté client, mais aucun envoi (`newsletter.connected`, `contactConfig.connected`).
- Compte client / connexion : page `/compte` limitée aux favoris locaux.
- URL officielles Instagram et TikTok, e-mail de contact, mentions légales / CGV : à renseigner dans `site.ts`.
- Conditions commerciales (livraison, retours 14 jours), guide des tailles et prix hors sets : valeurs de démonstration à valider.
