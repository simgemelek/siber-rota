import { useState } from 'react'
import Card from './components/Card'
import ItemForm from './components/ItemForm'
import Summary from './components/Summary'
import { CATEGORIES, SAMPLE_ITEMS, STATUSES } from './data'
import { useLocalStorage } from './hooks/useLocalStorage'

export default function App() {
  const [items, setItems] = useLocalStorage('siber-rota-items', SAMPLE_ITEMS)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Tümü')

  const add = (data) => setItems((list) => [{ ...data, id: crypto.randomUUID(), status: STATUSES[0] }, ...list])
  const move = (id, status) => setItems((list) => list.map((i) => (i.id === id ? { ...i, status } : i)))
  const remove = (item) => {
    if (window.confirm(`"${item.title}" silinsin mi?`)) setItems((list) => list.filter((i) => i.id !== item.id))
  }

  const search = query.trim().toLocaleLowerCase('tr')
  const visible = items.filter(
    (i) =>
      (category === 'Tümü' || i.category === category) &&
      `${i.title} ${i.source}`.toLocaleLowerCase('tr').includes(search),
  )

  return (
    <main>
      <header>
        <h1>Siber Rota</h1>
        <p>Eğitimlerini planla, ilerlet ve tamamla.</p>
      </header>
      <Summary items={items} />
      <ItemForm onAdd={add} />
      <div className="filters">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Eğitim veya kaynak ara" aria-label="Ara" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Kategori filtresi">
          {['Tümü', ...Object.keys(CATEGORIES)].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <section className="board">
        {STATUSES.map((status) => {
          const column = visible.filter((i) => i.status === status)
          return (
            <div className="column" key={status}>
              <h2>{status} <small>{column.length}</small></h2>
              {column.map((i) => <Card key={i.id} item={i} onMove={move} onDelete={remove} />)}
              {!column.length && <p className="empty">Bu sütunda eğitim yok.</p>}
            </div>
          )
        })}
      </section>
    </main>
  )
}
