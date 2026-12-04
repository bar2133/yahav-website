// Israeli currency format ("990 ₪") via Intl, isolated with <bdi> so it never
// gets reordered by the surrounding RTL text.
const formatter = new Intl.NumberFormat('he-IL', {
  style: 'currency',
  currency: 'ILS',
  maximumFractionDigits: 0,
})

export default function Price({ value, className }) {
  return (
    <bdi className={className} dir="rtl">
      {formatter.format(value)}
    </bdi>
  )
}
