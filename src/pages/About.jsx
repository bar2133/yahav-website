import { about } from '../content.js'
import CountUp from '../components/CountUp.jsx'
import CtaBand from '../components/CtaBand.jsx'
import ImageSlot from '../components/ImageSlot.jsx'
import WeekTimeline from '../components/WeekTimeline.jsx'
import { Check } from '../components/Icons.jsx'

export default function About() {
  const { hero } = about

  return (
    <div className="page">
      <section className="section about-section">
        <div className="container about-intro">
          <ImageSlot src={hero.image} alt={hero.imageAlt} label="תמונת פורטרט" priority />
          <div>
            <span className="eyebrow">{hero.eyebrow}</span>
            <h1 className="page-hero__title">{hero.title}</h1>
            <p className="about-intro__subtitle">{hero.subtitle}</p>
            <div className="about-intro__bio">
              {about.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <div className="stats">
              {about.stats.map((s) => (
                <div key={s.label}>
                  <span className="stat__value">
                    <CountUp value={s.value} />
                  </span>
                  <span className="stat__label">{s.label}</span>
                </div>
              ))}
            </div>
            <h2 className="about-intro__heading">{about.credentialsTitle}</h2>
            <ul className="credentials">
              {about.credentials.map((c) => (
                <li key={c}>
                  <Check size={14} />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {about.secondImage && (
        <div className="container about-wide" data-reveal>
          <ImageSlot src={about.secondImage} alt={about.secondImageAlt} />
        </div>
      )}

      <WeekTimeline />

      <CtaBand title={about.cta.title} text={about.cta.text} />
    </div>
  )
}
