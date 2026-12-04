export default function Summary({ items }) {
  const done = items.filter((i) => i.status === 'Tamamlandı')
  const active = items.filter((i) => i.status === 'Devam Ediyor')
  const sum = (list) => list.reduce((total, i) => total + i.hours, 0)
  const percent = items.length ? Math.round((done.length / items.length) * 100) : 0

  const cards = [
    ['Toplam eğitim', items.length],
    ['Devam eden', active.length],
    ['Tamamlanan saat', `${sum(done)} / ${sum(items)}`],
    ['İlerleme', `%${percent}`],
  ]

  return (
    <section className="summary">
      {cards.map(([label, value]) => (
        <div className="stat" key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
      <progress max="100" value={percent} aria-label="Genel ilerleme" />
    </section>
  )
}
