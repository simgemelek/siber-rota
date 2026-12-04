import { useState } from 'react'
import { CATEGORIES } from '../data'

const EMPTY = { title: '', source: '', category: 'Siber Güvenlik', hours: '' }

export default function ItemForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const hours = Number(form.hours)
    if (!form.title.trim()) return setError('Eğitim adı boş olamaz.')
    if (!(hours > 0)) return setError('Süre 0’dan büyük olmalı.')
    onAdd({ ...form, title: form.title.trim(), source: form.source.trim(), hours })
    setForm(EMPTY)
    setError('')
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label>Eğitim adı
        <input name="title" value={form.title} onChange={change} placeholder="Örn. Web güvenliği" />
      </label>
      <label>Platform / kaynak
        <input name="source" value={form.source} onChange={change} placeholder="Örn. BTK Akademi" />
      </label>
      <label>Kategori
        <select name="category" value={form.category} onChange={change}>
          {Object.keys(CATEGORIES).map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Süre (saat)
        <input name="hours" type="number" min="1" value={form.hours} onChange={change} />
      </label>
      <button className="primary">Ekle</button>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  )
}
