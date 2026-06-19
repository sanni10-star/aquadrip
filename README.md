# Aqua Drip — Site web e-commerce

**Projet indépendant.** Aucun lien avec le projet Rizal (`C:\Users\PC\Documents\rizal`).

Dossier du projet : `C:\Users\PC\Desktop\site web aqua drip`

Site e-commerce de produits sanitaires et salle de bains.

**690 produits** · **88 catégories** · **Prix masqués** (devis sur demande)

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## Personnalisation

Modifier `src/config/site.ts` :
- Nom du site (**Aqua Drip**)
- Logo → `src/components/layout/Header.tsx` ou `public/images/logo.png`
- Téléphone / WhatsApp / e-mail / adresse

Images d'accueil : `public/images/home/`

## Structure

- `src/app/` — Pages
- `src/components/` — Composants UI
- `src/config/site.ts` — Configuration du site
- `src/data/` — Produits et catégories
- `public/images/` — Images locales du projet
