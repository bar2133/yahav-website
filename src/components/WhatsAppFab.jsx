import { useEffect, useState } from 'react'
import { whatsappLink } from '../content.js'
import { WhatsApp } from './Icons.jsx'

// Appears only after scrolling past the first screen, so it never covers
// the buttons at the top of the page. It also steps aside over the contact
// form and the footer, where it would cover the form and the footer links.
const SHOW_AFTER_PX = 480
const AVOID = '.contact-band, .footer'

function isOverAvoidedArea() {
  const fabTop = window.innerHeight - 100
  return [...document.querySelectorAll(AVOID)].some((el) => {
    const box = el.getBoundingClientRect()
    return box.top < window.innerHeight && box.bottom > fabTop
  })
}

export default function WhatsAppFab() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX && !isOverAvoidedArea())
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      className={`wa-fab${visible ? '' : ' wa-fab--hidden'}`}
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="שליחת הודעה בוואטסאפ"
      tabIndex={visible ? undefined : -1}
    >
      <WhatsApp size={28} />
    </a>
  )
}
