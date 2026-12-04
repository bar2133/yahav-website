import { accessibility, nav, site, whatsappLink } from '../content.js'
import { hrefFor } from '../router.js'
import { Instagram, WhatsApp } from './Icons.jsx'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="logo">{site.brand}</div>
            <p className="muted" style={{ marginBlockStart: '0.75rem' }}>
              {site.tagline}
            </p>
            <div className="footer__social">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="וואטסאפ">
                <WhatsApp size={20} />
              </a>
              {site.instagram && (
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="אינסטגרם">
                  <Instagram size={20} />
                </a>
              )}
            </div>
          </div>

          <div>
            <div className="footer__heading">ניווט</div>
            <ul className="footer__list">
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={hrefFor(item.id)}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer__heading">יצירת קשר</div>
            <ul className="footer__list">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  וואטסאפ
                </a>
              </li>
              {site.instagram && (
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                    אינסטגרם
                  </a>
                </li>
              )}
              <li>
                <a href={`mailto:${site.email}`}>
                  <bdi>{site.email}</bdi>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {site.brandHe}. כל הזכויות שמורות.
          </span>
          <a href={hrefFor('accessibility')}>{accessibility.title}</a>
        </div>
      </div>
    </footer>
  )
}
