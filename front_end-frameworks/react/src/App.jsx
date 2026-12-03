import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Features from './components/Features.jsx'
import Insights from './components/Insights.jsx'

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
      <Hero />
      <About />
      <Features />
      <Insights />
    </div>
  )
}

export default App
