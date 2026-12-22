# Hyperdoc de Ghizlane Touahri

Site statique (HTML, CSS, un peu de JavaScript). Il n'y a rien à installer : ouvrez `index.html` dans un navigateur pour le voir.

## Ajouter les vidéos

Ouvrez `assets/config.js` et collez les liens entre les guillemets :

- `intro` : la vidéo d'une minute qui présente l'hyperdoc (page d'accueil ; sa section reste cachée tant que le lien est vide)
- `resume` : la vidéo CV d'une minute
- `pitch` : le pitch de trois minutes maximum

Un lien YouTube (vidéo « non répertoriée » ou publique), un lien Google Drive (partagé avec « Tous les utilisateurs disposant du lien ») ou un fichier placé dans `videos/`, par exemple `videos/intro.mp4`, fonctionnent. Sur GitHub, un fichier envoyé depuis le navigateur ne doit pas dépasser 25 Mo.

## Mettre le site sur GitHub

1. Sur https://github.com/new, créez un dépôt nommé `hyperdoc`.
2. Cliquez sur « uploading an existing file ».
3. Glissez tout le contenu de ce dossier (`index.html` doit être à la racine), puis cliquez sur « Commit changes ».

## Déployer sur Vercel

1. Sur https://vercel.com/new, connectez-vous avec GitHub.
2. Importez le dépôt `hyperdoc`.
3. Laissez « Framework Preset » sur « Other », sans commande de build, puis cliquez sur « Deploy ».

Chaque modification envoyée sur GitHub met ensuite le site à jour.

## Modifier le CV ou la lettre

Les sources sont `documents/cv.html` et `documents/cover-letter.html`. Après une modification, ouvrez le fichier dans Chrome, imprimez en PDF (A4, sans marges ni en-têtes) et remplacez le PDF du même dossier. Remplacez aussi l'image correspondante dans `assets/` (`cv.webp` ou `cover-letter.webp`).
