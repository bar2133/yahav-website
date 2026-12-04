import { useEffect, useRef } from 'react'
import { accessibility, nav, site } from './content.js'
import { useRoute } from './router.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFab from './components/WhatsAppFab.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Plans from './pages/Plans.jsx'
import Accessibility from './pages/Accessibility.jsx'

const PAGES = { home: Home, about: About, plans: Plans, accessibility: Accessibility }
const TITLES = { accessibility: accessibility.title }

export default function App() {
  const route = useRoute()
  const Page = PAGES[route]
  const mainRef = useRef(null)
  const isFirstRender = useRef(true)

  const focusMain = () => mainRef.current?.focus({ preventScroll: true })

  useEffect(() => {
    window.scrollTo(0, 0)
    // After switching tabs, move keyboard / screen-reader focus to the new page
    if (isFirstRender.current) isFirstRender.current = false
    else focusMain()
    const label = TITLES[route] ?? nav.find((item) => item.id === route)?.label
    document.title =
      route === 'home'
        ? `${site.brandHe} | אימון אישי ותוכניות כושר`
        : `${label} | ${site.brandHe}`
  }, [route])

  // Fade sections in as they scroll into view: any element with [data-reveal].
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [route])

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          // the site uses hash routes, so jump with focus instead of changing the hash
          event.preventDefault()
          focusMain()
          mainRef.current?.scrollIntoView()
        }}
      >
        דילוג לתוכן
      </a>
      <div className="announcement">{site.announcement}</div>
      <Header route={route} />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Page key={route} />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
