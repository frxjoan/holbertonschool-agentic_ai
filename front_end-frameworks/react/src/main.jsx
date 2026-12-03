import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Les imports CSS jouent le rôle de chargement de modules : Tailwind fournit des
// classes utilitaires, global.css les règles communes, Bootstrap Icons sa police.
import './index.css'
import './global.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import App from './App.jsx'

// createRoot choisit la zone HTML que React contrôlera, comme choisir la destination
// d'un affichage. render(<App />) lui demande ensuite d'y afficher App.
createRoot(document.getElementById('root')).render(
  // StrictMode ajoute des vérifications pendant le développement ; il ne crée pas
  // une seconde application visible, comme un mode de diagnostic en C.
  <StrictMode>
    <App />
  </StrictMode>,
)
