# Guide GitHub — GRIMOIRE

## Application publiée

- Dépôt public : https://github.com/delevallez62-lgtm/Grimoire
- Application : https://delevallez62-lgtm.github.io/Grimoire/
- APK : onglet **Releases**, version/tag `derniere`, fichier `app-debug.apk` (APK debug). Les artefacts sont également disponibles dans chaque exécution **Actions**.

## Activer GitHub Pages

Si la publication ne démarre pas automatiquement au premier push : dans le dépôt, ouvrez **Settings → Pages**, puis définissez **Build and deployment → Source: GitHub Actions**. Le workflow `.github/workflows/deploy-pages.yml` déploie ensuite la racine du projet à chaque push sur `main`.

## Mettre à jour

Modifiez un fichier dans l’interface GitHub et validez la modification sur `main`, ou clonez le dépôt, modifiez le projet puis :

```bash
git add .
git commit -m "Décrire la modification"
git push origin main
```

Le workflow Pages met l’application web en ligne et le workflow Android construit l’APK et actualise la Release `derniere`. Les dossiers cachés `.github/workflows/` sont essentiels : ne pas les supprimer.

Les service workers utilisent un cache associé à la révision compilée, activent les nouvelles versions immédiatement et rechargent l’onglet. Seuls les fichiers d’application en cache sont supprimés; les données IndexedDB ne sont pas effacées. Gardez tout de même une sauvegarde JSON régulière via **Sauvegarde**.

## Icônes et personnalisation

Les ressources PWA/favicon sont sous `icons/` et la source des icônes natives Android est `assets/icon.png`. Modifiez ces ressources pour changer l’icône embarquée dans les prochaines publications. Le choix personnel effectué dans **Sauvegarde → Icône de l’application** est stocké dans les données locales et demeure distinct de l’icône Android native.

## Limites de l’APK

L’APK publiée est une version debug, destinée à l’installation manuelle; Android peut demander d’autoriser les installations depuis la source utilisée. Le workflow n’exige aucun secret personnalisé. Ne mettez jamais de jeton ou mot de passe dans les fichiers du dépôt.
