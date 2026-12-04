import { Plus } from './Icons.jsx'

// Expandable questions. Used on the plans page (all) and the home page (first few).
export default function FaqList({ items }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q}>
          <summary>
            {item.q}
            <Plus />
          </summary>
          <p className="faq__answer">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
