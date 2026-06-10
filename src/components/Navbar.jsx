import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useLanguage } from '../LanguageContext'
import translations from '../i18n'
import './Navbar.css'

const navItems = [
  { path: '/', key: 'home' },
  { path: '/about', key: 'about' },
  { path: '/classes', key: 'classes' },
  { path: '/contact', key: 'contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { lang, toggleLang } = useLanguage()
  const t = translations[lang].nav

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <img src="/images/Dimpeltjies_Dagsorg.jpg" alt="Dimpeltjies Logo" className="navbar-logo" />
          <span className="navbar-brand-text">
            Dimpeltjies
            <small>{lang === 'en' ? 'Dagsorg / Daycare' : 'Dagsorg'}</small>
          </span>
        </Link>

        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.key}>
              <NavLink
                to={item.path}
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                end={item.path === '/'}
                onClick={() => setMenuOpen(false)}
              >
                {item.label || t[item.key]}
              </NavLink>
            </li>
          ))}
          <li className="nav-lang-item">
            <button className="lang-toggle" onClick={toggleLang} aria-label="Toggle language">
              {lang === 'en' ? 'AF' : 'EN'}
            </button>
          </li>
        </ul>

        <div className="navbar-right">
          <button className="lang-toggle desktop-lang" onClick={toggleLang} aria-label="Toggle language">
            {lang === 'en' ? 'AF' : 'EN'}
          </button>
          <a href="tel:+27832983671" className="btn btn-primary navbar-cta">
            {t.callUs}
          </a>
        </div>
      </div>
    </nav>
  )
}
