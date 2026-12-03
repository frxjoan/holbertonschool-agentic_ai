import { Sparkles } from 'lucide-react'
import './Header.css'

// Sparkles est une icône fournie par une bibliothèque, comme importer une fonction
// depuis un module Python ou déclarer une dépendance à une bibliothèque en C.

// Un composant React ressemble à une fonction Python : il reçoit des valeurs et
// retourne un résultat. Les paramètres reçus par un composant s'appellent des props.
// title a une valeur par défaut, comme `def header(title="Agentic AI")` en Python.
// Un autre composant peut l'appeler ainsi : <Header title="Mon site" />.
export default function Header({ title = 'Agentic AI' }) {
    // Tableau d'objets JavaScript : proche d'une liste de dictionnaires Python
    // ou d'un tableau de structures C. Chaque objet contient les données d'un lien.
    const navLinks = [
        { label: 'About', href: '#about' },
        { label: 'Features', href: '#features' },
        { label: 'Insights', href: '#insights' },
        { label: 'Contact', href: '#contact' },
    ]

    // JSX est une syntaxe JavaScript qui décrit les éléments à afficher ; React
    // la transforme ensuite en interface dans le navigateur.
    return (
        <header className="header">
            <div className="header__inner">
            {/* Les balises ressemblent au HTML : header nomme la zone, a crée un lien.
                href="#home" signifie « aller à l'élément dont l'id est home ». */}
            <a className="header__brand" href="#home" aria-label={`${title}, accueil`}>
                {/* Une icône Lucide s'utilise comme une balise React. aria-hidden la
                    masque aux lecteurs d'écran car le nom du lien suffit déjà. */}
                <span className="header__brand-icon">
                    <Sparkles aria-hidden="true" />
                </span>
                {/* Les accolades insèrent une valeur JavaScript, comme f"{title}"
                    en Python. span sert ici à isoler le texte pour le styliser. */}
                <span>{title}</span>
            </a>

            {/* nav indique le rôle de la zone ; aria-label lui donne un nom accessible. */}
            <nav className="header__nav" aria-label="Main navigation">
                {/* ul est une liste HTML ; ses éléments li représentent les entrées. */}
                <ul className="header__nav-list">
                    {/* map joue le rôle d'une boucle for : chaque objet link produit
                        un li, comme construire une liste avec une boucle en Python. */}
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            {/* key est un identifiant stable, comme un ID de structure :
                                React s'en sert pour reconnaître chaque ligne de la liste. */}
                            <a className="header__nav-link" href={link.href}>
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* C'est un lien, pas une fonction déclenchée au clic. href donne la cible ;
                la classe CSS lui donne l'apparence de bouton primaire de la maquette. */}
            <a className="header__cta" href="#get-started">
                Enroll now
            </a>
            </div>
        </header>
    )
}