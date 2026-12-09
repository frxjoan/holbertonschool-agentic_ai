# Agentic AI — application Vue

Cette application est la migration Vue 3 de la landing page initialement
développée avec React dans le dossier `react/`. Elle reprend son interface,
ses sections et ses interactions en adoptant les composants Single File
Components (SFC) et l'API Composition de Vue.

## Technologies

- Vue 3 et JavaScript
- Vite et `@vitejs/plugin-vue`
- Tailwind CSS 4
- Lucide Vue (`lucide-vue-next`) pour les icônes de l'interface
- Bootstrap Icons pour les icônes sociales (la feuille de style Bootstrap
  n'est pas utilisée)

## Lancer le projet en local

Depuis ce dossier :

```bash
npm install
npm run dev
```

Le serveur Vite est disponible à l'adresse `http://localhost:3000`.

## Structure de l'application

- `src/App.vue` assemble l'en-tête, les sections de la page et le pied de page.
- `src/components/ui/` contient les éléments réutilisables, comme les boutons,
  les titres et les liens sociaux.
- `src/components/cards/` regroupe les cartes de fonctionnalités, statistiques
  et témoignages.
- `src/components/layout/` contient l'en-tête, le pied de page et la navigation.
- `src/components/sections/` contient les sections Hero, About, Features,
  Insights et Contact.
- `src/main.js` charge les styles et monte l'application avec `createApp()`.

## Ce qui a changé lors de la migration

- Les composants React/JSX sont devenus des fichiers Vue `.vue` avec un bloc
  `<script setup>` et un template déclaratif.
- Les données réactives locales utilisent `ref()` et `reactive()` ; les valeurs
  calculées, comme la validité du formulaire, utilisent `computed()`.
- Les listes sont rendues avec `v-for` et une clé, et les états d'affichage avec
  des directives comme `v-if` et `:class`.
- Les champs du formulaire sont liés à l'état avec `v-model`. La validation
  HTML native est conservée.
- La navigation mobile utilise un événement de composant pour notifier le
  composant parent lorsqu'un lien est sélectionné et fermer le menu.
- Les composants réutilisables reçoivent leurs données par props ; les slots
  Vue remplacent notamment le contenu d'icône fourni aux boutons.
- Les icônes Lucide utilisent le paquet Vue `lucide-vue-next`, à la place de
  leur équivalent React.

Le formulaire de contact est une démonstration : il ne transmet pas de
message à un service externe.

Pour une comparaison détaillée des concepts React et Vue utilisés dans cette
migration, consulter [`comparison.md`](./comparison.md).

## Déploiement

Le projet est configuré pour être publié sur GitHub Pages dans le sous-chemin
`front_end-frameworks/vue`. La base relative définie dans `vite.config.js`
permet de charger les ressources depuis ce chemin.

```bash
npm run deploy
```

Cette commande construit l'application et publie le contenu de `dist/` sur la
branche `gh-pages`, dans le dossier `front_end-frameworks/vue`.
