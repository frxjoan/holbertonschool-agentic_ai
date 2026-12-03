import { Sparkles } from 'lucide-react'
import Header from './components/Header.jsx'

// App est le composant principal affiché par main.jsx. Pense à une fonction Python
// qui assemble plusieurs morceaux de résultat, ici des composants d'interface.
function App() {
  // className choisit des classes CSS. Tailwind fournit des classes prêtes à l'emploi :
  // flex règle la disposition, min-h-screen demande au minimum la hauteur de l'écran.
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header est importé comme un module Python, puis utilisé comme une balise.
          Cela réutilise le composant au lieu de recopier tout son JSX ici. */}
      <Header />
      <main className="flex min-h-[calc(100vh-73px)] flex-col items-center justify-center gap-5 px-6 text-center">
      {/* h1 est le titre principal de la page, comme le titre de premier niveau d'un document. */}
      <h1 className="text-4xl font-bold">Configuration React prête</h1>
      {/* h2 est un titre de niveau inférieur, utilisé ici comme sous-titre. */}
      <h2 className="text-lg font-normal text-slate-300">
        Page temporaire avec Tailwind CSS et Lucide React
      </h2>
      <div className="flex items-center gap-4" aria-label="Icônes de test">
        {/* Sparkles est un composant importé, comparable à appeler une fonction
          provenant d'un module ; React l'affiche comme un élément d'interface. */}
        <Sparkles aria-label="Icône Lucide" className="size-10 text-cyan-300" />
        {/* En HTML, i peut porter une icône. bi-* sont des noms de classes CSS
          fournis par Bootstrap Icons et chargés dans main.jsx. */}
        <i className="bi bi-bootstrap text-4xl text-violet-300" aria-hidden="true" />
      </div>
      </main>
    </div>
  )
}

export default App
