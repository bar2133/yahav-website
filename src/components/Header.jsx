import { nav, site, whatsappLink } from '../content.js'
import { hrefFor } from '../router.js'
import { WhatsApp } from './Icons.jsx'
import ReadingProgress from './ReadingProgress.jsx'

export default function Header({ route }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <nav className="nav" aria-label="ניווט ראשי">
          {nav.map((item) => (
            <a
              key={item.id}
              href={hrefFor(item.id)}
              className="nav__link"
              aria-current={route === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href={hrefFor('home')} className="logo" aria-label={`${site.brandHe} – דף הבית`}>
          {site.brand}
        </a>

        <div className="header__cta">
          <a className="btn btn--ink" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsApp size={16} />
            <span>בואו נדבר</span>
          </a>
        </div>
      </div>
      <ReadingProgress />
    </header>
  )
}
