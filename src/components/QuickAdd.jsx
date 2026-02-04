import React, { useState } from 'react'

export default function QuickAdd({ quickList = [], addQuick }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [image, setImage] = useState('')

  const onImageChange = (e) => {
    const file = e.target.files && e.target.files[0]
    if (!file) return setImage('')
    const reader = new FileReader()
    reader.onload = (ev) => setImage(ev.target.result)
    reader.readAsDataURL(file)
  }

  const submit = (e) => {
    e.preventDefault()
    if (!name || !price) return
    addQuick({ name, price: parseFloat(price), image })
    setName('')
    setPrice('')
    setImage('')
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Quick Add (ad-hoc items)</h2>
      <form onSubmit={submit} className="card flex gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Item name" className="p-2 rounded bg-cream/6 flex-1" />
        <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" className="p-2 rounded w-32 bg-cream/6" />
        <input type="file" accept="image/*" onChange={onImageChange} className="p-2 rounded bg-cream/6 w-48" />
        <button className="px-4 py-2 bg-cream text-coffee-900 rounded">Add</button>
      </form>

      {image && (
        <div className="card w-48">
          <img src={image} alt="preview" className="w-full h-32 object-cover rounded" />
        </div>
      )}

      <div className="grid gap-2">
        {quickList.length === 0 && <div className="card">No quick items yet.</div>}
        {quickList.map((q) => (
          <div key={q.id || q.name} className="card flex items-center justify-between">
            <div className="flex items-center gap-3">
              {q.image ? (
                <img src={q.image} alt={q.name} className="w-12 h-12 object-cover rounded" />
              ) : null}
              <div>
                <div className="font-medium">{q.name}</div>
                <div className="muted">₹{Number(q.price).toFixed(2)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
