import { useState } from 'react'
import { home, plans, whatsappLink } from '../content.js'
import { WhatsApp } from './Icons.jsx'

const { contactForm: copy } = home

// Short form that opens WhatsApp with a ready-made message. Nothing is stored or
// sent anywhere else: the details only go into the WhatsApp message.
export default function WhatsAppForm() {
  const [name, setName] = useState('')
  const [goal, setGoal] = useState('')
  const [plan, setPlan] = useState('')
  const [note, setNote] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const parts = [name.trim() ? `היי, שמי ${name.trim()}.` : 'היי,']
    if (goal) parts.push(`המטרה שלי: ${goal}.`)
    if (plan) parts.push(`מעניין אותי המסלול: ${plan}.`)
    if (note.trim()) parts.push(note.trim())
    parts.push('אשמח לשיחת היכרות 💪')
    window.open(whatsappLink(parts.join(' ')), '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="section contact-band">
      <div className="container contact-band__inner">
        <div data-reveal>
          <h2 className="cta-band__title">{copy.title}</h2>
          <p className="contact-band__text">{copy.text}</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} data-reveal>
          <label className="field">
            <span className="field__label">{copy.nameLabel}</span>
            <input
              type="text"
              name="name"
              autoComplete="given-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>

          <fieldset className="field">
            <legend className="field__label">{copy.goalLabel}</legend>
            <div className="chips">
              {copy.goals.map((option) => (
                <label className="chip" key={option}>
                  <input
                    type="radio"
                    name="goal"
                    value={option}
                    checked={goal === option}
                    onChange={() => setGoal(option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="field">
            <span className="field__label">{copy.planLabel}</span>
            <select name="plan" value={plan} onChange={(event) => setPlan(event.target.value)}>
              <option value="">{copy.planUnsure}</option>
              {plans.items.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="field__label">{copy.noteLabel}</span>
            <textarea name="note" rows={2} value={note} onChange={(event) => setNote(event.target.value)} />
          </label>

          <button type="submit" className="btn btn--whatsapp btn--block">
            <WhatsApp size={18} />
            {copy.submit}
          </button>
          <p className="contact-form__hint">{copy.hint}</p>
        </form>
      </div>
    </section>
  )
}
