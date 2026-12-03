import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Un fichier de configuration ressemble à un dictionnaire Python ou à une structure C :
// il rassemble les options que Vite lira pour servir et construire l'application.
export default defineConfig({
  // base est le préfixe des chemins de fichiers générés. ./ signifie « depuis le dossier
  // courant », ce qui convient quand GitHub Pages héberge le site dans un sous-dossier.
  base: "./",
  // server configure le serveur de développement, pas le serveur de production.
  server: {
    // 0.0.0.0 écoute sur toutes les interfaces réseau, pas seulement localhost.
    host: '0.0.0.0',
    // Le serveur utilise ce port. strictPort évite de choisir silencieusement le suivant
    // si 3000 est déjà occupé : Vite signale alors le conflit.
    port: 3000,
    strictPort: true,
  },
  devtools: {
    // Cette option limite les DevTools au serveur de développement.
    apply: 'serve',
  },
  // Les plugins sont des extensions exécutées par Vite : React traite le JSX et
  // le plugin Tailwind transforme les styles utilitaires importés par l'application.
  plugins: [react(), tailwindcss()],
})
