import { useEffect, useRef, useState } from 'react'
import { plans, whatsappLink } from '../content.js'
import Price from './Price.jsx'
import { WhatsApp } from './Icons.jsx'

const { quiz } = plans
// When scores tie, the earlier plan in this list wins
const TIE_ORDER = ['coaching', 'online', 'personal']

function recommend(answers) {
  const totals = {}
  answers.forEach((optionIndex, questionIndex) => {
    const scores = quiz.questions[questionIndex].options[optionIndex].scores
    for (const [planId, points] of Object.entries(scores)) {
      totals[planId] = (totals[planId] ?? 0) + points
    }
  })
  const bestId = TIE_ORDER.reduce((best, id) => ((totals[id] ?? 0) > (totals[best] ?? 0) ? id : best))
  return plans.items.find((plan) => plan.id === bestId)
}

export default function PlanQuiz() {
  const [answers, setAnswers] = useState([])
  const headingRef = useRef(null)
  const isFirstRender = useRef(true)

  const total = quiz.questions.length
  const step = answers.length
  const done = step === total
  const result = done ? recommend(answers) : null

  // Move focus to the new question / the result so keyboard and screen-reader users follow along
  useEffect(() => {
    if (isFirstRender.current) isFirstRender.current = false
    else headingRef.current?.focus({ preventScroll: true })
  }, [step])

  const summary = answers
    .map((optionIndex, questionIndex) => quiz.questions[questionIndex].options[optionIndex].label)
    .join(' · ')
  const message = result
    ? `היי, עשיתי את השאלון באתר ויצא לי מסלול "${result.name}". התשובות שלי: ${summary} 💪`
    : ''

  return (
    <div className="quiz">
      <div className="quiz__intro">
        <span className="eyebrow">{quiz.eyebrow}</span>
        <h2 className="section-title">{quiz.title}</h2>
        <p className="muted">{quiz.text}</p>
      </div>

      <div className="quiz__card">
        <div className="quiz__progress" aria-hidden="true">
          {quiz.questions.map((question, index) => (
            <span key={question.id} className={index < step ? 'is-done' : index === step ? 'is-current' : ''} />
          ))}
        </div>

        {!done ? (
          <>
            <p className="quiz__step">
              שאלה {step + 1} מתוך {total}
            </p>
            <h3 className="quiz__question" ref={headingRef} tabIndex={-1}>
              {quiz.questions[step].q}
            </h3>
            <div className="quiz__options">
              {quiz.questions[step].options.map((option, index) => (
                <button
                  type="button"
                  className="quiz__option"
                  key={option.label}
                  onClick={() => setAnswers([...answers, index])}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {step > 0 && (
              <button type="button" className="quiz__back" onClick={() => setAnswers(answers.slice(0, -1))}>
                חזרה לשאלה הקודמת
              </button>
            )}
          </>
        ) : (
          <div className="quiz__result">
            <p className="quiz__step">{quiz.resultTitle}</p>
            <h3 className="quiz__question" ref={headingRef} tabIndex={-1}>
              {result.name}
            </h3>
            <p className="muted">{result.tagline}</p>
            <p className="quiz__price">
              <Price value={result.price} /> <span>{result.period}</span>
            </p>
            <div className="quiz__actions">
              <a className="btn btn--whatsapp" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
                <WhatsApp size={18} />
                {quiz.resultCta}
              </a>
              <button type="button" className="btn btn--outline" onClick={() => setAnswers([])}>
                {quiz.restart}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
