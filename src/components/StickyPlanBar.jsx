import { useEffect, useState } from 'react'
import { plans, whatsappLink } from '../content.js'
import Price from './Price.jsx'
import { WhatsApp } from './Icons.jsx'

const SHOW_AFTER_PX = 260
const featured = plans.items.find((plan) => plan.featured) ?? plans.items[0]

// Phone-only bar pinned to the bottom of the plans page. It follows the plan card
// that is currently in the middle of the screen. Cards need a data-plan-id attribute.
export default function StickyPlanBar({ messageFor }) {
  const [activeId, setActiveId] = useState(featured.id)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      // Hide again once the last plan card has scrolled out of view
      const cards = document.querySelectorAll('[data-plan-id]')
      const last = cards[cards.length - 1]
      const pastPlans = last ? last.getBoundingClientRect().bottom < window.innerHeight * 0.4 : false
      setVisible(window.scrollY > SHOW_AFTER_PX && !pastPlans)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    let observer
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const hit = entries.find((entry) => entry.isIntersecting)
          if (hit) setActiveId(hit.target.dataset.planId)
        },
        { rootMargin: '-50% 0px -50% 0px' }, // a thin line across the middle of the screen
      )
      document.querySelectorAll('[data-plan-id]').forEach((card) => observer.observe(card))
    }
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer?.disconnect()
    }
  }, [])

  const plan = plans.items.find((item) => item.id === activeId) ?? featured

  return (
    <div className={`plan-bar${visible ? '' : ' plan-bar--hidden'}`}>
      <div className="plan-bar__info">
        <span className="plan-bar__name">{plan.name}</span>
        <span className="plan-bar__price">
          <Price value={plan.price} /> {plan.period}
        </span>
      </div>
      <a
        className="btn btn--whatsapp"
        href={whatsappLink(messageFor(plan.name))}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? undefined : -1}
      >
        <WhatsApp size={18} />
        לוואטסאפ
      </a>
    </div>
  )
}
