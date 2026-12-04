import { CATEGORIES, STATUSES } from '../data'

export default function Card({ item, onMove, onDelete }) {
  const index = STATUSES.indexOf(item.status)

  return (
    <article className="card">
      <span className="badge" style={{ background: CATEGORIES[item.category] }}>{item.category}</span>
      <h3>{item.title}</h3>
      <p>{item.source || 'Kaynak belirtilmedi'} · {item.hours} saat</p>
      <div className="actions">
        <button disabled={index === 0} onClick={() => onMove(item.id, STATUSES[index - 1])} aria-label={`${item.title}: geri al`}>←</button>
        <button disabled={index === STATUSES.length - 1} onClick={() => onMove(item.id, STATUSES[index + 1])} aria-label={`${item.title}: ilerlet`}>→</button>
        <button className="delete" onClick={() => onDelete(item)}>Sil</button>
      </div>
    </article>
  )
}
