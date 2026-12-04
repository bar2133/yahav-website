import { ctaButton, whatsappLink } from '../content.js'
import { WhatsApp } from './Icons.jsx'

// Closing call-to-action band. Each page passes its own title and text.
export default function CtaBand({ title, text }) {
  return (
    <section className="section cta-band">
      <div className="container" data-reveal>
        <h2 className="cta-band__title">{title}</h2>
        <p className="cta-band__text">{text}</p>
        <a className="btn btn--whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <WhatsApp size={18} />
          {ctaButton}
        </a>
      </div>
    </section>
  )
}
