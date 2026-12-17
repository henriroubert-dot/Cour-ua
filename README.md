# Mes cours — première version PWA

## Fonctionnalités locales
- Matières personnalisables : nom obligatoire, professeur facultatif, couleur.
- Chapitres par matière.
- Ajout de photos depuis caméra ou galerie.
- Catégories COURS / TD / EXO et filtre horizontal.
- Navigation entre photos par swipe gauche/droite.
- Modification/suppression des photos.
- Stockage local IndexedDB, mode hors connexion après premier chargement.
- Sauvegarde JSON exportable/importable.
- Thème sombre/clair.

## Limites actuelles
L'interface et l'organisation locale sont opérationnelles. L'IA et les recherches nécessitent le Worker Cloudflare ci-joint. La version actuelle analyse une page à la fois. Les ressources d'exercices sont des liens de recherche, pas une sélection automatique de PDF déjà vérifiés. Les données ne sont pas synchronisées entre appareils.

## Publier l'application
1. Crée un dépôt GitHub.
2. Ajoute tous les fichiers à la racine.
3. Dans Paramètres > Pages, active le déploiement depuis la branche principale, dossier `/ (root)`.
4. Ouvre l'adresse GitHub Pages dans Safari sur l'iPhone.
5. Partager > Sur l'écran d'accueil.

## Activer l'IA (facultatif)
1. Crée un Worker Cloudflare séparé nommé `mes-cours-ia` (ne touche pas à tes autres Workers).
2. Ajoute `worker.js` comme code du Worker.
3. Active Workers AI et associe le binding `AI`.
4. Accepte la licence du modèle Meta `@cf/meta/llama-3.2-11b-vision-instruct`.
5. Déploie le Worker et copie son URL dans Paramètres de l'application.

Pour l'API YouTube : crée une clé YouTube Data API v3 et ajoute-la comme secret `YOUTUBE_API_KEY` dans les paramètres du Worker. Sans cette clé, un lien de recherche YouTube est proposé.

## Gratuité et sécurité
L'application locale n'a pas d'abonnement. Workers AI dispose actuellement d'un quota gratuit quotidien, mais les quotas/conditions peuvent changer et ne sont pas garantis à vie. Ne passe pas à une offre payante si le quota est atteint. YouTube Data API a un quota de recherche limité. Le Worker de démonstration n'a pas encore d'authentification personnelle : son URL est publique, et CORS seul ne protège pas contre les appels externes. Ne place jamais de clé secrète dans le code client.
