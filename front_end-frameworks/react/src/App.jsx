import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import About from './components/sections/About.jsx'
import Contact from './components/sections/Contact.jsx'
import Features from './components/sections/Features.jsx'
import Hero from './components/sections/Hero.jsx'
import Insights from './components/sections/Insights.jsx'

// App est le composant principal affiché par main.jsx. Pense à une fonction Python
// qui assemble plusieurs morceaux de résultat, ici des composants d'interface.
function App() {
  // className choisit des classes CSS. Tailwind fournit des classes prêtes à l'emploi :
  // flex règle la disposition, min-h-screen demande au minimum la hauteur de l'écran.
  return (
    <div id="top" className="min-h-screen bg-slate-950 text-slate-50 antialiased">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-sm focus:text-slate-50 focus-visible:outline-2 focus-visible:outline-violet-300"
        href="#main-content"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Features />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
