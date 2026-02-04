import React, { useState } from 'react'

const TYPES = ['beverage', 'confectionary', 'food']

function ItemForm({ onSave, initial = {}, onCancel }) {
  const [name, setName] = useState(initial.name || '')
  const [price, setPrice] = useState(initial.price || '')
  const [cost, setCost] = useState(initial.cost || '')
  const [qty, setQty] = useState(initial.quantity || '')
  const [type, setType] = useState(initial.type || 'beverage')
  const [image, setImage] = useState(initial.image || '')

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
    onSave({ name, price: parseFloat(price), cost: parseFloat(cost || 0), quantity: parseInt(qty || 0), type, image })
    setName('')
    setPrice('')
    setCost('')
    setQty('')
    setImage('')
  }

  return (
    <form onSubmit={submit} className="card space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Item name" className="p-2 rounded bg-cream/6 w-full" />
        <select value={type} onChange={(e) => setType(e.target.value)} className="p-2 rounded bg-cream/6">
          {TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Selling price" className="p-2 rounded bg-cream/6" />
        <input value={cost} onChange={(e) => setCost(e.target.value)} placeholder="Cost price" className="p-2 rounded bg-cream/6" />
        <input value={qty} onChange={(e) => setQty(e.target.value)} placeholder="Quantity" className="p-2 rounded bg-cream/6" />
      </div>

      <div className="mt-2">
        <label className="muted block">Image</label>
        <input type="file" accept="image/*" onChange={onImageChange} className="p-2 rounded bg-cream/6 w-full" />
        {image && <img src={image} alt="preview" className="mt-2 w-32 h-24 object-cover rounded" />}
      </div>

      <div className="flex gap-2">
        <button className="px-4 py-2 bg-cream text-coffee-900 rounded">Save</button>
        {onCancel && <button type="button" onClick={onCancel} className="px-4 py-2 border rounded">Cancel</button>}
      </div>
    </form>
  )
}

function IconFor(type) {
  if (type === 'beverage') return '🥤'
  if (type === 'confectionary') return '🍰'
  return '🍽️'
}

export default function Inventory({ inventory = [], addItem, updateItem, removeItem }) {
  const [editing, setEditing] = useState(null)

  const save = (vals) => {
    if (editing) {
      updateItem(editing.id, vals)
      setEditing(null)
    } else {
      addItem(vals)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Inventory</h2>
        <div className="muted">Items: {inventory.length}</div>
      </div>

      <ItemForm onSave={save} initial={editing || {}} onCancel={() => setEditing(null)} />

      <div className="grid gap-3">
        {inventory.length === 0 && <div className="card">No items yet — add items using the form above.</div>}

        {inventory.map((it) => (
          <div key={it.id} className="card flex items-center justify-between">
            <div className="flex items-center gap-4">
              {it.image ? (
                <img src={it.image} alt={it.name} className="w-16 h-16 object-cover rounded" />
              ) : (
                <div className="text-3xl">{IconFor(it.type)}</div>
              )}
              <div>
                <div className="font-medium">{it.name}</div>
                <div className="muted">Type: {it.type} · Sold: {it.sold || 0} · Ordered: {it.ordered || 0}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold">₹{it.price.toFixed(2)}</div>
              <div className="muted">Cost ₹{(it.cost || 0).toFixed(2)} · Qty {it.quantity || 0}</div>
              <div className="mt-2 flex gap-2 justify-end">
                <button onClick={() => setEditing(it)} className="icon-btn">Edit</button>
                <button onClick={() => removeItem(it.id)} className="icon-btn">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
