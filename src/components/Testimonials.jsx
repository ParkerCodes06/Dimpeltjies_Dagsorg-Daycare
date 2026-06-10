import { useState, useEffect, useCallback } from 'react'
import { useLanguage } from '../LanguageContext'
import translations from '../i18n'
import './Testimonials.css'

const testimonials = {
  en: [
    { text: 'Dimpeltjies has been a blessing for our family. My little one has grown so much socially and academically. The teachers truly care!', name: 'Mrs. Botha', child: 'Mother of Emma, age 4' },
    { text: 'The warm environment and structured programs are amazing. My daughter loves going to school every day.', name: 'Mr. Pretorius', child: 'Father of Mia, age 3' },
    { text: 'I am so impressed with the progress my son has made since joining. The staff are professional, loving, and so dedicated.', name: 'Ms. du Plessis', child: 'Mother of Daniel, age 5' },
    { text: 'The Afrikaans & English learning environment is exactly what we wanted for our child. Highly recommend Dimpeltjies!', name: 'Mr. van Wyk', child: 'Father of Lien, age 2' },
  ],
  af: [
    { text: 'Dimpeltjies is n seën vir ons gesin. My kleintjie het so baie gegroei, beide sosiaal en akademies. Die onderwysers gee regtig om!', name: 'Mev. Botha', child: 'Ma van Emma, 4 jaar' },
    { text: 'Die warm omgewing en gestruktureerde programme is wonderlik. My dogter hou daarvan om elke dag skool toe te gaan.', name: 'Mnr. Pretorius', child: 'Pa van Mia, 3 jaar' },
    { text: 'Ek is so beïndruk met die vordering wat my seun gemaak het. Die personeel is professioneel, liefdevol en toegewyd.', name: 'Me. du Plessis', child: 'Ma van Daniel, 5 jaar' },
    { text: 'Die Afrikaans & Engels leeromgewing is presies wat ons vir ons kind wou hê. Dimpeltjies word sterk aanbeveel!', name: 'Mnr. van Wyk', child: 'Pa van Lien, 2 jaar' },
  ],
}

export default function Testimonials() {
  const { lang } = useLanguage()
  const t = translations[lang].testimonials
  const items = testimonials[lang]
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const next = useCallback(() => setCurrent((prev) => (prev + 1) % items.length), [items.length])
  const prev = useCallback(() => setCurrent((prev) => (prev - 1 + items.length) % items.length), [items.length])

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(next, 5000)
    return () => clearInterval(interval)
  }, [next, isPaused])

  return (
    <section className="section testimonials">
      <div className="container">
        <h5 className="section-label reveal">{t.label}</h5>
        <h2 className="section-title reveal">{t.title}</h2>
        <p className="section-subtitle reveal">{t.subtitle}</p>

        <div
          className="testimonial-carousel reveal"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="testimonial-track" style={{ transform: `translateX(-${current * 100}%)` }}>
            {items.map((t, i) => (
              <div key={i} className="testimonial-slide">
                <span className="testimonial-quote">"</span>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.child}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="testimonial-arrow arrow-left" onClick={prev} aria-label="Previous">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button className="testimonial-arrow arrow-right" onClick={next} aria-label="Next">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>

        <div className="testimonial-dots">
          {items.map((_, i) => (
            <button
              key={i}
              className={`dot ${current === i ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
