import { useLanguage } from '../LanguageContext'
import translations from '../i18n'
import './Courses.css'

export default function Courses() {
  const { lang } = useLanguage()
  const t = translations[lang].programs

  const programs = [
    {
      img: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=500&q=80&auto=format',
      title: lang === 'en' ? 'Creative Arts & Crafts' : 'Kreatiewe Kuns & Handwerk',
      ageGroup: lang === 'en' ? '2–4 Years' : '2–4 Jaar',
      schedule: lang === 'en' ? 'Mon, Wed, Fri' : 'Ma, Wo, Vr',
      desc: lang === 'en'
        ? 'Painting, drawing, and sensory play that sparks imagination and fine motor skills.'
        : 'Verf, teken en sensoriese spel wat verbeelding en fyn motoriese vaardighede aanwakker.',
    },
    {
      img: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=500&q=80&auto=format',
      title: lang === 'en' ? 'Reading & Discovery' : 'Lees & Ontdekking',
      ageGroup: lang === 'en' ? '3–5 Years' : '3–5 Jaar',
      schedule: lang === 'en' ? 'Daily' : 'Daagliks',
      desc: lang === 'en'
        ? 'Storytime, phonics, and hands-on exploration to build a love for learning.'
        : 'Storietyd, fonieke en praktiese verkenning om n liefde vir leer te bou.',
    },
    {
      img: 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?w=500&q=80&auto=format',
      title: lang === 'en' ? 'Play & Movement' : 'Speel & Beweging',
      ageGroup: lang === 'en' ? '1–5 Years' : '1–5 Jaar',
      schedule: lang === 'en' ? 'Daily' : 'Daagliks',
      desc: lang === 'en'
        ? 'Structured games, music, and outdoor play for healthy physical development.'
        : 'Gestruktureerde speletjies, musiek en buitespel vir gesonde fisiese ontwikkeling.',
    },
  ]

  return (
    <section className="section courses">
      <div className="container">
        <h5 className="section-label reveal">{t.label}</h5>
        <h2 className="section-title reveal">{t.title}</h2>
        <p className="section-subtitle reveal">{t.subtitle}</p>
        <div className="courses-grid">
          {programs.map((p, i) => (
            <div key={p.title} className="course-card reveal" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="course-card-inner">
                <div className="course-front">
                  <div className="course-img-wrap">
                    <img src={p.img} alt={p.title} loading="lazy" />
                    <div className="course-age-badge">{p.ageGroup}</div>
                  </div>
                  <div className="course-body">
                    <h3 className="course-title">{p.title}</h3>
                    <p className="course-desc">{p.desc}</p>
                    <div className="course-meta">
                      <span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                        </svg>
                        {p.schedule}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <a href="/contact" className="btn btn-primary course-btn">{lang === 'en' ? 'Enroll Now' : 'Skryf Nou In'}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
