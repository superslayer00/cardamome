# Cardamome — click & collect pour le Bistrot Cardamome

Application web de commande à emporter pour un restaurant fictif (le Bistrot
Cardamome). Le client choisit ses plats, envoie sa commande, et le restaurant
suit les commandes en temps réel depuis un tableau de bord protégé.

## Problème

Un petit restaurant qui veut lancer le click & collect n'a pas toujours besoin
d'une grosse plateforme de livraison. Il lui faut surtout :

- une page menu lisible sur téléphone ;
- une commande simple, sans création de compte ;
- un écran côté restaurant pour voir les commandes arriver et changer leur
  statut (en attente, en préparation, prête, récupérée).

## Fonctionnalités

- Menu du bistrot (entrées, plats, desserts, boissons) avec ajout au panier et
  gestion des quantités.
- Panier avec total calculé, formulaire nom + téléphone, envoi de la commande
  dans Firestore et message de confirmation avec numéro de commande.
- Tableau de bord `/admin` réservé au personnel : connexion email / mot de
  passe, liste des commandes en temps réel, passage au statut suivant.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- Firebase (Firestore + Authentication, offre Spark)
- Vitest pour les tests

## Ce que j'ai fait

- Page menu mobile-first à partir d'un fichier de données (`lib/menu.ts`).
- Logique du panier isolée dans `lib/cart.ts` (fonctions pures) avec tests.
- Envoi des commandes dans la collection `orders` et statuts gérés par
  `lib/orders.ts`.
- Tableau de bord protégé par Firebase Auth.
- Règles de sécurité Firestore (`firestore.rules`) : un visiteur peut seulement
  créer une commande valide ; lire et mettre à jour les commandes demande une
  connexion.

## Usage de l'IA

J'ai utilisé un assistant IA de code pour la structure du projet, du code et
les tests. J'ai vérifié chaque étape en local (lint, build, tests) et en ligne
sur la démo.

## Limites

- Restaurant et paiement fictifs : pas de paiement en ligne.
- Pas de création de compte client (réservation du nom sur l'honneur).
- Pas de notification quand la commande est prête.
- Le tableau de bord ne gère qu'un seul restaurant.

## Lancer en local

1. Créer un projet Firebase (offre Spark), activer Firestore, renseigner le
   projet dans `.firebaserc`, puis activer Authentication (email / mot de
   passe) avec `firebase deploy --only auth` et créer un utilisateur pour le
   personnel.
2. Copier `.env.example` en `.env.local` et remplir les valeurs du projet
   Firebase.
3. Déployer les règles de sécurité : `firebase deploy --only firestore:rules`.
4. Lancer l'application :

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000 pour le menu, http://localhost:3000/admin pour le
tableau de bord.

Autres commandes :

```bash
npm test       # tests du panier et des statuts
npm run lint
npm run build
```

## Démo

Lien : https://cardamome-bistrot.web.app

Le tableau de bord est sur https://cardamome-bistrot.web.app/admin. Le compte
de démonstration est fourni séparément (il n'est pas écrit dans le dépôt).

Le site est hébergé sur Firebase Hosting (export statique de Next.js, voir
`next.config.ts` et `firebase.json`). Pour redéployer :

```bash
npm run build
firebase deploy
```

## Captures

| Menu | Tableau de bord |
| --- | --- |
| ![Menu](docs/cardamome-menu.png) | ![Tableau de bord](docs/cardamome-admin.png) |

Captures prises sur la démo en ligne, en largeur ordinateur (1280 px).
