import { Link } from 'react-router-dom'
import { useLanguage } from '../LanguageContext'
import translations from '../i18n'
import './Footer.css'

export default function Footer() {
  const { lang } = useLanguage()
  const t = translations[lang].footer

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand-col">
          <div className="footer-brand">
            <img src="/images/Dimpeltjies_Dagsorg.jpg" alt="Logo" className="footer-logo" />
            <span className="footer-brand-text">
              Dimpeltjies
              <small>{lang === 'en' ? 'Dagsorg / Daycare' : 'Dagsorg'}</small>
            </span>
          </div>
          <p className="footer-desc">{t.desc}</p>
          <div className="footer-contact">
            <p>11 Kremetart Street, Flora Park, Polokwane</p>
            <p><a href="tel:+27832983671">083 298 3671</a></p>
            <p><a href="mailto:dimpeltjies2023@gmail.com">dimpeltjies2023@gmail.com</a></p>
          </div>
          <div className="footer-social">
            <a href="https://facebook.com/DimpeltjiesDagsorgDaycare" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2z"/></svg>
            </a>
            <a href="https://instagram.com/dimpeltjies.dagsorgdaycare2023" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>{t.quickLinks}</h4>
          <ul>
            <li><Link to="/">{translations[lang].nav.home}</Link></li>
            <li><Link to="/about">{translations[lang].nav.about}</Link></li>
            <li><Link to="/classes">{translations[lang].nav.classes}</Link></li>
            <li><Link to="/contact">{translations[lang].nav.contact}</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>{t.workingHours}</h4>
          <ul className="footer-hours-list">
            <li><span>{t.monFri}</span><span>06:30 – 17:30</span></li>
            <li><span>{t.saturday}</span><span>{t.closed}</span></li>
            <li><span>{t.sunday}</span><span>{t.closed}</span></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} {t.rights}</p>
          <p className="footer-bottom-tagline">{t.tagline}</p>
          <p className="footer-made-by">
            Made by{' '}
            <a href="mailto:senyokod@gmail.com" className="footer-made-link">ParkerDoesIT</a>
            {' '}&mdash;{' '}
            <a href="mailto:senyokod@gmail.com" className="footer-email-link">senyokod@gmail.com</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
