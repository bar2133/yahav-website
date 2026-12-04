import { about } from '../content.js'

const { week } = about

// Sample week: seven day cards, colored by type (train / rest / checkin).
export default function WeekTimeline() {
  return (
    <section className="section section--surface">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 className="section-title">{week.title}</h2>
        </div>
        <ol className="week">
          {week.days.map((day, index) => (
            <li
              className={`week__day week__day--${day.type}`}
              key={day.day}
              data-reveal
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <span className="week__name">{day.day}</span>
              <span className="week__tag">{week.types[day.type]}</span>
              <span className="week__text">{day.text}</span>
            </li>
          ))}
        </ol>
        <p className="week__note">{week.note}</p>
      </div>
    </section>
  )
}
