import { accessibility, site, whatsappLink } from '../content.js'

export default function Accessibility() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero__title page-hero__title--small">{accessibility.title}</h1>
          <p className="page-hero__text">{accessibility.updated}</p>
        </div>
      </section>
      <section className="section section--tight">
        <div className="container prose">
          <p>{accessibility.intro}</p>
          {accessibility.sections.map((section) => (
            <section className="prose__section" key={section.title}>
              <h2 className="prose__heading">{section.title}</h2>
              {section.text && <p>{section.text}</p>}
              {section.items && (
                <ul className="prose__bullets">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <h2 className="prose__heading">{accessibility.contactTitle}</h2>
          <p>{accessibility.contactText}</p>
          <ul className="prose__list">
            <li>{accessibility.contactName}</li>
            <li>
              טלפון / וואטסאפ:{' '}
              <a className="text-link" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <bdi dir="ltr">{accessibility.contactPhone}</bdi>
              </a>
            </li>
            <li>
              מייל:{' '}
              <a className="text-link" href={`mailto:${site.email}`}>
                <bdi>{site.email}</bdi>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}
