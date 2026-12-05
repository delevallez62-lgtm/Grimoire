# GRIMOIRE — carnet de campagne JDR

Application française de fiches JDR, inventaires, bibliothèque SRD et récits. Les données sont conservées localement dans IndexedDB. Le site et l’APK sont reconstruits automatiquement à chaque push sur `main`.

## Application en ligne

**https://delevallez62-lgtm.github.io/Grimoire/**

La première publication nécessite parfois une activation : dans le dépôt GitHub, ouvrez **Settings → Pages**, puis choisissez **Source: GitHub Actions**. Le workflow `.github/workflows/deploy-pages.yml` publie ensuite chaque mise à jour de `main`.

## Mettre à jour le projet

Modifiez un fichier directement dans GitHub (bouton crayon puis commit sur `main`) ou clonez le dépôt et poussez vos changements :

```bash
git add .
git commit -m "Décrire la modification"
git push origin main
```

Le déploiement Pages et la compilation APK démarrent automatiquement. Les mises à jour de l’application remplacent le cache des fichiers, pas la base IndexedDB : vos données locales restent intactes. Exportez régulièrement une sauvegarde JSON depuis **Sauvegarde**.

## Récupérer l’APK

Ouvrez l’onglet **Releases** du dépôt et téléchargez `app-debug.apk` dans la version **Dernière version — APK debug** (tag `derniere`). Un artefact téléchargeable est aussi attaché à chaque exécution dans **Actions**. C’est une APK de débogage.

## Icônes

Les icônes PWA et favicon sont dans `icons/`; la source carrée est `assets/icon.png` pour la génération des icônes natives Android via le workflow. Le choix d’icône personnel dans l’application reste géré dans **Sauvegarde → Icône de l’application**, et ne modifie pas les ressources natives de l’APK.

## Lancer en local

La racine contient la version classique de l’application. Pour tester ses fonctions PWA, servez-la sur HTTP(S), par exemple `python3 -m http.server 8000`, puis ouvrez `http://localhost:8000`. Pour l’APK, le workflow utilise Capacitor et le dossier `www/`, généré automatiquement depuis la racine à chaque build (ne pas l'éditer).

Données SRD : consulter `LICENSE-ATTRIBUTION.txt` pour les attributions et licences. Version du projet : voir `version.txt`.
