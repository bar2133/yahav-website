import { about, home, plans, whatsappLink } from '../content.js'
import { hrefFor } from '../router.js'
import CountUp from '../components/CountUp.jsx'
import CtaBand from '../components/CtaBand.jsx'
import ImageSlot from '../components/ImageSlot.jsx'
import Marquee from '../components/Marquee.jsx'
import Price from '../components/Price.jsx'
import { ArrowForward } from '../components/Icons.jsx'

const delay = (i) => ({ transitionDelay: `${i * 90}ms` })

export default function Home() {
  const { hero, pillars, cta } = home

  return (
    <div className="page">
      <section className="hero">
        {hero.image ? (
          <picture className="hero__media">
            {hero.imageMobile && <source media="(max-width: 560px)" srcSet={hero.imageMobile} />}
            <img src={hero.image} alt="" fetchPriority="high" decoding="async" />
          </picture>
        ) : (
          <span className="hero__media-hint">כאן תיכנס תמונה / וידאו רקע</span>
        )}
        <div className="container hero__content">
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1 className="hero__title">{hero.title}</h1>
          <p className="hero__text">{hero.text}</p>
          <div className="hero__actions">
            <a className="btn btn--light" href={hrefFor('plans')}>
              {hero.primaryCta}
            </a>
            <a className="btn btn--outline-light" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              {hero.secondaryCta}
            </a>
          </div>
        </div>
      </section>

      <section className="proof" aria-label="במספרים">
        <div className="container proof__inner">
          {about.stats.map((s) => (
            <div className="proof__item" key={s.label}>
              <span className="proof__value">
                <CountUp value={s.value} />
              </span>
              <span className="proof__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <div className="container pillars">
          {pillars.map((p, i) => (
            <div className="pillar" key={p.title} data-reveal style={delay(i)}>
              <span className="pillar__num">0{i + 1}</span>
              <h2 className="pillar__title">{p.title}</h2>
              <p className="muted">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingBlockStart: 0 }}>
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 className="section-title">{home.featuredTitle}</h2>
            <a className="text-link" href={hrefFor('plans')}>
              לכל התוכניות <ArrowForward size={14} />
            </a>
          </div>
          <div className="tiles">
            {plans.items.map((plan, i) => (
              <a className="tile" href={hrefFor('plans')} key={plan.id} data-reveal style={delay(i)}>
                <ImageSlot src={plan.image} alt={plan.name} label={plan.name}>
                  {plan.featured && <span className="badge">הכי פופולרי</span>}
                </ImageSlot>
                <div className="tile__body">
                  <div>
                    <div className="tile__name">{plan.name}</div>
                    <div className="tile__tagline">{plan.tagline}</div>
                  </div>
                  <div className="tile__price">
                    <Price value={plan.price} />
                    <span className="tile__period">{plan.period}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={home.marquee} />

      <section className="section section--surface">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 className="section-title">{about.approachTitle}</h2>
          </div>
          <div className="steps">
            {about.approach.map((s, i) => (
              <div className="step" key={s.step} data-reveal style={delay(i)}>
                <div className="step__num">{s.step}</div>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__text">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sage">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 className="section-title">{home.testimonialsTitle}</h2>
          </div>
          <div className="testimonials">
            {home.testimonials.map((t, i) => (
              <figure className="testimonial" key={t.name} data-reveal style={delay(i)}>
                <div className="testimonial__stat">
                  <span className="testimonial__number">
                    <bdi dir="ltr">{t.stat}</bdi> <span className="testimonial__unit">{t.unit}</span>
                  </span>
                  <span className="testimonial__result">{t.result}</span>
                </div>
                <blockquote className="testimonial__quote">{t.quote}</blockquote>
                <figcaption className="testimonial__person">
                  <span className="testimonial__avatar" aria-hidden="true">
                    {t.name.charAt(0)}
                  </span>
                  <span className="testimonial__name">{t.name}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={cta.title} text={cta.text} />
    </div>
  )
}
