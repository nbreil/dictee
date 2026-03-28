import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import './Navbar.css'

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { to: '/', label: t('nav_home') },
    { to: '/about', label: t('nav_about') },
    { to: '/events', label: t('nav_events') },
    { to: '/sponsors', label: t('nav_sponsors') },
  ]

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">D</span>
          <span className="brand-text">La Dictée</span>
        </Link>

        <button
          className={`navbar-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>

        <div className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
          <div className="navbar-links">
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`navbar-link ${location.pathname === to ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="navbar-actions">
            <button className="lang-toggle" onClick={toggleLang}>
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>
            <Link to="/login" className="btn btn-secondary btn-sm" onClick={() => setMenuOpen(false)}>
              {t('nav_login')}
            </Link>
            <Link to="/signup" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>
              {t('nav_signup')}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
