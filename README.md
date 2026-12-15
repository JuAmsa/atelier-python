# Atelier Python

Une petite app pour écrire et lancer du Python sur ton téléphone ou ton ordinateur, avec :

- un éditeur de code avec coloration (couleurs VS Code) et indentation automatique ;
- une console interactive, où tu tapes tes réponses aux `input()` ;
- un mode sombre et un mode clair ;
- un bouton **Enregistrer** (ou Ctrl + S) : ton code est retrouvé au rechargement de la page ;
- deux boutons pour copier le code seul, ou le code avec son résultat ;
- un fonctionnement hors ligne une fois l'app ouverte une première fois.

Python tourne directement dans le navigateur grâce à [Brython](https://brython.info).

## Mettre l'app en ligne avec GitHub Pages

1. Crée un compte gratuit sur [github.com](https://github.com) si tu n'en as pas.
2. En haut à droite, clique sur **+** puis **New repository**.
   - Nom : `atelier-python`
   - Visibilité : **Public** (obligatoire pour GitHub Pages avec un compte gratuit)
   - Clique sur **Create repository**.
3. Sur la page du dépôt vide, clique sur le lien **uploading an existing file**.
4. Décompresse l'archive sur ton ordinateur, ouvre le dossier `atelier-python`, sélectionne **tout son contenu** (`index.html`, `sw.js`, `manifest.webmanifest`, `README.md` et les dossiers `lib` et `icons`) et fais-le glisser dans la page GitHub.
5. Attends la fin de l'envoi, puis clique sur **Commit changes**.
6. Va dans **Settings**, puis **Pages** dans le menu de gauche.
   - Source : **Deploy from a branch**
   - Branch : **main** et **/ (root)**, puis **Save**.
7. Attends 1 à 2 minutes et recharge la page des réglages : l'adresse de ton app s'affiche, du type
   `https://TON-PSEUDO.github.io/atelier-python/`

## L'installer sur ton téléphone

- **iPhone (Safari)** : ouvre l'adresse, touche le bouton **Partager**, puis **Sur l'écran d'accueil**.
- **Android (Chrome)** : ouvre l'adresse, touche le menu **⋮**, puis **Installer l'application** (ou **Ajouter à l'écran d'accueil**).

L'app s'ouvre alors en plein écran, avec son icône, comme une vraie app.

## La mémoire

Le bouton **Enregistrer** garde ton code **dans l'appareil** (le stockage du navigateur). Tu le retrouves à chaque ouverture sur ce même appareil. Un point jaune sur le bouton et `main.py •` indiquent des changements pas encore enregistrés. Si tu essaies de fermer la page avec des changements non enregistrés, le navigateur te prévient.

Le code n'est pas partagé entre ton téléphone et ton ordinateur : chaque appareil garde le sien.

## Mettre à jour l'app plus tard

1. Dans le dépôt GitHub, ouvre le fichier à remplacer, ou utilise **Add file › Upload files** pour envoyer la nouvelle version.
2. Ouvre `sw.js` et change `atelier-v1` en `atelier-v2` (puis `v3`, etc. à chaque mise à jour) : c'est ce qui force les téléphones à télécharger la nouvelle version.
3. Sur le téléphone, ferme et rouvre l'app (deux fois si besoin).
