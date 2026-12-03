import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

// Cette liste est la configuration ESLint. Elle ressemble à un tableau d'options
// en Python/C : chaque objet décrit les règles appliquées à certains fichiers.
export default defineConfig([
  // dist contient le résultat généré du build ; on ne vérifie pas ce code compilé.
  globalIgnores(['dist']),
  {
    // Appliquer ces règles aux fichiers JavaScript et JSX (JavaScript avec balises UI).
    files: ['**/*.{js,jsx}'],
    extends: [
      // Règles JavaScript standard, bonnes pratiques de Hooks React et règles Vite/HMR.
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      // Indiquer que le code s'exécute dans un navigateur (document, console, etc.).
      globals: globals.browser,
      // Autoriser la syntaxe JSX dans les fichiers .jsx.
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
