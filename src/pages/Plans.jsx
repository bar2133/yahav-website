import { plans, whatsappLink } from '../content.js'
import CtaBand from '../components/CtaBand.jsx'
import ImageSlot from '../components/ImageSlot.jsx'
import PlanQuiz from '../components/PlanQuiz.jsx'
import StickyPlanBar from '../components/StickyPlanBar.jsx'
import Price from '../components/Price.jsx'
import { ArrowForward, Check, Plus } from '../components/Icons.jsx'

const planMessage = (name) => `היי, אשמח לשמוע פרטים על מסלול "${name}" 💪`
const delay = (i) => ({ transitionDelay: `${i * 90}ms` })

export default function Plans() {
  const { hero } = plans

  return (
    <div className="page">
      <section className="page-hero page-hero--sage">
        <div className="container">
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1 className="page-hero__title">{hero.title}</h1>
          <p className="page-hero__text">{hero.text}</p>
        </div>
      </section>

      <section className="section">
        <div className="container plans">
          {plans.items.map((plan, i) => (
            <article
              className={`plan${plan.featured ? ' plan--featured' : ''}`}
              key={plan.id}
              data-plan-id={plan.id}
              data-reveal
              style={delay(i)}
            >
              <ImageSlot className="plan__media" src={plan.image} alt="" label={plan.name} priority>
                {plan.featured && <span className="badge">הכי פופולרי</span>}
              </ImageSlot>
              <div className="plan__body">
                <h2 className="plan__name">{plan.name}</h2>
                <p className="plan__tagline">{plan.tagline}</p>
                <div className="plan__price">
                  <Price value={plan.price} className="plan__amount" />
                  <span className="plan__period">{plan.period}</span>
                </div>
                <ul className="plan__features">
                  {plan.features.map((f) => (
                    <li key={f}>
                      <Check size={14} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  className="btn btn--ink"
                  href={whatsappLink(planMessage(plan.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {plans.chooseCta}
                </a>
              </div>
            </article>
          ))}
        </div>
        {plans.note && (
          <div className="container">
            <p className="plans-note">{plans.note}</p>
          </div>
        )}
      </section>

      <section className="section section--sage">
        <div className="container" data-reveal>
          <PlanQuiz />
        </div>
      </section>

      <section className="section section--surface">
        <div className="container faq-layout">
          <div data-reveal>
            <h2 className="section-title">{plans.faqTitle}</h2>
            <a className="text-link faq-layout__help" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              {plans.faqHelp} <ArrowForward size={14} />
            </a>
          </div>
          <div className="faq" data-reveal>
            {plans.faq.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <Plus />
                </summary>
                <p className="faq__answer">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={plans.cta.title} text={plans.cta.text} />
      <StickyPlanBar messageFor={planMessage} />
    </div>
  )
}
