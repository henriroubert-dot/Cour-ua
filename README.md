# Mes cours — version 2

Application PWA personnelle, indépendante de tes autres projets.

## Données et synchronisation
- Matières, chapitres, photos, résumés et réglages sont conservés dans IndexedDB sur l'appareil.
- Aucune synchronisation, aucun compte utilisateur et aucun stockage distant.
- Export/import JSON pour sauvegarder ou transférer manuellement les données.
- Les données du navigateur peuvent être perdues si les données du site sont effacées : fais des sauvegardes régulières.

## Fonctions IA
- Le résumé est lancé uniquement après appui sur « Générer le résumé ».
- Les recherches sont lancées uniquement après appui sur « Trouver des ressources ».
- Lors d'une analyse, la photo concernée et les informations du chapitre sont envoyées au Worker Cloudflare pour traitement. Les photos ne sont pas envoyées automatiquement.
- Le Worker n'enregistre pas de bibliothèque de cours ni de synchronisation.
- Le Worker exige une clé privée configurée comme secret `API_KEY` dans Cloudflare. La même clé doit être saisie dans les paramètres de l'application.
- Cette protection limite l'accès, mais la clé saisie dans un navigateur reste accessible à une personne ayant accès à l'appareil. Ne partage pas l'URL ni la clé.

## Publier l'application
1. Crée un dépôt GitHub distinct pour « Mes cours ».
2. Téléverse tous les fichiers à la racine.
3. Dans Paramètres > Pages, active le déploiement depuis la branche principale, dossier `/ (root)`.
4. Ouvre l'adresse GitHub Pages dans Safari sur l'iPhone.
5. Partager > Sur l'écran d'accueil.

## Créer le Worker IA
1. Crée un Worker Cloudflare séparé nommé `mes-cours-ia`. Ne modifie aucun autre Worker.
2. Colle le contenu de `worker.js` dans le code du Worker.
3. Active Workers AI et associe le binding `AI`.
4. Dans les paramètres du Worker, ajoute un secret nommé `API_KEY` et donne-lui une longue clé privée que tu choisis.
5. Déploie le Worker.
6. Dans les paramètres de l'application, colle l'URL du Worker et la même clé privée.

Pour YouTube Data API, une clé `YOUTUBE_API_KEY` peut être ajoutée comme secret facultatif. Sans cette clé, l'application fournit un lien de recherche YouTube.

## Gratuité
L'application locale est gratuite. Les fonctions IA dépendent des quotas et conditions Cloudflare en vigueur, qui peuvent changer. Ne passe pas à une offre payante si un quota gratuit est atteint.
