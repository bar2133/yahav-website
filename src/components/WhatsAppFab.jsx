import { useEffect, useState } from 'react'
import { whatsappLink } from '../content.js'
import { WhatsApp } from './Icons.jsx'

// Appears only after scrolling past the first screen, so it never covers
// the buttons at the top of the page.
const SHOW_AFTER_PX = 480

export default function WhatsAppFab() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX)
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
    >
      <WhatsApp size={28} />
    </a>
  )
}
