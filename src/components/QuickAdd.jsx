import React, { useState } from 'react'

export default function QuickAdd({ quickList = [], addQuick }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!name || !price) return
    addQuick({ name, price: parseFloat(price) })
    setName('')
    setPrice('')
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Quick Add (ad-hoc items)</h2>
      <form onSubmit={submit} className="card flex gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Item name" className="p-2 rounded bg-cream/6 flex-1" />
        <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" className="p-2 rounded w-32 bg-cream/6" />
        <button className="px-4 py-2 bg-cream text-coffee-900 rounded">Add</button>
      </form>

      <div className="grid gap-2">
        {quickList.length === 0 && <div className="card">No quick items yet.</div>}
        {quickList.map((q) => (
          <div key={q.id} className="card flex items-center justify-between">
            <div>
              <div className="font-medium">{q.name}</div>
              <div className="muted">₹{q.price.toFixed(2)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
