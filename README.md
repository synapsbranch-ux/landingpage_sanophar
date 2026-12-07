# Sanophar

Le site utilise l’App Router de Next.js avec un export statique. Il se lance avec Node.js 20.9 ou une version plus récente.

```sh
npm ci
npm run dev
npm run build
```

Le build génère le répertoire `out/`. Pour un hébergeur statique, utilisez `npm ci && npm run build` et publiez `out/`. Pour un hébergeur qui démarre un service Node.js, lancez `npm start` après le build. Le serveur statique utilise le port fourni par l’hébergeur.

## Contenu et recherche

- Identité, texte principal et coordonnées dans `app/brand.js`.
- Métadonnées, URL canonique, Open Graph et aperçu social dans `app/layout.js`.
- Données structurées Schema.org dans `app/site.js`.
- Définissez `SITE_ORIGIN` au domaine public définitif avant le build si l’hébergeur ne le fournit pas. Cette valeur configure l’URL canonique, le sitemap et les images de partage. Définissez `SITE_PUBLIC_INDEX=0` pour un environnement de prévisualisation.
- Les photographies sont des illustrations générées pour le site. Le visuel principal a trois formats WebP et les images sous la ligne de flottaison se chargent à la demande.

## Coordonnées documentées

- [Liste des établissements pharmaceutiques autorisés, MSPP, juillet 2025](https://www.mspp.gouv.ht/dpmmt/docs/LEPA%20JUILLET%202025.pdf#page=2). Ce document situe l’entreprise au 10, rue Mercier Laham, Delmas 60.
